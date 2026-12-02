
// ===================================
// STYLENEST - APP JAVASCRIPT
// ===================================


// ===================================
// NEWSLETTER SUBSCRIPTION
// ===================================

function initializeNewsletter() {

    const newsletterForm = document.getElementById("newsletterForm");
    const emailInput = document.getElementById("newsletterEmail");

    if (!newsletterForm || !emailInput) {
        return;
    }

    newsletterForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = emailInput.value.trim();

        if (email === "") {
            alert("Please enter your email address!");
            return;
        }

        alert(
            "Thank you for subscribing to StyleNest!\n\n" +
            "You will now stay updated with our latest fashion collections and exclusive offers."
        );

        newsletterForm.reset();

    });

}


// ===================================
// HOME PAGE WISHLIST
// ===================================

function initializeHomeWishlist() {

    const wishlistButtons = document.querySelectorAll(".wishlist-btn");

    const WISHLIST_KEY = "styleNestWishlist";


    // GET WISHLIST

    function getWishlist() {

        return JSON.parse(
            localStorage.getItem(WISHLIST_KEY)
        ) || [];

    }


    // UPDATE HEART ICONS

    wishlistButtons.forEach(button => {

        const productId = button.dataset.id;

        const wishlist = getWishlist();

        const isWishlisted = wishlist.some(item =>
            String(item.id) === String(productId)
        );

        if (isWishlisted) {

            button.classList.add("active");

            button.innerHTML =
                '<i class="bi bi-heart-fill"></i>';

        }

    });


    // ADD OR REMOVE PRODUCTS

    wishlistButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const productId = this.dataset.id;

            if (typeof products === "undefined") {

                console.error("Products data not found! Check products.js.");

                return;

            }

            const selectedProduct = products.find(product =>
                String(product.id) === String(productId)
            );

            if (!selectedProduct) {

                console.error("Product not found:", productId);

                return;

            }

            let wishlist = getWishlist();

            const existingItem = wishlist.find(item =>
                String(item.id) === String(productId)
            );


            // REMOVE FROM WISHLIST

            if (existingItem) {

                wishlist = wishlist.filter(item =>
                    String(item.id) !== String(productId)
                );

                this.classList.remove("active");

                this.innerHTML =
                    '<i class="bi bi-heart"></i>';

                this.setAttribute(
                    "aria-label",
                    "Add product to wishlist"
                );

            }


            // ADD TO WISHLIST

            else {

                wishlist.push(selectedProduct);

                this.classList.add("active");

                this.innerHTML =
                    '<i class="bi bi-heart-fill"></i>';

                this.setAttribute(
                    "aria-label",
                    "Remove product from wishlist"
                );

            }


            // SAVE IN LOCAL STORAGE

            localStorage.setItem(
                WISHLIST_KEY,
                JSON.stringify(wishlist)
            );

            console.log("Updated Wishlist:", wishlist);

        });

    });

}


// ===================================
// NAVBAR LOGIN / LOGOUT
// ===================================

function initializeAuthNavbar() {

    const authNavArea = document.getElementById("authNavArea");

    if (!authNavArea) {

        console.log("Auth Navbar area not found!");

        return;

    }


    // GET LOGGED IN USER

    const loggedInUser = JSON.parse(
        localStorage.getItem("styleNestLoggedInUser") || "null"
    );


    console.log("Logged In User:", loggedInUser);


    if (loggedInUser) {

        // SHOW USERNAME AND LOGOUT BUTTON

        authNavArea.innerHTML = `

            <span class="welcome-user">
                <i class="bi bi-person-circle"></i>
                Hi, ${loggedInUser.name}
            </span>

            <button type="button" id="logoutBtn" class="logout-btn">
                Logout
            </button>

        `;


        // LOGOUT BUTTON

        const logoutBtn = document.getElementById("logoutBtn");

        logoutBtn.addEventListener("click", function () {

            const confirmLogout = confirm(
                "Are you sure you want to logout?"
            );

            if (confirmLogout) {

                localStorage.removeItem("styleNestLoggedInUser");

                alert("You have been logged out successfully!");

                window.location.href = "index.html";

            }

        });

    } else {

        // SHOW LOGIN LINK

        authNavArea.innerHTML = `

            <a href="login.html" class="login-link">
                Login
            </a>

        `;

    }

}


// ===================================
// INITIALIZE APP
// ===================================

function initializeApp() {


    // NEWSLETTER

    initializeNewsletter();


    // HOME PAGE WISHLIST

    initializeHomeWishlist();


    // LOGIN / LOGOUT NAVBAR

    initializeAuthNavbar();


    // LOGIN SUCCESS MESSAGE

    const loginMessage = sessionStorage.getItem(
        "styleNestLoginMessage"
    );

    if (loginMessage) {

        alert(loginMessage);

        sessionStorage.removeItem("styleNestLoginMessage");

    }

}


// ===================================
// DOM CONTENT LOADED
// ===================================

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", initializeApp);

} else {

    initializeApp();

}
