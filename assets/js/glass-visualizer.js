document.addEventListener('DOMContentLoaded', () => {
    let currentGlassId = null;
    let glassAssets = {}; // Stockera {glassId: {mask: url, outline: url}}

    /**
     * Initialiser le système de visualisation
     */
    function init() {
        // Récupérer les informations des verres depuis le carousel
        extractGlassAssets();

        // Écouter les changements de verre
        const glassCarousel = document.getElementById('carouselGlasses');
        if (glassCarousel) {
            // Initialiser avec le verre actif
            currentGlassId = null; // Reset pour forcer la mise à jour
            updateGlassVisualization();

            // Écouter les changements
            glassCarousel.addEventListener('slid.bs.carousel', () => {
                updateGlassVisualization();
            });
        }
    }

    /**
     * Extraire les assets des verres (masques et contours)
     */
    function extractGlassAssets() {
        const glassCarousel = document.getElementById('carouselGlasses');
        if (!glassCarousel) return;

        const items = glassCarousel.querySelectorAll('.carousel-item');
        items.forEach(item => {
            const img = item.querySelector('img');
            const glassId = item.dataset.glassId;

            if (img && glassId) {
                const imgPath = img.src;
                const glassName = img.alt; // "martini", "cocktail", "ballon"
                const directory = imgPath.substring(0, imgPath.lastIndexOf('/'));

                glassAssets[glassId] = {
                    outline: imgPath,
                    mask: `${directory}/${glassName}-mask.png`
                };

                console.log(`✅ Verre ${glassId} (${glassName}):`, glassAssets[glassId]);
            }
        });
    }

    /**
     * Mettre à jour la visualisation quand on change de verre
     */
    function updateGlassVisualization() {
        const glassCarousel = document.getElementById('carouselGlasses');
        if (!glassCarousel) return;

        const activeItem = glassCarousel.querySelector('.carousel-item.active');
        if (!activeItem) return;

        const glassId = activeItem.dataset.glassId;
        if (!glassId || glassId === currentGlassId) return;

        currentGlassId = glassId;
        const assets = glassAssets[glassId];

        if (!assets) return;

        // Mettre à jour TOUTES les tranches de verre
        updateAllSlices(assets);
    }

    /**
     * Mettre à jour toutes les tranches avec le nouveau verre
     */
    function updateAllSlices(assets) {
        console.log('🔄 Application des assets:', assets);

        // Mettre à jour les 4 carousels de couleurs
        ['carouselColor1', 'carouselColor2', 'carouselColor3', 'carouselColor4'].forEach(carouselId => {
            const carousel = document.getElementById(carouselId);
            if (!carousel) return;

            // Mettre à jour toutes les tranches de ce carousel
            const colorFills = carousel.querySelectorAll('.color-fill');
            const outlines = carousel.querySelectorAll('.glass-outline-slice');

            colorFills.forEach(fill => {
                // fill.style.setProperty('--glass-mask', `url('${assets.mask}')`);
                // fill.style.webkitMaskImage = `url('${assets.mask}')`;
                // fill.style.maskImage = `url('${assets.mask}')`;
                fill.style.webkitMaskImage = `url('${assets.mask}')`;
                fill.style.maskImage = `url('${assets.mask}')`;
                fill.style.webkitMaskSize = 'contain';
                fill.style.maskSize = 'contain';
                fill.style.webkitMaskRepeat = 'no-repeat';
                fill.style.maskRepeat = 'no-repeat';
                fill.style.webkitMaskPosition = 'center';
                fill.style.maskPosition = 'center';

                console.log('✅ Masque appliqué:', assets.mask);
            });

            outlines.forEach(outline => {
                outline.src = assets.outline;
            });
        });
    }

    /**
     * Mettre à jour le compteur de couches (optionnel)
     */
    function updateLayerCount() {
        const visibleCarousels = document.querySelectorAll('.color-carousel-container:not(.d-none)');
        const count = visibleCarousels.length;
        const layerCountEl = document.getElementById('layerCount');
        if (layerCountEl) {
            layerCountEl.textContent = count;
        }
    }

    // Observer les changements de visibilité des carousels pour mettre à jour le compteur
    const observer = new MutationObserver(() => {
        updateLayerCount();
    });

    document.querySelectorAll('.color-carousel-container').forEach(container => {
        observer.observe(container, {
            attributes: true,
            attributeFilter: ['class']
        });
    });

    // Initialiser
    init();
    updateLayerCount();
});
