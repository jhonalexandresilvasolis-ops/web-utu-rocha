// Este script maneja las animaciones de entrada de las tarjetas de cursos.
// Utiliza la API de IntersectionObserver para detectar cuando un elemento
// entra en el viewport y le aplica una clase CSS para animarlo.

document.addEventListener("DOMContentLoaded", () => {
    // Seleccionamos todas las tarjetas de cursos
    const cursoCards = document.querySelectorAll(".curso-card");

    // REFACTORIZADO: Usamos la función global setupIntersectionObserver
    if (typeof setupIntersectionObserver === 'function') {
        setupIntersectionObserver(cursoCards, {
            threshold: 0.2,
            animationClass: 'fade-in',
            unobserveAfterAnimation: true
        });
    } else {
        // Fallback si animations-core.js no está cargado
        console.warn('animations-core.js no está cargado. Usando implementación local.');
        
        const observerOptions = {
            root: null,
            rootMargin: "0px",
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("fade-in");
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        cursoCards.forEach(card => {
            observer.observe(card);
        });
    }
});
