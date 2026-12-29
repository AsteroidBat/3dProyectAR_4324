/**
 * PANIS 3D MENU - Lógica de la aplicación con Realidad Aumentada
 * Catálogo de postres con fotografías reales, modelos 3D y AR.
 */

const desserts = [
    {
        id: 'pie-de-limon',
        name: 'Tarta de limón',
        description: 'Clásica tarta de limón con base crujiente y crema de limón.',
        price: 'S/ 36.50',
        image: '../references/tarta_de_limon.jpeg',
        model: '../models/pie-de-limon.glb'
    },
    {
        id: 'tiramisu',
        name: 'Tiramisú',
        description: 'Tradicional tiramisu con café, crema de mascarpone y cacao.',
        price: 'S/ 39.50',
        image: '../references/tiramisu.jpeg',
        model: '../models/tiramisu.glb'
    },
    {
        id: 'torta-de-nueces',
        name: 'Torta de nueces',
        description: 'Torta artesanal elaborada con nueces seleccionadas.',
        price: 'S/ 36.50',
        image: '../references/torta_de_nueces.jpeg',
        model: '../models/torta-de-nueces.glb'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('menu-grid');
    const modal = document.getElementById('viewer-modal');
    const closeBtn = document.getElementById('modal-close');
    const modelViewer = document.getElementById('model-viewer-3d');

    const prodName = document.getElementById('product-name');
    const prodDesc = document.getElementById('product-desc');
    const prodPrice = document.getElementById('product-price');

    // Función para detectar dispositivo
    function getDeviceType() {
        const userAgent = navigator.userAgent.toLowerCase();
        if (/android/.test(userAgent)) return 'android';
        if (/iphone|ipad|ipod/.test(userAgent)) return 'ios';
        return 'desktop';
    }

    // Función para configurar el model-viewer según el dispositivo
    function configureModelViewer(modelPath) {
        const device = getDeviceType();
        const viewer = document.getElementById('model-viewer-3d');

        // Configuración común para todos los dispositivos
        viewer.setAttribute('src', modelPath);
        viewer.setAttribute('alt', 'Modelo 3D del postre');
        viewer.setAttribute('camera-controls', '');
        viewer.setAttribute('auto-rotate', '');
        viewer.setAttribute('shadow-intensity', '1');
        viewer.setAttribute('touch-action', 'pan-y');
        viewer.setAttribute('loading', 'eager');

        // Configuración específica para AR
        if (device === 'android') {
            viewer.setAttribute('ar', '');
            viewer.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
        } else if (device === 'ios') {
            viewer.setAttribute('ar', '');
            // iOS no necesita ios-src, el modelo-viewer genera automáticamente USDZ
        } else {
            // Desktop: solo mostrar el botón de AR si el navegador lo soporta
            if ('xr' in navigator) {
                viewer.setAttribute('ar', '');
            }
        }
    }

    // Inicializar el menú
    function initMenu() {
        desserts.forEach(item => {
            const card = document.createElement('div');
            card.className = 'menu-card';
            card.innerHTML = `
                <div class="card-preview">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    <span class="badge-3d">3D & AR</span>
                </div>
                <div class="card-body">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="card-footer">
                        <span class="price">${item.price}</span>
                        <button class="btn-view" data-id="${item.id}">Ver en 3D</button>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openViewer(item));
            grid.appendChild(card);
        });
    }

    // Abrir el visor 3D/AR
    function openViewer(item) {
        prodName.textContent = item.name;
        prodDesc.textContent = item.description;
        prodPrice.textContent = item.price;

        // Configurar el model-viewer para el dispositivo actual
        configureModelViewer(item.model);

        // Actualizar el botón AR según el dispositivo
        const device = getDeviceType();
        const arButton = document.querySelector('#model-viewer-3d .ar-button');
        if (arButton) {
            if (device === 'android') {
                arButton.innerHTML = '<span class="ar-icon">📱</span> Ver en mi mesa (AR)';
            } else if (device === 'ios') {
                arButton.innerHTML = '<span class="ar-icon">📱</span> Ver en mi mesa (AR)';
            } else {
                arButton.innerHTML = '<span class="ar-icon">🖱️</span> Ver en 3D';
                arButton.style.display = 'none'; // Ocultar botón AR en desktop
            }
        }

        // Mostrar instrucciones AR si es móvil
        const deviceInfo = document.getElementById('device-info');
        if (device !== 'desktop') {
            deviceInfo.style.display = 'block';
        } else {
            deviceInfo.style.display = 'none';
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Cerrar visor
    function closeViewer() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        modelViewer.src = '';
    }

    closeBtn.addEventListener('click', closeViewer);

    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeViewer();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeViewer();
        }
    });

    // Botón de instrucciones AR
    const instructionsBtn = document.getElementById('ar-instructions-btn');
    if (instructionsBtn) {
        instructionsBtn.addEventListener('click', () => {
            window.open('ar-instructions.html', '_blank');
        });
    }

    initMenu();
});
