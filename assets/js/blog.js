document.addEventListener('DOMContentLoaded', function() {
    const duckCards = document.querySelectorAll('.duck-card');

    duckCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });
});
