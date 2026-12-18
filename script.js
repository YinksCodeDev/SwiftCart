/* SWIFTCART PRODUCTS */
const products = [
    {
        id: 1,
        name: "Classic Sneakers",
        category: "Shoes",
        price: 45000,
        image: "images/shoes-1.jpg"
    },
    {
        id: 2,
        name: "Premium Hoodie",
        category: "Fashion",
        price: 35000,
        image: "images/fashion-1.jpg"
    },
    {
        id: 3,
        name: "Beauty Essentials Set",
        category: "Beauty",
        price: 28000,
        image: "images/beauty-1.jpg"
    },
    {
        id: 4,
        name: "Signature Perfume",
        category: "Perfumes",
        price: 55000,
        image: "images/perfume-1.jpg"
    },
    {
        id: 5,
        name: "Classic Burger",
        category: "Food",
        price: 8500,
        image: "images/food-1.jpg"
    },
    {
        id: 6,
        name: "Leather Casual Shoes",
        category: "Shoes",
        price: 60000,
        image: "images/shoes-2.jpg"
    },
    {
        id: 7,
        name: "Classic T-Shirt",
        category: "Fashion",
        price: 18000,
        image: "images/fashion-2.jpg"
    },
    {
        id: 8,
        name: "Luxury Fragrance",
        category: "Perfumes",
        price: 75000,
        image: "images/perfume-2.jpg"
    }
];


/* PRODUCT CONTAINER */
const productGrid = document.querySelector(".product-grid");


/* DISPLAY PRODUCTS */
function displayProducts(productsToDisplay) {
    productGrid.innerHTML = "";
    productsToDisplay.forEach(product => {
        const productCard = document.createElement("article");
        productCard.classList.add("product-card");
        productCard.innerHTML = `
            <div class="product-image">
                <img 
                    src="${product.image}" 
                    alt="${product.name}"
                >
            </div>
            <div class="product-info">
                <span class="product-category">
                    ${product.category}
                </span>
                <h3>${product.name}</h3>
                <div class="product-bottom">
                    <strong>
                        ₦${product.price.toLocaleString()}
                    </strong>
                    <button 
                        class="add-cart"
                        data-id="${product.id}"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(productCard);
    });
}


/* INITIAL DISPLAY */
displayProducts(products);

/* SHOPPING CART*/
let cart = JSON.parse(localStorage.getItem("swiftCart")) || [];
const cartCount = document.querySelector(".cart-count");

/* ADD TO CART */
productGrid.addEventListener("click", (event) => {
    if (!event.target.classList.contains("add-cart")) {
        return;
    }
    const productId = Number(event.target.dataset.id);
    const product = products.find(
        product => product.id === productId
    );
    if (product) {
        cart.push(product);
        updateCartCount();
        event.target.textContent = "Added ✓";
        setTimeout(() => {
            event.target.textContent = "Add to Cart";
        }, 1000);
    }
});


/* UPDATE CART COUNT*/
function updateCartCount() {
    localStorage.setItem("swiftCart", JSON.stringify(cart));
    cartCount.textContent = cart.length;
    const cartItems = document.querySelector(".cart-items");
    const cartTotal = document.querySelector(".cart-total strong");
    cartItems.innerHTML = "";
    let total = 0;
    // Group identical products
    const groupedCart = {};
    cart.forEach(product => {
        if (!groupedCart[product.id]) {
            groupedCart[product.id] = {
                product: product,
                quantity: 0
            };
        }
        groupedCart[product.id].quantity++;
    });
    Object.values(groupedCart).forEach(({ product, quantity }) => {
        total += product.price * quantity;
        const item = document.createElement("div");
        item.classList.add("cart-item");
        item.innerHTML = `
            <div>
                <h3>${product.name}</h3>
                <p>₦${product.price.toLocaleString()}</p>
            </div>
            <div class="cart-controls">
                <button
                    class="decrease-item"
                    data-id="${product.id}"
                >
                    -
                </button>
                <span>${quantity}</span>
                <button
                    class="increase-item"
                    data-id="${product.id}"
                >
                    +
                </button>
            </div>
            <button
                class="remove-item"
                data-id="${product.id}"
            >
                Remove
            </button>
        `;
        cartItems.appendChild(item);
    });
    cartTotal.textContent = `₦${total.toLocaleString()}`;
}
updateCartCount();

const cartItems = document.querySelector(".cart-items");
cartItems.addEventListener("click", (event) => {
    const button = event.target;
    if (
        !button.classList.contains("increase-item") &&
        !button.classList.contains("decrease-item") &&
        !button.classList.contains("remove-item")
    ) {
        return;
    }
    const id = Number(button.dataset.id);
    const index = cart.findIndex(product => product.id === id);
    if (index === -1) {
        return;
    }
    /* INCREASE QUANTITY */
    if (button.classList.contains("increase-item")) {
        cart.push(cart[index]);
        updateCartCount();
        return;
    }
    /* DECREASE QUANTITY */
    if (button.classList.contains("decrease-item")) {
        cart.splice(index, 1);
        updateCartCount();
        return;
    }
    /* REMOVE ITEM */
    if (button.classList.contains("remove-item")) {
        cart = cart.filter(product => product.id !== id);
        updateCartCount();
        return;
    }
});

/* CART PANEL */
const cartButton = document.querySelector(".cart-btn");
const cartPanel = document.querySelector(".cart-panel");
const closeCart = document.querySelector(".close-cart");


/* OPEN CART */
cartButton.addEventListener("click", () => {
    cartPanel.classList.add("active");
});


/* CLOSE CART */
closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("active");
});

/* CHECKOUT */
const checkoutBtn = document.querySelector(".checkout-btn");
checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    const checkoutSection = document.querySelector(".checkout-section");
    checkoutSection.classList.add("active");
    updateCheckout();
});

const checkoutState = document.querySelector("#checkout-state");
checkoutState.addEventListener("change", () => {
    updateCheckout();
});

const closeCheckout = document.querySelector(".close-checkout");
const checkoutSection = document.querySelector(".checkout-section");

closeCheckout.addEventListener("click", () => {
    checkoutSection.classList.remove("active");
});

/*PLACE ORDER */
const placeOrderBtn = document.querySelector(".place-order-btn");
placeOrderBtn.addEventListener("click", () => {
    const name = document.querySelector("#checkout-name").value.trim();
    const phone = document.querySelector("#checkout-phone").value.trim();
    const email = document.querySelector("#checkout-email").value.trim();
    const address = document.querySelector("#checkout-address").value.trim();
    const city = document.querySelector("#checkout-city").value.trim();
    const state = document.querySelector("#checkout-state").value;
    // Validate customer information
    if (name === "") {
        alert("Please enter your full name.");
        return;
    }
    if (phone === "") {
        alert("Please enter your phone number.");
        return;
    }
    if (email === "") {
        alert("Please enter your email address.");
        return;
    }
    if (address === "") {
        alert("Please enter your delivery address.");
        return;
    }
    if (city === "") {
        alert("Please enter your city.");
        return;
    }
    if (state === "") {
        alert("Please select your state.");
        return;
    }
    // Get payment method
    const paymentMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    ).value;
    // Get current order total
    const total = document.querySelector("#checkout-total").textContent;
    // Generate order number
    const orderNumber =
        "SC-" + Math.floor(10000 + Math.random() * 90000);
     
        const order = {
    orderNumber: orderNumber,
    customer: {
        name: name,
        phone: phone,
        email: email,
        address: address,
        city: city,
        state: state
    },

    items: [...cart],
    subtotal: document.querySelector("#checkout-subtotal").textContent,
    delivery: document.querySelector("#checkout-delivery").textContent,
    total: document.querySelector("#checkout-total").textContent,
    paymentMethod: paymentMethod,
    status: "Pending",
    date: new Date().toISOString()
};
  saveOrder(order);
    // Display order information
    document.querySelector("#confirmation-order-number").textContent =
        orderNumber;
    document.querySelector("#confirmation-payment").textContent =
        paymentMethod === "online"
            ? "Pay Online"
            : "Pay on Delivery";
    document.querySelector("#confirmation-location").textContent =
        `${city}, ${state}`;
    document.querySelector("#confirmation-total").textContent =
        total;
   // Keep checkout visible and show confirmation
     document.querySelector("#order-confirmation").classList.add("active");
     // Clear cart after successful order
     cart.length = 0;
     localStorage.removeItem("swiftCart");
     updateCartCount();
});

/*CONTINUE SHOPPING */
const continueShoppingBtn = document.querySelector("#continue-shopping-btn");
continueShoppingBtn.addEventListener("click", () => {
    document
        .querySelector("#order-confirmation")
        .classList.remove("active");
    document
        .querySelector(".checkout-section")
        .classList.remove("active");
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* CHECKOUT FUNCTION */
function updateCheckout() {
    const checkoutItems = document.querySelector(".checkout-items");
    const checkoutSubtotal = document.querySelector("#checkout-subtotal");
    const checkoutDelivery = document.querySelector("#checkout-delivery");
    const checkoutTotal = document.querySelector("#checkout-total");

    checkoutItems.innerHTML = "";

    let subtotal = 0;

    const groupedCart = {};
    cart.forEach(product => {
        if (!groupedCart[product.id]) {
            groupedCart[product.id] = {
                product: product,
                quantity: 0
            };
        }
        groupedCart[product.id].quantity++;
    });

    Object.values(groupedCart).forEach(({ product, quantity }) => {
        const itemTotal = Number(product.price) * quantity;
        subtotal += itemTotal;

        const item = document.createElement("div");
        item.classList.add("checkout-item");

        item.innerHTML = `
            <div>
                <h4>${product.name}</h4>
                <p>₦${Number(product.price).toLocaleString()} × ${quantity}</p>
            </div>
            <strong>
                ₦${itemTotal.toLocaleString()}
            </strong>
        `;
        checkoutItems.appendChild(item);
    });

    const state = document.querySelector("#checkout-state").value;
    let deliveryFee = 5000;
    if (state === "lagos") {
        deliveryFee = 3000;
    } else if (state === "ogun") {
        deliveryFee = 4000;
    } else if (state === "oyo") {
        deliveryFee = 5000;
    } else if (state === "osun") {
        deliveryFee = 5500;
    } else if (state === "ondo") {
        deliveryFee = 6000;
    } else if (state === "ekiti") {
        deliveryFee = 6000;
    } else if (state === "abuja") {
        deliveryFee = 7000;
    } else if (state === "rivers") {
        deliveryFee = 8000;
    } else if (state === "delta") {
        deliveryFee = 7500;
    } else if (state === "other") {
        deliveryFee = 7000;
    }
    const finalTotal = subtotal + deliveryFee;
    checkoutSubtotal.textContent =
        `₦${subtotal.toLocaleString()}`;
    checkoutDelivery.textContent =
        `₦${deliveryFee.toLocaleString()}`;
    checkoutTotal.textContent =
        `₦${finalTotal.toLocaleString()}`;
}

/* SAVE ORDER */
function saveOrder(order) {
    const orders = JSON.parse(
        localStorage.getItem("swiftCartOrders") || "[]"
    );
    orders.push(order);
    localStorage.setItem(
        "swiftCartOrders",
        JSON.stringify(orders)
    );
}
/* DISPLAY ORDERS */
function displayOrders() {
    const ordersList = document.querySelector("#orders-list");
    const ordersCount = document.querySelector("#orders-count");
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
        const card = document.createElement("div");
        card.classList.add("order-card");
        card.innerHTML = `
            <div class="order-card-header">
                <h3>${order.orderNumber}</h3>
                <span class="order-status">
                    ${order.status}
                </span>
            </div>
            <div class="order-card-details">
                <div>
                    <span>Customer</span><br>
                    ${order.customer.name}
                </div>
                <div>
                    <span>Phone</span><br>
                    ${order.customer.phone}
                </div>
                <div>
                    <span>Location</span><br>
                    ${order.customer.city}, ${order.customer.state}
                </div>
                <div>
                    <span>Payment</span><br>
                    ${order.paymentMethod === "online"
                        ? "Pay Online"
                        : "Pay on Delivery"}
                </div>
            </div>
            <div class="order-card-total">
                <span>Total</span>
                <strong>${order.total}</strong>
            </div>
        `;
        ordersList.appendChild(card);
    });
}
displayOrders();

/* SEARCH BOX */
const searchButton = document.querySelector(".search-btn");
const searchBox = document.querySelector(".search-box");
const searchInput = document.querySelector("#search-input");

searchButton.addEventListener("click", () => {
    searchBox.classList.toggle("active");
    if (searchBox.classList.contains("active")) {
        searchInput.focus();
    }
});

searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filteredProducts);
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});