document.addEventListener('DOMContentLoaded', function() {
    const duckCards = document.querySelectorAll('.duck-card');

    duckCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });
});

function toggleCard(header) {
    const content = header.nextElementSibling;
    const arrow = header.querySelector('.toggle-arrow');

    content.classList.toggle('open');
    arrow.classList.toggle('open');
}
