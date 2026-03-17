// Stocker avant rechargement
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form[name="recipe"]');
    if (form) {
        form.addEventListener('submit', function() {
            sessionStorage.setItem('formJustSubmitted', 'true');
        });
    }

    // Afficher après rechargement
    if (sessionStorage.getItem('formJustSubmitted') === 'true') {
        sessionStorage.removeItem('formJustSubmitted');

        // Attendre un peu que tout soit chargé
        setTimeout(() => {
            displaySymfonyFlashesAsAchievements();
        }, 200);
    }
});



/**
 * Afficher un achievement banner
 * @param {string} message - Le message principal
 * @param {string} type - Type: 'success', 'error', 'info'
 * @param {string} icon - Emoji ou icône
 * @param {number} duration - Durée en ms (défaut: 4000)
 */
function showAchievement(message, type = 'success', icon = '🍹', duration = 4500) {
    // Retirer un éventuel banner existant
    const existing = document.querySelector('.achievement-banner');
    if (existing) {
        existing.remove();
    }

    // Labels selon le type
    const labels = {
        success: 'SUCCESS',
        error: 'ERROR',
        info: 'INFO',
        warning: 'WARNING'
    };

    // Créer le banner
    const banner = document.createElement('div');
    banner.className = `achievement-banner ${type}`;

    banner.innerHTML = `
        <div class="achievement-icon">${icon}</div>
        <div class="achievement-content">
            <div class="achievement-label">${labels[type] || 'INFO'}</div>
            <div class="achievement-title">${message}</div>
        </div>
    `;

    document.body.appendChild(banner);

    // Animer l'entrée après un micro-délai
    setTimeout(() => banner.classList.add('show'), 50);

    // Retirer après la durée
    setTimeout(() => {
        banner.classList.remove('show');
        setTimeout(() => banner.remove(), 500);
    }, duration);
}

// Exposer globalement
window.showAchievement = showAchievement;

/**
 * Afficher les messages flash Symfony comme des achievements
 */
function displaySymfonyFlashesAsAchievements() {
    const flashContainer = document.querySelector('[data-flash-messages]');
    if (!flashContainer) return;

    const messages = JSON.parse(flashContainer.dataset.flashMessages || '{}');

    // Icônes par type
    const icons = {
        success: '✓',
        error: '✗',
        warning: '⚠',
        info: 'ℹ'
    };

    Object.keys(messages).forEach(type => {
        messages[type].forEach(message => {
            showAchievement(message, type, icons[type]);
        });
    });
}

// Afficher au chargement
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', displaySymfonyFlashesAsAchievements);
} else {
    displaySymfonyFlashesAsAchievements();
}

// Support Turbo
document.addEventListener('turbo:load', displaySymfonyFlashesAsAchievements);
