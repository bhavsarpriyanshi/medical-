// Cart data - localStorage thi save/load
let cart = JSON.parse(localStorage.getItem('lcm-cart')) || [];

// Cart ma add karo (medicines page thi)
function addToCart(name, price) {
    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    // Save karo
    saveCart();
    updateCartCount();
    showToast(name + ' added to cart!');
}

// Cart save karo
function saveCart() {
    localStorage.setItem('lcm-cart', JSON.stringify(cart));
}

// Navbar count update
function updateCartCount() {
    let total = cart.reduce((sum, item) => sum + item.quantity, 0);
    let cartBtn = document.querySelector('.nav-cart');
    if (cartBtn) {
        cartBtn.textContent = '🛒 Cart (' + total + ')';
    }
}

// Cart page render karo
function renderCart() {
    let cartItems = document.getElementById('cartItems');
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <span>🛒</span>
                <h3>Your cart is empty!</h3>
                <p>Add medicines from our medicines page.</p>
                <a href="medicines.html" class="btn-primary">Browse Medicines</a>
            </div>
        `;
        updateSummary(0);
        return;
    }

    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>₹${item.price} each</p>
            </div>
            <div class="cart-item-right">
                <div class="qty-btn">
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>
                <span class="price">₹${item.price * item.quantity}</span>
                <button class="remove-btn" onclick="removeItem(${index})">🗑️</button>
            </div>
        </div>
    `).join('');

    let subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateSummary(subtotal);
}

// Quantity change
function changeQty(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart();
    updateCartCount();
    renderCart();
}

// Item remove
function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    renderCart();
}

// Summary update
function updateSummary(subtotal) {
    let subtotalEl = document.getElementById('subtotal');
    let totalEl = document.getElementById('total');
    if (subtotalEl) subtotalEl.textContent = '₹' + subtotal;
    if (totalEl) totalEl.textContent = '₹' + (subtotal + 40);
}

// Order place
function placeOrder() {
    if (cart.length === 0) {
        alert('cart is empty !!');
        return;
    }
    alert('Order placed successfully!!! 🎉');
    cart = [];
    saveCart();
    updateCartCount();
    renderCart();
}

// Toast message
function showToast(message) {
    let toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}

// Page load thay tyare
updateCartCount();
renderCart();
