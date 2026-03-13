document.addEventListener('DOMContentLoaded', () => {
    let currentGlassId = null;
    let glassAssets = {};
    let colorData = {
        1: { color: null, visible: true },
        2: { color: null, visible: false },
        3: { color: null, visible: false },
        4: { color: null, visible: false }
    };

    // Configuration des zones de remplissage pour chaque verre (coordonnées SVG)
    const glassLayerConfig = {
        'glass1': {
            1: { y: 200, height: 50 },  // Bas/Pied
            2: { y: 155, height: 45 },  // 2ème couche
            3: { y: 110, height: 45 },  // 3ème couche
            4: { y: 40, height: 70 }    // Haut
        }, // martini
        'glass2': {
            1: { y: 270, height: 70 },  // Bas/Pied
            2: { y: 200, height: 70 },  // 2ème couche
            3: { y: 130, height: 70 },  // 3ème couche
            4: { y: 60, height: 70 }    // Haut
        }, // cocktail
        'glass3': {
            1: { y: 220, height: 70 },  // Bas/Pied
            2: { y: 176, height: 44 },  // 2ème couche
            3: { y: 131, height: 45 },  // 3ème couche
            4: { y: 82, height: 50 }    // Haut
        } // ballon
    };

    /**
     * Initialiser le système
     */
    function init() {
        extractGlassAssets();
        extractInitialColors();
        updateGlassVisualization();
        setupGlassCarouselListener();
        setupColorCarouselListeners();
    }

    /**
     * Extraire les assets des verres
     */
    function extractGlassAssets() {
        const glassCarousel = document.getElementById('carouselGlasses');
        if (!glassCarousel) {
            // console.error('❌ Carrousel des verres non trouvé');
            return;
        }

        const items = glassCarousel.querySelectorAll('.carousel-item');
        // console.log(`📦 ${items.length} verres trouvés`);

        items.forEach(item => {
            const img = item.querySelector('img');
            const glassId = item.dataset.glassId;
            const glassMask = item.dataset.glassMask;
            const glassSlug = item.dataset.glassSlug;

            if (glassId) {
                const imgPath = img.src;
                // const glassName = img.alt; // "glass1", "glass2", "glass3"

                glassAssets[glassId] = {
                    outline: imgPath,
                    name: glassSlug,
                    mask: glassMask,
                    layerConfig: glassLayerConfig[glassSlug] || glassLayerConfig['glass1']
                };

                // console.log(`✅ Verre ${glassId} (${glassSlug}):`, glassAssets[glassId]);
            }
        });
    }

    /**
     * Extraire les couleurs initiales sélectionnées
     */
    function extractInitialColors() {
        for (let i = 1; i <= 4; i++) {
            const carousel = document.getElementById(`carouselColor${i}`);
            if (!carousel) {
                // console.warn(`⚠️ Carrousel couleur ${i} non trouvé`);
                continue;
            }

            const activeItem = carousel.querySelector('.carousel-item.active');
            if (activeItem) {
                const colorId = activeItem.dataset.colorId;
                const bgColor = activeItem.dataset.colorHex;

                if (colorId && bgColor) {
                    colorData[i].color = bgColor;
                    // console.log(`🎨 Couleur ${i} initialisée:`, bgColor);
                }
            }
        }
    }

    /**
     * Écouter les changements de verre
     */
    function setupGlassCarouselListener() {
        const glassCarousel = document.getElementById('carouselGlasses');
        if (!glassCarousel) return;

        glassCarousel.addEventListener('slid.bs.carousel', () => {
            const activeItem = glassCarousel.querySelector('.carousel-item.active');
            if (activeItem) {
                const glassId = activeItem.dataset.glassId;

                // Mettre à jour le champ hidden pour la soumission du formulaire
                const hiddenInput = document.querySelector('select[name*="[glass]"]');
                if (hiddenInput) {
                    hiddenInput.value = glassId;
                    // console.log(`📝 Champ formulaire glass mis à jour:`, glassId);
                }
            }

            updateGlassVisualization();
        });
    }

    /**
     * Écouter les changements de couleurs
     */
    function setupColorCarouselListeners() {
        for (let i = 1; i <= 4; i++) {
            const carousel = document.getElementById(`carouselColor${i}`);
            if (!carousel) continue;

            carousel.addEventListener('slid.bs.carousel', () => {
                const activeItem = carousel.querySelector('.carousel-item.active');
                if (activeItem) {
                    const bgColor = activeItem.dataset.colorHex;
                    const colorId = activeItem.dataset.colorId;

                    // Mettre à jour le champ hidden pour la soumission
                    const hiddenInput = document.querySelector(`select[name*="[color${i}]"]`);
                    if (hiddenInput) {
                        hiddenInput.value = colorId || '';
                        // console.log(`📝 Champ formulaire color${i} mis à jour:`, colorId);
                    }

                    if (!bgColor || bgColor === '') {
                        colorData[i].color = null;
                        hideColorSlice(i);
                        // console.log(`🚫 Couche ${i} désactivée`);
                    } else {
                        colorData[i].color = bgColor;
                        showColorSlice(i);
                        updateColorSlice(i);
                        // console.log(`🎨 Couche ${i} changée:`, bgColor);
                    }
                }
            });
        }
    }

    /**
     * Cacher une tranche SVG
     */
    function hideColorSlice(layerNumber) {
        const slice = document.getElementById(`slice${layerNumber}`);
        if (slice) {
            slice.setAttribute('fill', 'transparent');
        }
    }

    /**
     * Afficher une tranche SVG
     */
    function showColorSlice(layerNumber) {
        const slice = document.getElementById(`slice${layerNumber}`);
        if (slice && colorData[layerNumber].color) {
            slice.setAttribute('fill', colorData[layerNumber].color);
        }
    }

    /**
     * Mettre à jour la visualisation du verre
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

        if (!assets) {
            // console.warn(`⚠️ Pas d'assets pour le verre ${glassId}`);
            return;
        }

        // console.log('🔄 Mise à jour du verre:', assets);

        // Mettre à jour le SVG
        updateSVGGlass(assets);
    }

    /**
     * Mettre à jour le SVG avec le nouveau verre
     */
    function updateSVGGlass(assets) {
        const svg = document.getElementById('mainGlass');
        if (!svg) {
            // console.error('❌ SVG mainGlass non trouvé');
            return;
        }


        const layerConfig = assets.layerConfig;

        // Mettre à jour le masque
        const maskImage = svg.querySelector('mask image');
        if (maskImage) {
            maskImage.setAttribute('href', assets.mask);
            // console.log(`🎭 Masque mis à jour: ${assets.mask}`);
        }

        const outlineImage = svg.querySelector('svg > image:not(mask image)');
        if (!outlineImage) {
            // Fallback : chercher toutes les images et prendre celle qui n'est pas dans mask
            const allImages = svg.querySelectorAll('image');
            for (let img of allImages) {
                // Vérifier si l'image n'est pas à l'intérieur d'un <mask>
                if (!img.closest('mask')) {
                    img.setAttribute('href', assets.outline);
                    // console.log(`🖼️ Contour mis à jour (fallback): ${assets.outline}`);
                    break;
                }
            }
        } else {
            outlineImage.setAttribute('href', assets.outline);
            // console.log(`🖼️ Contour mis à jour: ${assets.outline}`);
        }

        // Mettre à jour les positions et tailles des rectangles
        for (let i = 1; i <= 4; i++) {
            const slice = document.getElementById(`slice${i}`);
            if (!slice || !layerConfig[i]) continue;

            const config = layerConfig[i];

            // Positionner le rectangle
            slice.setAttribute('y', config.y);
            slice.setAttribute('height', config.height);

            // Appliquer la couleur si elle existe
            if (colorData[i].color) {
                slice.setAttribute('fill', colorData[i].color);
            } else {
                slice.setAttribute('fill', 'transparent');
            }

            // console.log(`✅ Slice ${i} SVG - y: ${config.y}, height: ${config.height}, color: ${colorData[i].color}`);
        }
    }

    /**
     * Mettre à jour une seule tranche de couleur
     */
    function updateColorSlice(layerNumber) {
        const slice = document.getElementById(`slice${layerNumber}`);
        if (!slice) return;

        const color = colorData[layerNumber].color;
        if (color) {
            slice.setAttribute('fill', color);
            // console.log(`✅ Slice ${layerNumber} couleur mise à jour:`, color);
        }
    }

    /**
     * Afficher/masquer une couche (appelé depuis color-layers.js si nécessaire)
     */
    window.toggleColorLayer = function(layerNumber, visible) {
        colorData[layerNumber].visible = visible;

        if (visible && colorData[layerNumber].color) {
            showColorSlice(layerNumber);
        } else {
            hideColorSlice(layerNumber);
        }

        // console.log(`👁️ Couche ${layerNumber} ${visible ? 'visible' : 'cachée'}`);
    };

    // Initialiser au chargement
    init();
});
