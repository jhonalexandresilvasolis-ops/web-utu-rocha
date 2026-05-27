/* ================================================
   Para: js/animations-core.js
   ================================================ */

/* Justificación: Patrón CRÍTICO (15+) - Intersection Observer Setup.
   Es una utilidad genérica que envuelve IntersectionObserver para reutilización.
   Cumple con la Ley 3: función pura, sin dependencias específicas de página. */

/**
 * Configura un IntersectionObserver genérico para elementos
 * @param {NodeList|Array} elements - Elementos a observar
 * @param {Object} config - Configuración del observer
 * @param {Number} config.threshold - Umbral de visibilidad (0-1)
 * @param {String} config.rootMargin - Margen del root
 * @param {String} config.animationClass - Clase CSS a aplicar
 * @param {Boolean} config.unobserveAfterAnimation - Dejar de observar después de animar
 * @param {Function} config.callback - Callback personalizado (opcional)
 */
function setupIntersectionObserver(elements, config = {}) {
    // Configuración por defecto
    const {
        threshold = 0.2,
        rootMargin = "0px",
        animationClass = 'fade-in',
        unobserveAfterAnimation = true,
        callback = null
    } = config;

    // Verificar soporte
    if (!('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver no soportado. Aplicando clase directamente.');
        elements.forEach(el => el.classList.add(animationClass));
        return null;
    }

    // Opciones del observer
    const observerOptions = {
        root: null,
        rootMargin,
        threshold
    };

    // Crear observer
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Callback personalizado o comportamiento por defecto
                if (callback && typeof callback === 'function') {
                    callback(entry.target, obs);
                } else {
                    entry.target.classList.add(animationClass);
                }
                
                // Dejar de observar si está configurado
                if (unobserveAfterAnimation) {
                    obs.unobserve(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observar elementos
    elements.forEach(element => {
        if (element instanceof HTMLElement) {
            observer.observe(element);
        }
    });

    return observer;
}

/**
 * Anima elementos con retraso escalonado
 * @param {NodeList|Array} elements - Elementos a animar
 * @param {Number} delayIncrement - Incremento de delay en ms
 * @param {String} animationClass - Clase CSS a aplicar
 */
function animateWithStagger(elements, delayIncrement = 100, animationClass = 'fade-in') {
    elements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add(animationClass);
        }, index * delayIncrement);
    });
}
if (typeof window !== 'undefined') {
    window.setupIntersectionObserver = setupIntersectionObserver;
    window.animateWithStagger = animateWithStagger;
}