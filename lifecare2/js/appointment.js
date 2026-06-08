// Set minimum date - today
let dateInput = document.getElementById('apptDate');
if (dateInput) {
    let today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// Book Appointment
function bookAppointment() {
    let fname = document.getElementById('fname').value.trim();
    let phone = document.getElementById('phone').value.trim();
    let email = document.getElementById('email').value.trim();
    let dept  = document.getElementById('dept').value;
    let date  = document.getElementById('apptDate').value;

    // Validation
    if (!fname || !phone || !email || !dept || !date) {
        showApptMsg('error', '⚠️ Please fill in all required fields.');
        return;
    }

    if (!isValidEmail(email)) {
        showApptMsg('error', '⚠️ Please enter a valid email address.');
        return;
    }

    // Backend API call yaha aavse
    // fetch('/api/appointments', { method: 'POST', body: JSON.stringify({...}) })

    showApptMsg('success', '✅ Appointment booked! We will contact you within 2 hours.');
}

// Email validate
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Message show karo
function showApptMsg(type, message) {
    let msg = document.getElementById('apptMsg');
    msg.className = type === 'error' ? 'auth-error' : 'auth-success';
    msg.textContent = message;
    msg.style.marginTop = '1rem';
}