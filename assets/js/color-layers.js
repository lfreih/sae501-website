document.addEventListener('DOMContentLoaded', function() {
    const addButton = document.querySelector('#add-layer-btn');
    const removeButton = document.querySelector('#remove-layer-btn');
    const colorContainers = [
        document.querySelector('#carouselColor2'),
        document.querySelector('#carouselColor3'),
        document.querySelector('#carouselColor4')
    ];

    // Inputs cachés correspondants
    const colorInputs = [
        document.getElementById('recipe_color2'),
        document.getElementById('recipe_color3'),
        document.getElementById('recipe_color4')
    ];

    let currentLayerIndex = 0;
    const maxLayers = 3;

    // Fonction pour afficher la couche suivante
    function showNextLayer(e) {
        e.preventDefault();

        if (currentLayerIndex < maxLayers) {
            colorContainers[currentLayerIndex].classList.remove('d-none');
            currentLayerIndex++;

            // Masquer le bouton + si toutes les couches sont visibles
            if (currentLayerIndex >= maxLayers) {
                document.querySelector('#add-layer-container').classList.add('d-none');
            }

            // Afficher le bouton - dès qu'il y a au moins une couche supplémentaire
            document.querySelector('#remove-layer-container').classList.remove('d-none');
        }
    }

    // Fonction pour retirer la dernière couche visible
    function removeLastLayer(e) {
        e.preventDefault();

        if (currentLayerIndex > 0) {
            currentLayerIndex--;
            colorContainers[currentLayerIndex].classList.add('d-none');

            // Vider la valeur de l'input caché
            if (colorInputs[currentLayerIndex]) {
                colorInputs[currentLayerIndex].value = '';
            }

            // Remettre le carousel à sa première slide
            const container = colorContainers[currentLayerIndex];
            const carousel = container.querySelector('.carousel');
            if (carousel) {
                const bsCarousel = bootstrap.Carousel.getInstance(carousel);
                if (bsCarousel) {
                    bsCarousel.to(0);
                }
            }

            // Réafficher le bouton + si on n'est plus au maximum
            if (currentLayerIndex < maxLayers) {
                document.querySelector('#add-layer-container').classList.remove('d-none');
            }

            // Masquer le bouton - s'il n'y a plus de couches supplémentaires
            if (currentLayerIndex === 0) {
                document.querySelector('#remove-layer-container').classList.add('d-none');
            }
        }
    }

    if (addButton) {
        addButton.addEventListener('click', showNextLayer);
    }

    if (removeButton) {
        removeButton.addEventListener('click', removeLastLayer);
    }
})
