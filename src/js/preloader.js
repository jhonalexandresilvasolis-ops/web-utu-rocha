// ==========================================
// Preloader.js - Funcionalidad del preloader refactorizado
// ==========================================

/**
 * Función para inicializar la funcionalidad del preloader
 */
function initializePreloader() {
    const preloader = document.getElementById("preloader");
    const contenedorPreloader = document.getElementById("preloader-placeholder");

    if (!preloader) {
        return;
    }

    // APLICAR TEMA INMEDIATAMENTE al cargar para evitar parpadeo
    if (typeof colocarTema === 'function') {
        colocarTema();
    }

    const logoContainer = document.querySelector(".logo-container");
    const parts = document.querySelectorAll(".logo-part");
    let pageLoaded = false;
    let firstCycleDone = false;

    // Ocultar contenido principal durante la carga
    const mainContent = document.querySelector('main');
    const headerContent = document.querySelector('header');
    const bodyElement = document.body;

    // Asegurar que el preloader cubra completamente el contenido
    if (preloader) {
        preloader.style.position = 'fixed';
        preloader.style.top = '0';
        preloader.style.left = '0';
        preloader.style.width = '100%';
        preloader.style.height = '100%';
        preloader.style.zIndex = '99999';
        preloader.style.backgroundColor = 'var(--bs-body-bg, #ffffff)';
    }

    // Ocultar el body hasta que el preloader termine
    if (bodyElement) {
        bodyElement.style.overflow = 'hidden';
    }

    if (mainContent) {
        mainContent.setAttribute('aria-hidden', 'true');
        mainContent.setAttribute('inert', '');
    }
    if (headerContent) {
        headerContent.setAttribute('aria-hidden', 'true');
        headerContent.setAttribute('inert', '');
    }

    // OCULTAR COMPLETAMENTE el botón de tema durante el preloader
    const themeToggleContainer = document.getElementById('theme-toggle-placeholder');
    if (themeToggleContainer) {
        themeToggleContainer.style.display = 'none';
        themeToggleContainer.style.visibility = 'hidden';
    }

    // Detecta cuando el contenido real de la página terminó de cargar
    window.addEventListener("load", function() {
        pageLoaded = true;
    });

    // TIMEOUT DE EMERGENCIA reducido
    setTimeout(() => {
        if (!pageLoaded) {
            pageLoaded = true;
        }
    }, 4000);

    /**
     * Función para resetear las piezas del logo
     */
    function resetPieces() {
        parts.forEach(p => {
            p.style.opacity = 0;
            p.style.transform = "";
        });
    }

    /**
     * Función para finalizar el preloader y mostrar contenido
     */
    function finishPreloader() {
        preloader.classList.add("hide");
        contenedorPreloader.classList.add("hide");

        setTimeout(() => {
            // Restaurar accesibilidad del contenido
            if (mainContent) {
                mainContent.removeAttribute('aria-hidden');
                mainContent.removeAttribute('inert');
            }
            if (headerContent) {
                headerContent.removeAttribute('aria-hidden');
                headerContent.removeAttribute('inert');
            }

            // Restaurar overflow del body
            if (bodyElement) {
                bodyElement.style.overflow = '';
            }

            // MOSTRAR EL BOTÓN DE TEMA DESPUÉS DEL PRELOADER
            if (themeToggleContainer) {
                themeToggleContainer.style.display = '';
                themeToggleContainer.style.visibility = '';
            }

            // INICIALIZAR EL SISTEMA DE TEMA después del preloader
            if (typeof initializeThemeSystem === 'function') {
                initializeThemeSystem();
            }

            // Anuncio para lectores de pantalla
            createAccessibilityAnnouncement();

            // Ocultar preloader completamente después de la transición
            setTimeout(() => {
                if (preloader) {
                    preloader.style.display = 'none';
                }
                if (contenedorPreloader) {
                    contenedorPreloader.style.display = 'none';
                }
            }, 500);

        }, 300);
    }

    /**
     * Función para reproducir la animación del preloader
     */
    function playAnimation() {
        preloader.classList.remove("fade-pieces");
        preloader.classList.add("cycle");

        const animTime = 2400;

        setTimeout(() => {
            firstCycleDone = true;

            if (pageLoaded) {
                // Página cargada, ocultar preloader
                finishPreloader();
            } else {
                // Página no cargada, continuar animación
                preloader.classList.remove("cycle");
                preloader.classList.add("fade-pieces");

                setTimeout(() => {
                    resetPieces();
                    playAnimation();
                }, 500);
            }
        }, animTime);
    }

    /**
     * Función para crear anuncio de accesibilidad
     */
    function createAccessibilityAnnouncement() {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = 'Página cargada completamente';
        document.body.appendChild(announcement);

        setTimeout(() => {
            if (announcement.parentNode) {
                announcement.parentNode.removeChild(announcement);
            }
        }, 3000);
    }

    // Iniciar la animación
    playAnimation();
}

// Exportar función para uso global
window.initializePreloader = initializePreloader;