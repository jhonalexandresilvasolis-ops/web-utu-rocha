document.addEventListener("DOMContentLoaded", function () {
    const preloader = document.getElementById("preloader");
    const logoContainer = document.querySelector(".logo-container");
    const parts = document.querySelectorAll(".logo-part");
    let pageLoaded = false;
    let firstCycleDone = false;

    // NUEVO: Ocultar contenido principal durante la carga
    const mainContent = document.querySelector('main');
    const headerContent = document.querySelector('header');
    
    if (mainContent) {
        mainContent.setAttribute('aria-hidden', 'true');
        mainContent.setAttribute('inert', '');
    }
    if (headerContent) {
        headerContent.setAttribute('aria-hidden', 'true');
        headerContent.setAttribute('inert', '');
    }

   
            const skipLink = document.querySelector('.skip-link')   
            // Mostrar al hacer foco
            skipLink.addEventListener('focus', () => {
                skipLink.style.top = '0';
            });
            skipLink.addEventListener('blur', () => {
                skipLink.style.top = '-40px';
            });
            
        
    

    // Detecta cuando el contenido real de la página terminó de cargar
    window.addEventListener("load", function () {
        pageLoaded = true;
    });

    function resetPieces() {
        parts.forEach(p => {
            p.style.opacity = 0;
            p.style.transform = "";
        });
    }

    function playAnimation() {
        // Inicia la animación de ensamblaje
        preloader.classList.remove("fade-pieces");
        preloader.classList.add("cycle");

        const animTime = 2400; // 0.6s * 4 fragmentos

        setTimeout(() => {
            firstCycleDone = true;

            if (pageLoaded) {
                // MEJORADO: página cargó → restaurar accesibilidad y ocultar preloader
                preloader.classList.add("hide");
                
                setTimeout(() => {
                    // Restaurar accesibilidad del contenido principal
                    if (mainContent) {
                        mainContent.removeAttribute('aria-hidden');
                        mainContent.removeAttribute('inert');
                        mainContent.setAttribute('id', 'main-content');
                        mainContent.setAttribute('tabindex', '-1');
                    }
                    if (headerContent) {
                        headerContent.removeAttribute('aria-hidden');
                        headerContent.removeAttribute('inert');
                    }
                    
                    
                    // Mover foco al contenido principal para lectores de pantalla
                    if (mainContent) {
                        mainContent.focus();
                    }
                    
                    // NUEVO: Anunciar que la página está lista
                    const announcement = document.createElement('div');
                    announcement.setAttribute('aria-live', 'polite');
                    announcement.setAttribute('aria-atomic', 'true');
                    announcement.className = 'sr-only';
                    announcement.textContent = 'Página cargada completamente';
                    document.body.appendChild(announcement);
                    
                    // Remover el anuncio después de 3 segundos
                    setTimeout(() => {
                        if (announcement.parentNode) {
                            announcement.parentNode.removeChild(announcement);
                        }
                    }, 3000);
                    
                }, 300);
            } else {
                // página no cargó → animación de salida y reinicio
                preloader.classList.remove("cycle");
                preloader.classList.add("fade-pieces");

                setTimeout(() => {
                    resetPieces();
                    playAnimation(); // repetir ciclo
                }, 500); // duración fade-out
            }
        }, animTime);
    }

    // Comenzar la animación
    playAnimation();
});