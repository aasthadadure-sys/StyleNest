
// ===================================
// STYLENEST - PRODUCT DETAILS JS
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // GET PRODUCT ID FROM URL
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));

    // FIND PRODUCT
    const product = products.find(item => item.id === productId);

    // PRODUCT NOT FOUND
    if (!product) {
        document.querySelector(".product-details-section").innerHTML = `
            <div class="container text-center py-5">
                <h2>Product Not Found</h2>
                <p>Please select a valid product.</p>
                <a href="index.html">Back to Home</a>
            </div>
        `;
        return;
    }

    // SELECTED PRODUCT OPTIONS
    let selectedColor = product.colors[0];
    let selectedSize = product.sizes[0];

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + price.toLocaleString("en-IN");
    }

    // RATING STARS
    function createStars(rating) {
        let stars = "";

        for (let i = 1; i <= 5; i++) {
            if (rating >= i) {
                stars += '<i class="bi bi-star-fill"></i>';
            } else if (rating >= i - 0.5) {
                stars += '<i class="bi bi-star-half"></i>';
            } else {
                stars += '<i class="bi bi-star"></i>';
            }
        }

        return stars;
    }

    // PRODUCT IMAGE
    const mainImage = document.getElementById("mainProductImage");

    mainImage.src = product.image;
    mainImage.alt = product.name;

    // PRODUCT BADGE
    const badge = document.getElementById("productBadge");

    badge.textContent = product.badge;
    badge.style.display = product.badge ? "inline-block" : "none";

    // PRODUCT INFORMATION
    document.getElementById("productCategory").textContent = product.category;
    document.getElementById("productName").textContent = product.name;

    document.getElementById("breadcrumbProductName").textContent = product.name;

    document.getElementById("productPrice").textContent =
        formatPrice(product.price);

    document.getElementById("productOldPrice").textContent =
        formatPrice(product.oldPrice);

    document.getElementById("productDiscount").textContent = product.discount;

    document.getElementById("productShortDescription").textContent =
        product.description;

    document.title = product.name + " | StyleNest";

    // PRODUCT RATING
    document.getElementById("productStars").innerHTML =
        createStars(product.rating);

    document.getElementById("productRating").textContent =
        product.rating + " / 5";

    document.getElementById("productReviewCount").textContent =
        "(" + product.reviews + " Reviews)";

    // PRODUCT DESCRIPTION
    document.getElementById("descriptionText").textContent =
        product.description;

    const detailsList = document.getElementById("productDetailsList");

    product.details.forEach(detail => {
        const li = document.createElement("li");
        li.textContent = detail;
        detailsList.appendChild(li);
    });

    // CUSTOMER REVIEW SUMMARY
    document.getElementById("reviewRating").textContent =
        product.rating + "/5";

    document.getElementById("reviewStars").innerHTML =
        createStars(product.rating);

    document.getElementById("reviewCount").textContent =
        "Based on " + product.reviews + " reviews";

    // CUSTOMER REVIEW CARDS
    const reviewsContainer = document.getElementById("customerReviewsList");

    product.customerReviews.forEach(review => {

        const reviewCard = document.createElement("div");

        reviewCard.className = "col-md-6";

        reviewCard.innerHTML = `
            <div class="customer-review-card">
                <div class="rating-stars">
                    ${createStars(review.rating)}
                </div>

                <p>"${review.comment}"</p>

                <h6>${review.name}</h6>

                <span>Verified Customer</span>
            </div>
        `;

        reviewsContainer.appendChild(reviewCard);
    });

    // COLOR SELECTION
    const colorOptions = document.getElementById("colorOptions");
    const selectedColorText = document.getElementById("selectedColor");

    const colorCodes = {
        Beige: "#d8c3a5",
        Black: "#222222",
        Brown: "#8b6f58",
        Cream: "#f3eee5",
        White: "#ffffff",
        Blue: "#4169a1",
        Grey: "#888888",
        Red: "#d92332"
    };

    function displayColors() {

        colorOptions.innerHTML = "";
        selectedColorText.textContent = selectedColor;

        product.colors.forEach(color => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "color-swatch";
            button.dataset.color = color;
            button.style.backgroundColor = colorCodes[color] || "#cccccc";
            button.setAttribute("aria-label", color + " color");

            if (color === selectedColor) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {

                selectedColor = color;
                displayColors();

            });

            colorOptions.appendChild(button);
        });
    }

    displayColors();

    // SIZE SELECTION
    const sizeOptions = document.getElementById("sizeOptions");

    function displaySizes() {

        sizeOptions.innerHTML = "";

        product.sizes.forEach(size => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "size-btn";
            button.textContent = size;

            if (size === selectedSize) {
                button.classList.add("active");
            }

            button.addEventListener("click", function () {

                selectedSize = size;
                displaySizes();

            });

            sizeOptions.appendChild(button);
        });
    }

    displaySizes();

    // QUANTITY
    const quantityInput = document.getElementById("productQuantity");
    const decreaseBtn = document.getElementById("decreaseQty");
    const increaseBtn = document.getElementById("increaseQty");

    if (quantityInput && decreaseBtn && increaseBtn) {

        decreaseBtn.addEventListener("click", function () {

            let quantity = parseInt(quantityInput.value) || 1;

            if (quantity > 1) {
                quantityInput.value = quantity - 1;
            }

        });

        increaseBtn.addEventListener("click", function () {

            let quantity = parseInt(quantityInput.value) || 1;

            quantityInput.value = quantity + 1;

        });

    }

    // LOCAL STORAGE HELPER
    function getStorageData(key) {

        try {
            const data = JSON.parse(localStorage.getItem(key));

            return Array.isArray(data) ? data : [];

        } catch (error) {
            return [];
        }
    }

    // ADD TO CART
    const addToCartBtn = document.getElementById("addToCartBtn");

    addToCartBtn.addEventListener("click", function () {

        const quantity = Math.max(
            1,
            parseInt(quantityInput?.value) || 1
        );

        const cart = getStorageData("styleNestCart");

        const cartItem = {
            ...product,
            color: selectedColor,
            size: selectedSize,
            quantity: quantity
        };

        const existingItem = cart.find(item =>
            item.id === product.id &&
            item.color === selectedColor &&
            item.size === selectedSize
        );

        if (existingItem) {

            existingItem.quantity =
                (parseInt(existingItem.quantity) || 0) + quantity;

        } else {

            cart.push(cartItem);

        }

        localStorage.setItem("styleNestCart", JSON.stringify(cart));

        alert(product.name + " added to your cart successfully!");

    });

    // ADD TO WISHLIST
    const wishlistBtn = document.getElementById("addToWishlistBtn");

    wishlistBtn.addEventListener("click", function () {

        const wishlist = getStorageData("styleNestWishlist");

        const wishlistItem = {
            ...product,
            color: selectedColor,
            size: selectedSize
        };

        const alreadyAdded = wishlist.some(item =>
            item.id === product.id &&
            item.color === selectedColor &&
            item.size === selectedSize
        );

        if (alreadyAdded) {

            alert("This product is already in your wishlist!");
            return;

        }

        wishlist.push(wishlistItem);

        localStorage.setItem("styleNestWishlist", JSON.stringify(wishlist));

        alert(product.name + " added to your wishlist!");

        wishlistBtn.classList.add("active");

    });

});
