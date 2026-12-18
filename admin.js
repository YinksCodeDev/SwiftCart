/* ADMIN */
function loadAdminOrders() {
    const ordersList =
        document.querySelector("#admin-orders-list");
    const ordersCount =
        document.querySelector("#admin-orders-count");
    const orders = JSON.parse(
        localStorage.getItem("swiftCartOrders") || "[]"
    );
    ordersList.innerHTML = "";
    ordersCount.textContent =
        `${orders.length} ${orders.length === 1 ? "Order" : "Orders"}`;
    if (orders.length === 0) {
        ordersList.innerHTML = `
            <p>No orders yet.</p>
        `;
        return;
    }
    orders.slice().reverse().forEach(order => {
        const orderCard = document.createElement("div");
        orderCard.classList.add("admin-order-card");
           
        orderCard.dataset.search = `
          ${order.orderNumber}
          ${order.customer.name}
          ${order.customer.phone}
          ${order.customer.email}
          ${order.customer.city}
          ${order.customer.state}
          ${order.status}
          ${order.paymentMethod}
        `.toLowerCase();

        orderCard.innerHTML = `
            <div class="admin-order-top admin-order-toggle">
                <h3>${order.orderNumber}</h3>

                 <select
                    class="admin-order-status ${
                        order.status === "Pending"
                            ? "status-pending"
                            : order.status === "Processing"
                            ? "status-processing"
                            : "status-completed"
                    }"
                    data-order="${order.orderNumber}">
                    
                   <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>
                        Pending
                     </option>

                    <option value="Processing" ${order.status === "Processing" ? "selected" : ""}>
                        Processing
                      </option>

                    <option value="Completed" ${order.status === "Completed" ? "selected" : ""}>
                      Completed
                      </option>
              </select>
            </div>

                <div class= "admin-order-details">
                    <div class="admin-order-info">
            <div>
                <small>Customer</small>
                <p>${order.customer.name}</p>
            </div>

            <div>
                <small>Phone</small>
                <p>${order.customer.phone}</p>
            </div>

            <div>
                <small>Email</small>
                <p>${order.customer.email}</p>
            </div>

            <div>
                <small>Location</small>
                <p>
                    ${order.customer.city},
                    ${order.customer.state}
                </p>
            </div>

            <div>
                <small>Payment</small>
                <p>
                    ${
                        order.paymentMethod === "online"
                            ? "Pay Online"
                            : "Pay on Delivery"
                    }
                </p>
            </div>

            <div>
                <small>Order Date</small>
                <p>
                    ${new Date(order.date).toLocaleString()}
                </p>
            </div>

            <div>
                <small>Status</small>
                <p class="admin-order-status-text">
                    ${order.status}
                </p>
            </div>
        </div>

        <div class="admin-order-items">
            <h4>Items Ordered</h4>
            <div class="admin-order-items-list">
                ${
                    (() => {
                        const groupedItems = {};
                        order.items.forEach(item => {
                            if (!groupedItems[item.id]) {
                                groupedItems[item.id] = {
                                    product: item,
                                    quantity: 0
                                };
                            }
                            groupedItems[item.id].quantity++;
                        });
                        return Object.values(groupedItems)
                            .map(({ product, quantity }) => `
                                <div class="admin-item">
                                    <span>
                                        ${product.name} × ${quantity}
                                    </span>

                                    <span>
                                        ₦${(
                                            Number(product.price) * quantity
                                        ).toLocaleString()}
                                    </span>
                                </div>
                            `)
                            .join("");
                    })()
                }
            </div>
        </div>


        <div class="admin-order-breakdown">

            <div class="admin-breakdown-row">
                <span>Subtotal</span>
                <strong>${order.subtotal}</strong>
            </div>

            <div class="admin-breakdown-row">
                <span>Delivery</span>
                <strong>${order.delivery}</strong>
            </div>

            <div class="admin-breakdown-total">
                <span>Total</span>
                <strong>${order.total}</strong>
            </div>

        </div>
                `;
                ordersList.appendChild(orderCard);

                const orderTop = orderCard.querySelector(".admin-order-top"); const orderDetails = orderCard.querySelector(".admin-order-details");
                orderTop.addEventListener("click", (event) => {
                if (event.target.closest(".admin-order-status")) {
                    return;
                }
                if (orderDetails.style.display === "block") {
                    orderDetails.style.display = "none";
                } else {
                    orderDetails.style.display = "block";
                }
                });
            });
        }

function updateStatusStyle(select) {
select.classList.remove(
    "status-pending",
    "status-processing",
    "status-completed"
);

if (select.value === "Pending") {
    select.classList.add("status-pending");
} else if (select.value === "Processing") {
    select.classList.add("status-processing");
} else if (select.value === "Completed") {
    select.classList.add("status-completed");
}
}
loadAdminOrders();

document.addEventListener("change", (event) => {
    if (!event.target.classList.contains("admin-order-status")) {
        return;
    }
    const orderNumber = event.target.dataset.order;
    const newStatus = event.target.value;
    updateStatusStyle(event.target);
    const orderCard = event.target.closest(".admin-order-card");
    if (orderCard) {
    const statusText = orderCard.querySelector(
        ".admin-order-status-text"
    );
    if (statusText) {
        statusText.textContent = newStatus;
    }
}
    const orders = JSON.parse(
        localStorage.getItem("swiftCartOrders") || "[]"
    );
    const order = orders.find(
        order => order.orderNumber === orderNumber
    );
    if (!order) {
        return;
    }
    order.status = newStatus;
    localStorage.setItem(
        "swiftCartOrders",
        JSON.stringify(orders)
    );
    updateAdminStats();
});



/* STATISTICS */
    function updateAdminStats() {
    const orders = JSON.parse(
        localStorage.getItem("swiftCartOrders") || "[]"
    );
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(
        order => order.status === "Pending"
    ).length;
    const processingOrders = orders.filter(
        order => order.status === "Processing"
    ).length;
    const completedOrders = orders.filter(
        order => order.status === "Completed"
    ).length;
    const totalRevenue = orders.reduce((sum, order) => {
        const amount = Number(
            String(order.total).replace(/[₦,]/g, "")
        );
        return sum + amount;
    }, 0);
    document.querySelector("#total-orders").textContent =
        totalOrders;
    document.querySelector("#pending-orders").textContent =
        pendingOrders;
    document.querySelector("#processing-orders").textContent =
        processingOrders;
    document.querySelector("#completed-orders").textContent =
        completedOrders;
    document.querySelector("#total-revenue").textContent =
        `₦${totalRevenue.toLocaleString()}`;
    }

updateAdminStats();

/* ORDER SEARCH */
const orderSearch = document.getElementById("order-search");
const orderStatusFilter = document.getElementById("order-status-filter");
orderSearch.addEventListener("input", () => {
const searchValue = orderSearch.value
    .toLowerCase()
    .trim();

const orderCards = document.querySelectorAll(
    ".admin-order-card"
);

orderCards.forEach(card => {

   const orderText = (
    card.dataset.search + " " + card.textContent
)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

    const matchesSearch = orderText.includes(searchValue);
    const selectedStatus = orderStatusFilter.value;
    const cardStatus = card.querySelector(
        ".admin-order-status"
    ).value.toLowerCase();

    const matchesStatus =
     selectedStatus === "all" ||
     cardStatus === selectedStatus;

     card.style.display =
     matchesSearch && matchesStatus
       ? "block"
       : "none"; 
});
});