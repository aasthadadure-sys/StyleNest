
// ===================================
// STYLENEST - CHECKOUT JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const checkoutForm = document.getElementById("checkoutForm");

    const checkoutItems = document.getElementById("checkoutItems");

    const subtotalElement = document.getElementById("checkoutSubtotal");
    const shippingElement = document.getElementById("checkoutShipping");
    const totalElement = document.getElementById("checkoutTotal");

    const placeOrderBtn = document.querySelector(".place-order-btn");

    // GET CART DATA

    let cart = JSON.parse(localStorage.getItem("styleNestCart")) || [];

    let subtotal = 0;
    let shipping = 0;
    let total = 0;

    // FORMAT PRICE

    function formatPrice(price) {
        return "₹" + Number(price).toLocaleString("en-IN");
    }

    // GET PRODUCT DETAILS

    function getProductDetails(item) {

        const product = typeof products !== "undefined"
            ? products.find(p => p.id == item.id)
            : null;

        return {
            name: item.name || product?.name || "Product",
            image: item.image || product?.image || "",
            price: Number(item.price ?? product?.price ?? 0),
            color: item.color || "Default",
            size: item.size || "Standard",
            quantity: Number(item.quantity) || 1
        };
    }

    // DISPLAY CHECKOUT ITEMS

    function displayCheckoutItems() {

        checkoutItems.innerHTML = "";

        subtotal = 0;

        if (cart.length === 0) {

            checkoutItems.innerHTML = `
                <div class="checkout-empty">
                    <i class="bi bi-bag-x"></i>
                    <h5>Your Cart is Empty</h5>
                    <p>Please add products before checkout.</p>
                    <a href="shop.html" class="btn btn-dark">
                        Continue Shopping
                    </a>
                </div>
            `;

            placeOrderBtn.disabled = true;
            placeOrderBtn.style.opacity = "0.5";

            updateSummary();
            return;
        }

        placeOrderBtn.disabled = false;
        placeOrderBtn.style.opacity = "1";

        cart.forEach(function (item) {

            const product = getProductDetails(item);

            const itemTotal = product.price * product.quantity;

            subtotal += itemTotal;

            checkoutItems.innerHTML += `
                <div class="checkout-item">

                    <img src="${product.image}" alt="${product.name}">

                    <div class="checkout-item-info">

                        <h6>${product.name}</h6>

                        <p>
                            Color: ${product.color}
                            | Size: ${product.size}
                        </p>

                        <p>Quantity: ${product.quantity}</p>

                    </div>

                    <div class="checkout-item-price">
                        ${formatPrice(itemTotal)}
                    </div>

                </div>
            `;

        });

        updateSummary();
    }

    // UPDATE ORDER SUMMARY

    function updateSummary() {

        shipping = subtotal >= 999 || subtotal === 0 ? 0 : 99;

        total = subtotal + shipping;

        subtotalElement.textContent = formatPrice(subtotal);

        shippingElement.textContent =
            shipping === 0 && subtotal > 0
                ? "Free"
                : formatPrice(shipping);

        totalElement.textContent = formatPrice(total);
    }

    // PLACE ORDER

    checkoutForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty. Please add products first.");
            return;
        }

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        const paymentMethod = document.querySelector(
            'input[name="paymentMethod"]:checked'
        ).value;

        const orderItems = cart.map(function (item) {

            return getProductDetails(item);

        });

        const order = {

            orderId: "SN" + Date.now(),

            customer: {
                name: document.getElementById("fullName").value.trim(),
                email: document.getElementById("email").value.trim(),
                phone: document.getElementById("phone").value.trim(),
                pincode: document.getElementById("pincode").value.trim(),
                address: document.getElementById("address").value.trim(),
                city: document.getElementById("city").value.trim(),
                state: document.getElementById("state").value.trim()
            },

            items: orderItems,

            subtotal: subtotal,
            shipping: shipping,
            total: total,

            paymentMethod: paymentMethod,

            orderDate: new Date().toLocaleString("en-IN"),

            status: "Order Placed"

        };

        // SAVE ORDER

        let orders = JSON.parse(
            localStorage.getItem("styleNestOrders")
        ) || [];

        orders.push(order);

        localStorage.setItem(
            "styleNestOrders",
            JSON.stringify(orders)
        );

        // CLEAR CART

        localStorage.removeItem("styleNestCart");

        alert("Your order has been placed successfully!");

        window.location.href = "orders.html";

    });

    // INITIALIZE CHECKOUT

    displayCheckoutItems();

});
