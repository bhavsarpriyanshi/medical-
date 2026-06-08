// Login
function login() {
    let email = document.getElementById('loginEmail').value.trim();
    let password = document.getElementById('loginPassword').value.trim();

    // Khali chhe?
    if (!email || !password) {
        showError('loginCard', 'Please fill in all fields.');
        return;
    }

    // Email valid chhe?
    if (!isValidEmail(email)) {
        showError('loginCard', 'Please enter a valid email address.');
        return;
    }

    // Password 6 characters thi nanu chhe?
    if (password.length < 6) {
        showError('loginCard', 'Password must be at least 6 characters.');
        return;
    }

    // Backend API call yaha aavse (taro friend banaavshe)
    // fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) })

    showSuccess('loginCard', 'Login successful! Redirecting...');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Register
function register() {
    let name = document.getElementById('regName').value.trim();
    let email = document.getElementById('regEmail').value.trim();
    let phone = document.getElementById('regPhone').value.trim();
    let password = document.getElementById('regPassword').value.trim();

    if (!name || !email || !phone || !password) {
        showError('registerCard', 'Please fill in all fields.');
        return;
    }

    if (!isValidEmail(email)) {
        showError('registerCard', 'Please enter a valid email address.');
        return;
    }

    if (password.length < 6) {
        showError('registerCard', 'Password must be at least 6 characters.');
        return;
    }

    // Backend API call yaha aavse
    // fetch('/api/register', { method: 'POST', body: JSON.stringify({ name, email, phone, password }) })

    showSuccess('registerCard', 'Account created! Please login.');
    setTimeout(() => showLogin(), 1500);
}

// Email validate karo
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Show / Hide forms
function showRegister() {
    document.getElementById('loginCard').style.display = 'none';
    document.getElementById('registerCard').style.display = 'block';
}

function showLogin() {
    document.getElementById('registerCard').style.display = 'none';
    document.getElementById('loginCard').style.display = 'block';
}

// Error message
function showError(cardId, message) {
    removeMessages(cardId);
    let div = document.createElement('div');
    div.className = 'auth-error';
    div.textContent = '⚠️ ' + message;
    document.getElementById(cardId).appendChild(div);
}

// Success message
function showSuccess(cardId, message) {
    removeMessages(cardId);
    let div = document.createElement('div');
    div.className = 'auth-success';
    div.textContent = '✅ ' + message;
    document.getElementById(cardId).appendChild(div);
}

// Messages hatavo
function removeMessages(cardId) {
    let card = document.getElementById(cardId);
    let old = card.querySelectorAll('.auth-error, .auth-success');
    old.forEach(el => el.remove());
}