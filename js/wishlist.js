
/* ===================================
   STYLENEST - WISHLIST JAVASCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const wishlistContainer = document.getElementById("wishlistContainer");
    const emptyWishlist = document.getElementById("emptyWishlist");
    const wishlistCount = document.getElementById("wishlistCount");

    const WISHLIST_KEY = "styleNestWishlist";
    const CART_KEY = "styleNestCart";

    let wishlist = JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];

    // SAVE WISHLIST
    function saveWishlist() {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    }

    // DISPLAY WISHLIST
    function displayWishlist() {

        if (!wishlistContainer) return;

        wishlistContainer.innerHTML = "";

        if (wishlistCount) {
            wishlistCount.textContent = wishlist.length;
        }

        if (wishlist.length === 0) {

            if (emptyWishlist) {
                emptyWishlist.style.display = "block";
            }

            return;
        }

        if (emptyWishlist) {
            emptyWishlist.style.display = "none";
        }

        wishlist.forEach(function (product) {

            const productCard = document.createElement("div");

            productCard.className = "col-md-6 col-lg-4";

            productCard.innerHTML = `
                <div class="wishlist-card">

                    <div class="wishlist-image">
                        <img src="${product.image}" alt="${product.name}">

                        <button class="wishlist-remove"
                            data-id="${product.id}"
                            title="Remove from Wishlist">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>

                    <div class="wishlist-product-info">

                        <p class="wishlist-category">
                            ${product.category || "FASHION"}
                        </p>

                        <h5>${product.name}</h5>

                        <div class="wishlist-rating">
                            <i class="bi bi-star-fill"></i>
                            ${product.rating || "4.5"}
                        </div>

                        <div class="wishlist-price">
                            ₹${product.price}
                        </div>

                        <div class="wishlist-actions">

                            <button class="wishlist-cart-btn"
                                data-id="${product.id}">
                                <i class="bi bi-bag"></i>
                                Add to Cart
                            </button>

                            <a href="product-details.html?id=${product.id}"
                                class="wishlist-view-btn">
                                View Details
                            </a>

                        </div>

                    </div>

                </div>
            `;

            wishlistContainer.appendChild(productCard);

        });
    }

    // REMOVE FROM WISHLIST
    if (wishlistContainer) {

        wishlistContainer.addEventListener("click", function (event) {

            const removeButton = event.target.closest(".wishlist-remove");

            if (removeButton) {

                const productId = Number(removeButton.dataset.id);

                wishlist = wishlist.filter(function (product) {
                    return Number(product.id) !== productId;
                });

                saveWishlist();
                displayWishlist();
            }

            // ADD TO CART
            const cartButton = event.target.closest(".wishlist-cart-btn");

            if (cartButton) {

                const productId = Number(cartButton.dataset.id);

                const product = wishlist.find(function (item) {
                    return Number(item.id) === productId;
                });

                if (!product) return;

                let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

                const existingProduct = cart.find(function (item) {
                    return Number(item.id) === productId;
                });

                if (existingProduct) {
                    existingProduct.quantity += 1;
                } else {
                    cart.push({
                        ...product,
                        quantity: 1,
                        color: product.colors?.[0] || "Default",
                        size: product.sizes?.[0] || "M"
                    });
                }

                localStorage.setItem(CART_KEY, JSON.stringify(cart));

                alert("Product added to cart successfully!");
            }

        });
    }

    // INITIALIZE WISHLIST
    displayWishlist();

});
