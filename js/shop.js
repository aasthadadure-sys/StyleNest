
// ===================================
// STYLENEST - SHOP PAGE JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const productContainer = document.getElementById("shopProductContainer");
    const searchInput = document.getElementById("shopSearch");
    const sortSelect = document.getElementById("sortProducts");
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");
    const productCount = document.getElementById("productCount");
    const noProducts = document.getElementById("noProducts");
    const categoryButtons = document.querySelectorAll(".category-filter");
    const clearFilters = document.getElementById("clearFilters");

    if (!productContainer || typeof products === "undefined") {
        console.error("Product container or products data not found.");
        return;
    }

    let selectedCategory = "all";
    let searchText = "";
    let maximumPrice = Number(priceRange.value);

    const WISHLIST_KEY = "styleNestWishlist";
    const CART_KEY = "styleNestCart";


    // ===================================
    // GET WISHLIST DATA
    // ===================================

    function getWishlist() {

        return JSON.parse(
            localStorage.getItem(WISHLIST_KEY)
        ) || [];

    }


    // ===================================
    // DISPLAY PRODUCTS
    // ===================================

    function displayProducts(productList) {

        productContainer.innerHTML = "";

        productCount.textContent =
            `Showing ${productList.length} products`;

        noProducts.style.display =
            productList.length === 0 ? "block" : "none";

        productList.forEach(product => {

            const productCard = document.createElement("div");

            productCard.className = "col-lg-4 col-md-6 col-sm-6";

            const wishlist = getWishlist();

            const isWishlisted = wishlist.some(item =>
                String(item.id) === String(product.id)
            );

            productCard.innerHTML = `
                <div class="shop-product-card">

                    <div class="shop-product-image">

                        <img src="${product.image}"
                             alt="${product.name}"
                             loading="lazy">

                        <button class="shop-wishlist-btn ${isWishlisted ? "active" : ""}"
                                data-id="${product.id}"
                                type="button"
                                title="Add to Wishlist"
                                aria-label="Add to Wishlist">

                            <i class="bi ${isWishlisted ? "bi-heart-fill" : "bi-heart"}"></i>

                        </button>

                    </div>

                    <div class="shop-product-info">

                        <p class="shop-product-category">
                            ${product.category}
                        </p>

                        <h5>${product.name}</h5>

                        <p class="shop-product-price">
                            ₹${Number(product.price).toLocaleString("en-IN")}
                        </p>

                        <div class="shop-product-actions">

                            <a href="product-details.html?id=${product.id}"
                               class="shop-view-btn">
                                View Details
                            </a>

                            <button class="shop-cart-btn"
                                    data-id="${product.id}"
                                    type="button">
                                Add to Cart
                            </button>

                        </div>

                    </div>

                </div>
            `;

            productContainer.appendChild(productCard);

        });

    }


    // ===================================
    // CATEGORY MATCHING
    // ===================================

    function matchesCategory(productCategory, selectedCategory) {

        const category = String(productCategory || "")
            .toLowerCase()
            .trim();

        switch (selectedCategory) {

            case "all":
                return true;

            case "women":
                return category.includes("women");

            case "men":
                return category.includes("men") &&
                       !category.includes("women");

            case "accessories":
                return category.includes("accessor");

            case "footwear":
                return category.includes("footwear");

            default:
                return category === selectedCategory;

        }

    }


    // ===================================
    // FILTER AND SORT PRODUCTS
    // ===================================

    function filterProducts() {

        let filteredProducts = [...products];

        // CATEGORY FILTER

        filteredProducts = filteredProducts.filter(product =>
            matchesCategory(product.category, selectedCategory)
        );


        // SEARCH FILTER

        if (searchText) {

            filteredProducts = filteredProducts.filter(product => {

                const name = String(product.name || "").toLowerCase();

                const category = String(product.category || "")
                    .toLowerCase();

                return name.includes(searchText) ||
                       category.includes(searchText);

            });

        }


        // PRICE FILTER

        filteredProducts = filteredProducts.filter(product =>
            Number(product.price) <= maximumPrice
        );


        // SORTING

        if (sortSelect.value === "low-high") {

            filteredProducts.sort((a, b) =>
                Number(a.price) - Number(b.price)
            );

        }

        else if (sortSelect.value === "high-low") {

            filteredProducts.sort((a, b) =>
                Number(b.price) - Number(a.price)
            );

        }

        else if (sortSelect.value === "name") {

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name)
            );

        }

        displayProducts(filteredProducts);

    }


    // ===================================
    // CATEGORY FILTER BUTTONS
    // ===================================

    categoryButtons.forEach(button => {

        button.addEventListener("click", function () {

            categoryButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterProducts();

        });

    });


    // ===================================
    // SEARCH PRODUCTS
    // ===================================

    searchInput.addEventListener("input", function () {

        searchText = this.value.trim().toLowerCase();

        filterProducts();

    });


    // ===================================
    // PRICE RANGE FILTER
    // ===================================

    priceRange.addEventListener("input", function () {

        maximumPrice = Number(this.value);

        priceValue.textContent =
            maximumPrice.toLocaleString("en-IN");

        filterProducts();

    });


    // ===================================
    // SORT PRODUCTS
    // ===================================

    sortSelect.addEventListener("change", filterProducts);


    // ===================================
    // ADD TO WISHLIST + ADD TO CART
    // ===================================

    productContainer.addEventListener("click", function (event) {


        // WISHLIST BUTTON

        const wishlistButton = event.target.closest(".shop-wishlist-btn");

        if (wishlistButton) {

            const productId = wishlistButton.dataset.id;

            const selectedProduct = products.find(product =>
                String(product.id) === String(productId)
            );

            if (!selectedProduct) return;

            let wishlist = getWishlist();

            const existingItem = wishlist.find(item =>
                String(item.id) === String(productId)
            );


            // REMOVE FROM WISHLIST

            if (existingItem) {

                wishlist = wishlist.filter(item =>
                    String(item.id) !== String(productId)
                );

                wishlistButton.classList.remove("active");

                wishlistButton.innerHTML =
                    '<i class="bi bi-heart"></i>';

                wishlistButton.title = "Add to Wishlist";

            }


            // ADD TO WISHLIST

            else {

                wishlist.push(selectedProduct);

                wishlistButton.classList.add("active");

                wishlistButton.innerHTML =
                    '<i class="bi bi-heart-fill"></i>';

                wishlistButton.title = "Remove from Wishlist";

            }


            localStorage.setItem(
                WISHLIST_KEY,
                JSON.stringify(wishlist)
            );

            console.log("Wishlist Updated:", wishlist);

            return;

        }


        // ADD TO CART BUTTON

        const cartButton = event.target.closest(".shop-cart-btn");

        if (!cartButton) return;

        const productId = cartButton.dataset.id;

        const selectedProduct = products.find(product =>
            String(product.id) === String(productId)
        );

        if (!selectedProduct) return;

        let cart = JSON.parse(
            localStorage.getItem(CART_KEY)
        ) || [];

        const existingItem = cart.find(item =>
            String(item.id) === String(productId)
        );


        if (existingItem) {

            existingItem.quantity =
                Number(existingItem.quantity || 1) + 1;

        }

        else {

            cart.push({

                ...selectedProduct,

                color: selectedProduct.colors?.[0] || "Default",

                size: selectedProduct.sizes?.[0] || "Standard",

                quantity: 1

            });

        }


        localStorage.setItem(
            CART_KEY,
            JSON.stringify(cart)
        );

        cartButton.textContent = "Added ✓";

        setTimeout(() => {

            cartButton.textContent = "Add to Cart";

        }, 1200);

    });


    // ===================================
    // CLEAR ALL FILTERS
    // ===================================

    clearFilters.addEventListener("click", function () {

        selectedCategory = "all";

        searchText = "";

        maximumPrice = Number(priceRange.max);


        searchInput.value = "";

        priceRange.value = priceRange.max;

        priceValue.textContent =
            maximumPrice.toLocaleString("en-IN");

        sortSelect.value = "default";


        categoryButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.category === "all"
            );

        });

        filterProducts();

    });


    // ===================================
    // INITIAL DISPLAY
    // ===================================

    priceValue.textContent =
        maximumPrice.toLocaleString("en-IN");

    filterProducts();

});
