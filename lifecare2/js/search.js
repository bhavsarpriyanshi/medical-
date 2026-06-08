// Search Medicine
function searchMedicine() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let cards = document.querySelectorAll('.medicine-card');

    cards.forEach(card => {
        let name = card.querySelector('h3').textContent.toLowerCase();
        if (name.includes(input)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Category Filter
function filterCategory(category, clickedBtn) {
    // Active button change karo
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    clickedBtn.classList.add('active');

    // Cards filter karo
    let cards = document.querySelectorAll('.medicine-card');
    cards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
        } else if (card.dataset.category === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}