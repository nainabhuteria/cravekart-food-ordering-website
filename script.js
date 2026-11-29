
// CRAVEKART - FOOD ORDERING WEBSITE

const foods = [
    {id:1, name:"Margherita Pizza", price:199, category:"Pizza", emoji:"🍕"},
    {id:2, name:"Farmhouse Pizza", price:249, category:"Pizza", emoji:"🍕"},
    {id:3, name:"Cheese Burger", price:149, category:"Burger", emoji:"🍔"},
    {id:4, name:"Veg Burger", price:119, category:"Burger", emoji:"🍔"},
    {id:5, name:"French Fries", price:99, category:"Snacks", emoji:"🍟"},
    {id:6, name:"Veg Momos", price:119, category:"Snacks", emoji:"🥟"},
    {id:7, name:"Garlic Bread", price:129, category:"Snacks", emoji:"🥖"},
    {id:8, name:"White Sauce Pasta", price:179, category:"Pizza", emoji:"🍝"},
    {id:9, name:"Red Sauce Pasta", price:169, category:"Pizza", emoji:"🍝"},
    {id:10, name:"Chole Bhature", price:149, category:"Indian", emoji:"🍛"},
    {id:11, name:"Masala Dosa", price:129, category:"Indian", emoji:"🥞"},
    {id:12, name:"Paneer Tikka", price:199, category:"Indian", emoji:"🧀"},
    {id:13, name:"Veg Biryani", price:179, category:"Indian", emoji:"🍚"},
    {id:14, name:"Rajma Rice", price:139, category:"Indian", emoji:"🍲"},
    {id:15, name:"Cold Coffee", price:99, category:"Drinks", emoji:"🥤"},
    {id:16, name:"Chocolate Shake", price:119, category:"Drinks", emoji:"🥤"},
    {id:17, name:"Chocolate Brownie", price:89, category:"Dessert", emoji:"🍫"},
    {id:18, name:"Ice Cream", price:79, category:"Dessert", emoji:"🍨"},
    {id:19, name:"Veg Sandwich", price:109, category:"Snacks", emoji:"🥪"},
    {id:20, name:"Spring Rolls", price:129, category:"Snacks", emoji:"🥢"}
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("craveKartOrders")) || [];
let discount = 0;

// DISPLAY FOOD MENU

function displayFoods(list) {
    let container = document.getElementById("food-container");
    container.innerHTML = "";

    list.forEach(function(food) {
        container.innerHTML += `
            <div class="food-card">
                <h1>${food.emoji}</h1>
                <h3>${food.name}</h3>
                <p>₹${food.price}</p>
                <button onclick="addToCart(${food.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });

    if (list.length === 0) {
        container.innerHTML = "<p>No food items found!</p>";
    }
}

// SEARCH FOOD

function searchFood() {
    let value = document.getElementById("search").value.toLowerCase();

    let result = foods.filter(function(food) {
        return food.name.toLowerCase().includes(value);
    });

    displayFoods(result);
}

// FILTER CATEGORY

function filterCategory(category) {
    document.getElementById("search").value = "";

    if (category === "All") {
        displayFoods(foods);
    } else {
        let result = foods.filter(function(food) {
            return food.category === category;
        });

        displayFoods(result);
    }
}

// ADD FOOD TO CART

function addToCart(id) {
    let food = foods.find(function(item) {
        return item.id === id;
    });

    let existing = cart.find(function(item) {
        return item.id === id;
    });

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: food.id,
            name: food.name,
            price: food.price,
            quantity: 1
        });
    }

    displayCart();
}

// DISPLAY CART AND BILL

function displayCart() {
    let container = document.getElementById("cart-items");
    container.innerHTML = "";

    let subtotal = 0;

    cart.forEach(function(item) {
        let itemTotal = item.price * item.quantity;
        subtotal = subtotal + itemTotal;

        container.innerHTML += `
            <div class="cart-item">
                <span>${item.name} × ${item.quantity}</span>

                <div>
                    <button onclick="changeQuantity(${item.id}, -1)">−</button>
                    <button onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeItem(${item.id})">Remove</button>
                </div>

                <strong>₹${itemTotal}</strong>
            </div>
        `;
    });

    discount = 0;

    let coupon = document.getElementById("coupon").value.toUpperCase();

    if (coupon === "CRAVE10") {
        discount = Math.round(subtotal * 0.10);
    }

    document.getElementById("subtotal").innerText = subtotal;
    document.getElementById("discount").innerText = discount;
    document.getElementById("total").innerText = subtotal - discount;
}

// CHANGE QUANTITY

function changeQuantity(id, change) {
    let item = cart.find(function(food) {
        return food.id === id;
    });

    if (item) {
        item.quantity = item.quantity + change;

        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            displayCart();
        }
    }
}

// REMOVE FOOD

function removeItem(id) {
    cart = cart.filter(function(item) {
        return item.id !== id;
    });

    displayCart();
}

// APPLY COUPON

function applyCoupon() {
    let code = document.getElementById("coupon").value.toUpperCase();

    if (code === "CRAVE10") {
        document.getElementById("coupon-message").innerText =
            "10% Discount Applied!";
    } else {
        document.getElementById("coupon-message").innerText =
            "Invalid Coupon Code!";
    }

    displayCart();
}

// GO TO CHECKOUT

function goToCheckout() {
    if (cart.length === 0) {
        alert("Please add food to your cart first!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}

// PLACE ORDER

function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let name = document.getElementById("customer-name").value;
    let phone = document.getElementById("customer-phone").value;
    let address = document.getElementById("customer-address").value;
    let payment = document.querySelector('input[name="payment"]:checked');

    if (!payment) {
        alert("Please select a payment method!");
        return;
    }

    let order = {
        id: "CK" + Date.now().toString().slice(-7),
        name: name,
        phone: phone,
        address: address,
        payment: payment.value,
        items: cart.map(function(item) {
            return {...item};
        }),
        total: Number(document.getElementById("total").innerText),
        date: new Date().toLocaleString(),
        status: "Order Confirmed"
    };

    orders.push(order);

    localStorage.setItem("craveKartOrders", JSON.stringify(orders));

    document.getElementById("confirmation-details").innerHTML = `
        <h3>Thank you, ${order.name}!</h3>
        <p>Order ID: ${order.id}</p>
        <p>Payment: ${order.payment}</p>
        <p>Delivery Address: ${order.address}</p>
        <p>Total: ₹${order.total}</p>
        <p>Status: Order Confirmed</p>
        <p>Payment is simulated for this student project.</p>
    `;

    cart = [];

    document.getElementById("checkout-form").reset();
    document.getElementById("coupon").value = "";
    document.getElementById("coupon-message").innerText = "";

    displayCart();
    displayOrders();

    document.getElementById("confirmation").scrollIntoView({
        behavior: "smooth"
    });
}

// DISPLAY ORDER HISTORY

function displayOrders() {
    let history = document.getElementById("order-history");

    if (orders.length === 0) {
        history.innerHTML = "<p>No orders placed yet.</p>";
        return;
    }

    history.innerHTML = "";

    orders.forEach(function(order) {
        history.innerHTML += `
            <div class="food-card">
                <h3>Order #${order.id}</h3>
                <p>${order.date}</p>
                <p>${order.items.map(function(item) {
                    return item.name + " × " + item.quantity;
                }).join(", ")}</p>
                <p>Payment: ${order.payment}</p>
                <h3>Total: ₹${order.total}</h3>
                <p>Status: ${order.status}</p>
            </div>
        `;
    });
}

// INITIAL DISPLAY

displayFoods(foods);
displayCart();
displayOrders();
