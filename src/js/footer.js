// ==========================================
// Footer.js - Funcionalidad del pie de página
// ==========================================

/**
 * Función para inicializar los iconos del footer
 */
function initializeFooterIcons() {
    // Esperar un poco más para asegurar que el DOM se haya procesado completamente
    setTimeout(() => {
        fixSocialMediaIcons();
    }, 200);
}

/**
 * Función para arreglar los iconos de redes sociales del footer
 */
function fixSocialMediaIcons() {
    // Definir los iconos que necesitamos verificar con múltiples selectores
    const iconsToFix = [{
        selectors: [
            '.wrapper .instagram svg',
            '.wrapper li.icon.instagram svg',
            '.wrapper .icon.instagram svg'
        ],
        name: 'Instagram',
        viewBox: '0 0 16 16',
        path: 'M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z'
    }, {
        selectors: [
            '.wrapper .youtube svg',
            '.wrapper li.icon.youtube svg',
            '.wrapper .icon.youtube svg'
        ],
        name: 'YouTube',
        viewBox: '0 0 576 512',
        path: 'M549.65 124.08a68.66 68.66 0 0 0-48.35-48.53C458.46 64 288 64 288 64S117.54 64 74.7 75.55a68.66 68.66 0 0 0-48.35 48.53C16 167.37 16 256 16 256s0 88.63 10.35 131.92a68.66 68.66 0 0 0 48.35 48.53C117.54 448 288 448 288 448s170.46 0 213.3-11.55a68.66 68.66 0 0 0 48.35-48.53C560 344.63 560 256 560 256s0-88.63-10.35-131.92zM232 336V176l142 80-142 80z'
    }];

    iconsToFix.forEach(iconData => {
        let iconElement = null;

        // Probar múltiples selectores hasta encontrar el elemento
        for (const selector of iconData.selectors) {
            iconElement = document.querySelector(selector);
            if (iconElement) break;
        }

        if (iconElement) {
            // Verificar si el SVG existe pero está vacío o mal formado
            const hasPath = iconElement.querySelector('path');
            const isEmpty = !iconElement.innerHTML.trim() || !hasPath;

            if (isEmpty) {
                // Limpiar el SVG completamente
                iconElement.innerHTML = '';

                // Configurar atributos del SVG
                iconElement.setAttribute('viewBox', iconData.viewBox);
                iconElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                iconElement.setAttribute('height', '1.2em');
                iconElement.setAttribute('fill', 'currentColor');

                // Crear y agregar el path
                const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                pathElement.setAttribute('d', iconData.path);
                iconElement.appendChild(pathElement);
            }

            // Forzar re-renderizado
            iconElement.style.display = 'none';
            iconElement.offsetHeight;
            iconElement.style.display = '';
        } else {
            // Si es YouTube y no lo encontramos, vamos a crearlo desde cero
            if (iconData.name === 'YouTube') {
                createYouTubeIcon(iconData);
            }
        }
    });
}

/**
 * Función para crear el icono de YouTube desde cero
 */
function createYouTubeIcon(iconData) {
    const wrapper = document.querySelector('.wrapper');
    if (!wrapper) {
        console.error('⚠️ Wrapper element not found, cannot create YouTube icon');
        return;
    }

    // Crear el elemento li para YouTube
    const youtubeItem = document.createElement('li');
    youtubeItem.className = 'icon youtube';

    // Crear el enlace
    const youtubeLink = document.createElement('a');
    youtubeLink.href = 'https://www.youtube.com/@UTU_Uruguay/videos';
    youtubeLink.target = '_blank';
    youtubeLink.rel = 'noopener noreferrer';
    youtubeLink.setAttribute('aria-label', 'Ir al perfil de Youtube de la Escuela Técnica de Rocha');

    // Crear el tooltip
    const tooltip = document.createElement('span');
    tooltip.className = 'tooltip';
    tooltip.textContent = 'YouTube';

    // Crear el SVG
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    svg.setAttribute('viewBox', iconData.viewBox);
    svg.setAttribute('height', '1.2em');
    svg.setAttribute('fill', 'currentColor');

    // Crear el path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', iconData.path);
    svg.appendChild(path);

    // Ensamblar todo
    youtubeLink.appendChild(tooltip);
    youtubeLink.appendChild(svg);
    youtubeItem.appendChild(youtubeLink);
    wrapper.appendChild(youtubeItem);
}

// Exportar funciones para uso global
window.initializeFooterIcons = initializeFooterIcons;