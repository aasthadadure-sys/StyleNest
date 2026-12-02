
/* ===================================
   STYLENEST - CART JAVASCRIPT
=================================== */

document.addEventListener("DOMContentLoaded", function () {

    const cartItemsContainer = document.getElementById("cartItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const shippingCost = document.getElementById("shippingCost");
    const cartTotal = document.getElementById("cartTotal");
    const shippingMessage = document.getElementById("shippingMessage");
    const checkoutBtn = document.getElementById("checkoutBtn");

    const SHIPPING_CHARGE = 99;
    const FREE_SHIPPING_LIMIT = 999;

    // GET CART DATA
    function getCart() {
        try {
            const data = JSON.parse(localStorage.getItem("styleNestCart"));
            return Array.isArray(data) ? data : [];
        } catch (error) {
            return [];
        }
    }

    // SAVE CART DATA
    function saveCart(cart) {
        localStorage.setItem("styleNestCart", JSON.stringify(cart));
    }

    // FORMAT PRICE
    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    // DISPLAY CART
    function displayCart() {

        const cart = getCart();

        cartItemsContainer.innerHTML = "";

        if (cart.length === 0) {

            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="bi bi-bag"></i>
                    <h3>Your Cart is Empty</h3>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <a href="shop.html">Explore Products</a>
                </div>
            `;

            cartSubtotal.textContent = "₹0";
            shippingCost.textContent = "₹0";
            cartTotal.textContent = "₹0";

            shippingMessage.textContent =
                "Add products to your cart to continue.";

            checkoutBtn.disabled = true;

            return;
        }

        checkoutBtn.disabled = false;

        let subtotal = 0;

        cart.forEach((item, index) => {

            const price = Number(item.price) || 0;
            const quantity = Math.max(1, parseInt(item.quantity) || 1);
            const itemTotal = price * quantity;

            subtotal += itemTotal;

            const image = item.image || "assets/images/placeholder.jpg";

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div class="cart-product">

                    <img src="${image}" alt="${item.name || "Product"}">

                    <div class="cart-product-info">

                        <h5>${item.name || "Fashion Product"}</h5>

                        <p>Color: ${item.color || "Default"}</p>

                        <p>Size: ${item.size || "Standard"}</p>

                        <p class="cart-price">
                            ${formatPrice(price)}
                        </p>

                        <button
                            type="button"
                            class="remove-item"
                            data-index="${index}">
                            <i class="bi bi-trash3"></i>
                            Remove
                        </button>

                    </div>

                </div>

                <div class="cart-quantity">

                    <button
                        type="button"
                        class="decrease-quantity"
                        data-index="${index}"
                        aria-label="Decrease quantity">
                        <i class="bi bi-dash"></i>
                    </button>

                    <span>${quantity}</span>

                    <button
                        type="button"
                        class="increase-quantity"
                        data-index="${index}"
                        aria-label="Increase quantity">
                        <i class="bi bi-plus"></i>
                    </button>

                </div>

                <div class="cart-item-subtotal">
                    ${formatPrice(itemTotal)}
                </div>
            `;

            cartItemsContainer.appendChild(cartItem);

            const imageElement = cartItem.querySelector("img");

            imageElement.addEventListener("error", function () {
                this.style.display = "none";
            });

        });

        // SHIPPING CALCULATION
        const shipping = subtotal >= FREE_SHIPPING_LIMIT
            ? 0
            : SHIPPING_CHARGE;

        const total = subtotal + shipping;

        cartSubtotal.textContent = formatPrice(subtotal);

        shippingCost.textContent =
            shipping === 0 ? "FREE" : formatPrice(shipping);

        cartTotal.textContent = formatPrice(total);

        if (shipping === 0) {

            shippingMessage.textContent =
                "Congratulations! You have unlocked free shipping.";

        } else {

            shippingMessage.textContent =
                "Add " + formatPrice(FREE_SHIPPING_LIMIT - subtotal) +
                " more to get free shipping.";

        }

    }

    // QUANTITY AND REMOVE ACTIONS
    cartItemsContainer.addEventListener("click", function (event) {

        const cart = getCart();

        const increaseButton = event.target.closest(".increase-quantity");
        const decreaseButton = event.target.closest(".decrease-quantity");
        const removeButton = event.target.closest(".remove-item");

        // INCREASE QUANTITY
        if (increaseButton) {

            const index = Number(increaseButton.dataset.index);

            if (cart[index]) {

                cart[index].quantity =
                    (parseInt(cart[index].quantity) || 1) + 1;

                saveCart(cart);
                displayCart();

            }

            return;
        }

        // DECREASE QUANTITY
        if (decreaseButton) {

            const index = Number(decreaseButton.dataset.index);

            if (cart[index]) {

                const quantity = parseInt(cart[index].quantity) || 1;

                if (quantity > 1) {

                    cart[index].quantity = quantity - 1;

                    saveCart(cart);
                    displayCart();

                }

            }

            return;
        }

        // REMOVE PRODUCT
        if (removeButton) {

            const index = Number(removeButton.dataset.index);

            if (cart[index]) {

                const productName = cart[index].name || "this product";

                const confirmRemove = confirm(
                    `Are you sure you want to remove "${productName}" from your cart?`
                );

                if (confirmRemove) {

                    cart.splice(index, 1);

                    saveCart(cart);
                    displayCart();

                }

            }

            return;
        }

    });

    // CHECKOUT BUTTON
    checkoutBtn.addEventListener("click", function () {

        const cart = getCart();

        if (cart.length === 0) {

            alert("Your cart is empty!");
            return;

        }

        window.location.href = "checkout.html";

    });

    // INITIAL DISPLAY
    displayCart();

});
