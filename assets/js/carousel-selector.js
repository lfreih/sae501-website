document.addEventListener('DOMContentLoaded', () => {
    /**
     * Initialise un carousel avec synchronisation du formulaire
     * @param {string} carouselId - ID du carousel
     * @param {string} inputId - ID de l'input du formulaire
     * @param {string} dataAttribute - Nom de l'attribut data (ex: 'glass-id')
     */
    function initCarouselSelector(carouselId, inputId, dataAttribute) {
        const carousel = document.querySelector(`#${carouselId}`);
        const input = document.getElementById(inputId);

        if (!carousel || !input) {
            console.warn(`Carousel ${carouselId} ou input ${inputId} introuvable`);
            return;
        }

        // Initialiser Bootstrap Carousel
        new bootstrap.Carousel(carousel);

        // Fonction de mise à jour
        const updateSelection = (value) => {
            if (value) {
                input.value = value;
                input.dispatchEvent(new Event('change', { bubbles: true }));
            }
        };

        // Initialiser avec l'item actif
        if (!carousel.classList.contains('d-none')) {
            const firstItem = carousel.querySelector('.carousel-item.active');
            if (firstItem) {
                const value = firstItem.dataset[toCamelCase(dataAttribute)];
                updateSelection(value);
            }
        } else {
            // Si masqué, vider l'input
            input.value = '';
        }

        // Écouter les changements de slide
        carousel.addEventListener('slid.bs.carousel', (event) => {
            if (!carousel.classList.contains('d-none')) {
                const activeItem = event.relatedTarget;
                if (activeItem) {
                    const value = activeItem.dataset[toCamelCase(dataAttribute)];
                    updateSelection(value);
                }
            }
        });
    }

    /**
     * Convertit 'glass-id' en 'glassId' pour dataset
     */
    function toCamelCase(str) {
        return str.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
    }

    // Initialiser tous les carousels
    initCarouselSelector('carouselToppings', 'recipe_topping', 'topping-id');
    initCarouselSelector('carouselGlasses', 'recipe_glass', 'glass-id');

    // Carousels de couleurs
    initCarouselSelector('carouselColor1', 'recipe_color1', 'color-id');
    initCarouselSelector('carouselColor2', 'recipe_color2', 'color-id');
    initCarouselSelector('carouselColor3', 'recipe_color3', 'color-id');
    initCarouselSelector('carouselColor4', 'recipe_color4', 'color-id');
});
