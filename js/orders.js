
// ===================================
// STYLENEST - ORDERS JAVASCRIPT
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    const ordersContainer = document.getElementById("ordersContainer");
    const emptyOrders = document.getElementById("emptyOrders");
    const orderCount = document.getElementById("orderCount");

    // GET SAVED ORDERS

    let orders = JSON.parse(
        localStorage.getItem("styleNestOrders")
    ) || [];

    // FORMAT PRICE

    function formatPrice(price) {
        return "₹" + Number(price || 0).toLocaleString("en-IN");
    }

    // PREVENT HTML INJECTION

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, function (char) {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[char];

        });

    }

    // SAVE ORDERS

    function saveOrders() {

        localStorage.setItem(
            "styleNestOrders",
            JSON.stringify(orders)
        );

    }

    // DISPLAY ORDER COUNT

    function displayOrderCount() {

        orderCount.textContent =
            orders.length + (orders.length === 1 ? " Order" : " Orders");

    }

    // DISPLAY ALL ORDERS

    function displayOrders() {

        ordersContainer.innerHTML = "";

        displayOrderCount();

        if (orders.length === 0) {

            emptyOrders.style.display = "block";
            return;

        }

        emptyOrders.style.display = "none";

        // NEWEST ORDER FIRST

        const sortedOrders = [...orders].reverse();

        sortedOrders.forEach(function (order) {

            const customer = order.customer || {};

            const items = Array.isArray(order.items)
                ? order.items
                : [];

            const isCancelled = order.status === "Cancelled";

            // PRODUCT DETAILS

            let productsHTML = "";

            items.forEach(function (item) {

                const name = escapeHTML(item.name || "Product");
                const image = escapeHTML(item.image || "");
                const color = escapeHTML(item.color || "Default");
                const size = escapeHTML(item.size || "Standard");

                const quantity = Number(item.quantity) || 1;
                const price = Number(item.price) || 0;

                productsHTML += `
                    <div class="order-product">

                        <img
                            src="${image}"
                            alt="${name}"
                            onerror="this.src='https://placehold.co/100x120?text=Product'"
                        >

                        <div class="order-product-info">

                            <h6>${name}</h6>

                            <p>Color: ${color}</p>

                            <p>Size: ${size}</p>

                            <p>Quantity: ${quantity}</p>

                        </div>

                        <div class="order-product-price">
                            ${formatPrice(price * quantity)}
                        </div>

                    </div>
                `;

            });

            // ORDER CARD

            const orderCard = document.createElement("div");

            orderCard.className = "order-card";

            const statusClass = isCancelled
                ? "order-status cancelled"
                : "order-status";

            const statusIcon = isCancelled
                ? "bi-x-circle-fill"
                : "bi-check-circle-fill";

            orderCard.innerHTML = `

                <!-- ORDER HEADER -->

                <div class="order-card-header">

                    <div>

                        <h5>
                            Order ID:
                            ${escapeHTML(order.orderId || "N/A")}
                        </h5>

                        <p>
                            Ordered on:
                            ${escapeHTML(order.orderDate || "Date unavailable")}
                        </p>

                    </div>

                    <span class="${statusClass}">
                        <i class="bi ${statusIcon}"></i>
                        ${escapeHTML(order.status || "Order Placed")}
                    </span>

                </div>


                <!-- ORDER PRODUCTS -->

                <div class="order-card-body">

                    ${productsHTML || "<p>No product details available.</p>"}

                </div>


                <!-- ORDER FOOTER -->

                <div class="order-card-footer">

                    <div class="order-payment">

                        <i class="bi bi-credit-card"></i>

                        Payment:
                        <strong>
                            ${escapeHTML(order.paymentMethod || "Not specified")}
                        </strong>

                    </div>

                    <div class="order-total">

                        Total Amount:

                        <span>
                            ${formatPrice(order.total)}
                        </span>

                    </div>

                </div>

                ${!isCancelled ? `

                    <div class="order-actions">

                        <button
                            class="cancel-order-btn"
                            data-order-id="${escapeHTML(order.orderId)}">

                            <i class="bi bi-x-circle"></i>
                            Cancel Order

                        </button>

                    </div>

                ` : ""}

            `;

            ordersContainer.appendChild(orderCard);

        });

    }

    // CANCEL ORDER

    ordersContainer.addEventListener("click", function (event) {

        const cancelButton = event.target.closest(".cancel-order-btn");

        if (!cancelButton) return;

        const orderId = cancelButton.dataset.orderId;

        const confirmCancel = confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        const orderIndex = orders.findIndex(function (order) {

            return String(order.orderId) === String(orderId);

        });

        if (orderIndex === -1) {

            alert("Order not found.");
            return;

        }

        if (orders[orderIndex].status === "Cancelled") {

            alert("This order is already cancelled.");
            return;

        }

        // UPDATE ORDER STATUS

        orders[orderIndex].status = "Cancelled";

        // SAVE UPDATED ORDER

        saveOrders();

        // REFRESH ORDERS

        displayOrders();

        alert("Your order has been cancelled successfully!");

    });

    // INITIALIZE

    displayOrders();

});
