// ================= Search Filter =================
const searchInput = document.getElementById('searchInput');
if(searchInput) {
    searchInput.addEventListener('keyup', function() {
        const filter = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            const text = card.querySelector('h3').innerText.toLowerCase();
            card.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

// ================= Toggle Favorite Heart =================
function toggleFavorite(el) {
    el.classList.toggle('filled');
    el.innerText = el.classList.contains('filled') ? '♥' : '♡';
}