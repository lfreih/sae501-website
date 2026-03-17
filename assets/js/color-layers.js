document.addEventListener('DOMContentLoaded', function() {
    const addButton = document.getElementById('addLayerBtn');
    const removeButton = document.getElementById('removeLayerBtn');

    let activeLayers = 1; // On commence avec 1 couche (color1)
    const maxLayers = 4;

    window.getActiveLayers = function() {
        return activeLayers;
    };

    /**
     * Afficher/masquer les flèches d'une couche
     */
    function toggleLayerArrows(layerNumber, show) {
        const arrows = document.querySelectorAll(`.layer-arrow[data-layer="${layerNumber}"]`);
        arrows.forEach(arrow => {
            arrow.style.display = show ? 'flex' : 'none';
        });
    }

    /**
     * Activer la première couleur d'un carrousel
     */
    function activateFirstColor(layerNumber) {
        const carousel = document.getElementById(`carouselColor${layerNumber}`);
        if (!carousel) return;

        // La première couleur est déjà active, on met juste à jour le formulaire et le SVG
        const activeItem = carousel.querySelector('.carousel-item.active');
        if (!activeItem) return;

        const colorId = activeItem.dataset.colorId;
        const bgColor = activeItem.dataset.colorHex;

        // Mettre à jour le champ formulaire
        const hiddenInput = document.querySelector(`select[name*="[color${layerNumber}]"]`);
        if (hiddenInput) {
            hiddenInput.value = colorId;
        }

        // Mettre à jour le SVG
        const slice = document.getElementById(`slice${layerNumber}`);
        if (slice) {
            slice.setAttribute('fill', bgColor);
        }

        // console.log(`✅ Couche ${layerNumber} activée avec couleur:`, bgColor);
    }

    /**
     * Réinitialiser une couche à transparent/null
     */
    function hideLayer(layerNumber) {
        // Rendre le SVG transparent visuellement (mais garder la couleur sélectionnée)
        const slice = document.getElementById(`slice${layerNumber}`);
        if (slice) {
            slice.setAttribute('fill', 'transparent');
        }

        // console.log(`👁️ Couche ${layerNumber} masquée (mais couleur conservée)`);
    }

    /**
     * Mettre à jour l'état des boutons +/-
     */
    function updateButtons() {
        // Bouton + : visible si on n'a pas atteint le max
        addButton.style.display = activeLayers < maxLayers ? 'inline-flex' : 'none';

        // Bouton - : visible si on a plus d'une couche
        removeButton.style.display = activeLayers > 1 ? 'inline-flex' : 'none';

        // console.log(`🎨 Couches actives: ${activeLayers}/${maxLayers}`);
    }

    /**
     * Ajouter une couche
     */
    function addLayer(e) {
        e.preventDefault();

        if (activeLayers >= maxLayers) return;

        activeLayers++;

        // Afficher les flèches de la nouvelle couche
        toggleLayerArrows(activeLayers, true);

        // Activer automatiquement la première couleur
        activateFirstColor(activeLayers);

        // Mettre à jour les boutons
        updateButtons();
    }

    /**
     * Retirer une couche
     */
    function removeLayer(e) {
        e.preventDefault();

        if (activeLayers <= 1) return;

        // Masquer visuellement la couche (mais garder la couleur)
        hideLayer(activeLayers);

        // Masquer les flèches
        toggleLayerArrows(activeLayers, false);

        activeLayers--;

        updateButtons();
    }

    function clearInactiveLayersOnSubmit() {
        const form = document.querySelector('form[name="recipe"]');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            // Vider les valeurs des couches inactives
            for (let i = activeLayers + 1; i <= maxLayers; i++) {
                const hiddenInput = document.querySelector(`select[name*="[color${i}]"]`);
                if (hiddenInput) {
                    hiddenInput.value = ''; // Vider la valeur
                    // console.log(`🗑️ Couche ${i} vidée avant soumission`);
                }
            }
        });
    }

    /**
     * Initialisation
     */
    function init() {
        // Masquer toutes les couches sauf la 1
        for (let i = 2; i <= maxLayers; i++) {
            toggleLayerArrows(i, false);
        }

        // État initial des boutons
        updateButtons();

        // Événements
        if (addButton) {
            addButton.addEventListener('click', addLayer);
        }

        if (removeButton) {
            removeButton.addEventListener('click', removeLayer);
        }

        clearInactiveLayersOnSubmit();

        // console.log('✅ Gestionnaire de couches initialisé');
    }

    // Démarrer
    init();
});
