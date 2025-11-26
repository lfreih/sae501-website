document.addEventListener('DOMContentLoaded', () => {
    let currentGlassId = null;
    let glassAssets = {};
    let colorData = {
        1: { color: null, visible: true },
        2: { color: null, visible: false },
        3: { color: null, visible: false },
        4: { color: null, visible: false }
    };

    // Configuration des zones de remplissage pour chaque verre (en % de hauteur)
    const glassLayerConfig = {
        'martini': {
            // Le martini a un grand pied
            1: { bottom: 0, top: 30 },   // Pied
            2: { bottom: 30, top: 60 },  // Bas du verre
            3: { bottom: 60, top: 80 },  // Milieu
            4: { bottom: 80, top: 100 }  // Haut
        },
        'cocktail': {
            // Le cocktail a un pied plus court
            1: { bottom: 0, top: 20 },   // Pied
            2: { bottom: 20, top: 50 },  // Bas
            3: { bottom: 50, top: 75 },  // Milieu
            4: { bottom: 75, top: 100 }  // Haut
        },
        'ballon': {
            // Le ballon a un petit pied
            1: { bottom: 0, top: 15 },   // Pied
            2: { bottom: 15, top: 45 },  // Bas
            3: { bottom: 45, top: 75 },  // Milieu
            4: { bottom: 75, top: 100 }  // Haut
        }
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
        if (!glassCarousel) return;

        const items = glassCarousel.querySelectorAll('.carousel-item');
        items.forEach(item => {
            const img = item.querySelector('img');
            const glassId = item.dataset.glassId;
            const glassMask = item.dataset.glassMask; // Récupérer le masque depuis data-attribute

            if (img && glassId) {
                const imgPath = img.src;
                const glassName = img.alt; // "martini", "cocktail", "ballon"

                glassAssets[glassId] = {
                    outline: imgPath,
                    name: glassName,
                    mask: glassMask,
                    layerConfig: glassLayerConfig[glassName] || glassLayerConfig['cocktail']
                };

                console.log(`✅ Verre ${glassId} (${glassName}):`, glassAssets[glassId]);
            }
        });
    }

    /**
     * Extraire les couleurs initiales sélectionnées
     */
    function extractInitialColors() {
        for (let i = 1; i <= 4; i++) {
            const carousel = document.getElementById(`carouselColor${i}`);
            if (!carousel) continue;

            const activeItem = carousel.querySelector('.carousel-item.active');
            if (activeItem) {
                const colorId = activeItem.dataset.colorId;
                const bgColor = activeItem.dataset.colorHex;

                if (colorId && bgColor) {
                    colorData[i].color = bgColor;
                    console.log(`🎨 Couleur ${i} initialisée:`, bgColor);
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

                    // if (bgColor) {
                    //     colorData[i].color = bgColor;
                    //     updateColorSlice(i);
                    //     console.log(`🎨 Couleur ${i} changée:`, bgColor);
                    // }

                    if (!bgColor || bgColor === '') {
                        colorData[i].color = null;
                        hideColorSlice(i);
                        console.log(`🚫 Couche ${i} désactivée`);
                    } else {
                        colorData[i].color = bgColor;
                        showColorSlice(i);
                        updateColorSlice(i);
                        console.log(`🎨 Couche ${i} changée:`, bgColor);
                    }
                }
            });
        }
    }

    // Nouvelle fonction pour cacher une tranche
    function hideColorSlice(layerNumber) {
        const slice = document.getElementById(`colorSlice${layerNumber}`);
        if (slice) {
            slice.style.display = 'none';
        }
    }

    // Nouvelle fonction pour afficher une tranche
    function showColorSlice(layerNumber) {
        const slice = document.getElementById(`colorSlice${layerNumber}`);
        if (slice) {
            slice.style.display = 'block';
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
            console.warn(`⚠️ Pas d'assets pour le verre ${glassId}`);
            return;
        }

        console.log('🔄 Mise à jour du verre:', assets);

        // Mettre à jour le contour du verre
        const glassOutline = document.getElementById('mainGlassOutline');
        if (glassOutline) {
            glassOutline.src = assets.outline;
        }

        // Mettre à jour toutes les tranches avec la nouvelle configuration
        updateAllColorSlices(assets);
    }

    /**
     * Mettre à jour toutes les tranches de couleur
     */
    function updateAllColorSlices(assets) {
        const maskPath = assets.mask;
        const layerConfig = assets.layerConfig;

        console.log('🎭 Masque chargé:', maskPath);

        for (let i = 1; i <= 4; i++) {
            const slice = document.getElementById(`colorSlice${i}`);
            if (!slice) continue;

            const config = layerConfig[i];
            if (!config) continue;

            // Appliquer le masque inversé (on utilise le contour du verre)
            // mask-mode: luminance inverse le masque
            slice.style.webkitMaskImage = `url('${maskPath}')`;
            slice.style.maskImage = `url('${maskPath}')`;
            slice.style.webkitMaskSize = 'contain';
            slice.style.maskSize = 'contain';
            slice.style.webkitMaskRepeat = 'no-repeat';
            slice.style.maskRepeat = 'no-repeat';
            slice.style.webkitMaskPosition = 'center';
            slice.style.maskPosition = 'center';

            // IMPORTANT : Inverser le masque pour afficher l'intérieur
            // slice.style.webkitMaskComposite = 'source-in';
            // slice.style.maskComposite = 'intersect';

            // Positionner la tranche selon la config du verre
            slice.style.position = 'absolute';
            slice.style.width = '100%';
            slice.style.left = '0';
            slice.style.bottom = `${config.bottom}%`;
            slice.style.height = `${config.top - config.bottom}%`;

            // Appliquer la couleur si elle existe
            if (colorData[i].color) {
                slice.style.backgroundColor = colorData[i].color;
                slice.style.display = 'block';
            } else {
                slice.style.display = 'none';
            }

            console.log(`✅ Tranche ${i} configurée - bottom: ${config.bottom}%, height: ${config.top - config.bottom}%, couleur: ${colorData[i].color}`);
        }
    }

    /**
     * Mettre à jour une seule tranche de couleur
     */
    function updateColorSlice(layerNumber) {
        const slice = document.getElementById(`colorSlice${layerNumber}`);
        if (!slice) return;

        const color = colorData[layerNumber].color;
        if (color) {
            slice.style.backgroundColor = color;
            console.log(`✅ Tranche ${layerNumber} couleur mise à jour:`, color);
        }
    }

    /**
     * Afficher/masquer une couche (appelé depuis color-layers.js)
     */
    window.toggleColorLayer = function(layerNumber, visible) {
        const slice = document.getElementById(`colorSlice${layerNumber}`);
        if (!slice) return;

        colorData[layerNumber].visible = visible;
        slice.style.display = visible ? 'block' : 'none';

        console.log(`👁️ Couche ${layerNumber} ${visible ? 'visible' : 'cachée'}`);
    };

    // Initialiser au chargement
    init();
});
