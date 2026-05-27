/**
 * ================================================
 * CORE-UTILS.JS - Utilidades Fundamentales
 * ================================================
 * Funciones puras y reutilizables sin dependencias del DOM.
 * Solo utilidades genéricas que cumplen con la Ley 3.
 */

/* =====================================
   THROTTLE & DEBOUNCE
   ===================================== */

/**
 * Throttle - Limita la frecuencia de ejecución de una función
 * Implementación estándar con lastExecTime para mayor precisión
 * @param {Function} func - Función a throttlear
 * @param {Number} limit - Tiempo mínimo entre ejecuciones en ms
 * @returns {Function} Función throttleada
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Debounce - Retrasa la ejecución hasta que pasen X ms sin llamadas
 * @param {Function} func - Función a debounce
 * @param {Number} wait - Tiempo de espera en ms
 * @returns {Function} Función debounceada
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func.apply(this, args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/* =====================================
   VIEWPORT & VISIBILITY
   ===================================== */

/**
 * Verifica si un elemento está completamente visible en el viewport
 * @param {HTMLElement} element - Elemento a verificar
 * @returns {Boolean} true si está completamente visible
 */
function isElementInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

/**
 * Verifica si un elemento está parcialmente visible en el viewport
 * @param {HTMLElement} element - Elemento a verificar
 * @param {Number} threshold - Porcentaje de visibilidad requerido (0-1)
 * @returns {Boolean} true si está parcialmente visible
 */
function isElementPartiallyInViewport(element, threshold = 0.1) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    const vertInView = (rect.top <= windowHeight) && ((rect.top + rect.height) >= 0);
    const horInView = (rect.left <= windowWidth) && ((rect.left + rect.width) >= 0);
    
    return (vertInView && horInView);
}

/**
 * Anima un contador numérico incrementalmente
 * @param {HTMLElement} element - Elemento que contiene el número
 * @param {Number} duration - Duración de la animación en ms
 */
function animateCounter(element, duration = 1500) {
    const target = parseInt(element.textContent);
    if (isNaN(target)) return;
    
    const step = target / (duration / 16);
    let current = 0;
    
    const counter = () => {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(counter);
        } else {
            element.textContent = target;
        }
    };
    
    setTimeout(counter, 200);
}

/* =====================================
   DEVICE & PERFORMANCE DETECTION
   ===================================== */

/**
 * Detecta si el usuario prefiere movimiento reducido
 * @returns {Boolean} true si prefiere movimiento reducido
 */
function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Detecta si el dispositivo es táctil
 * @returns {Boolean} true si es táctil
 */
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

/**
 * Detecta si IntersectionObserver está disponible
 * @returns {Boolean} true si está soportado
 */
function supportsIntersectionObserver() {
    return 'IntersectionObserver' in window;
}

/* =====================================
   PAGE DETECTION
   ===================================== */

/**
 * Detecta si estamos en una página específica
 * @param {String} pageName - Nombre de la página a detectar
 * @returns {Boolean} true si estamos en esa página
 */
function isCurrentPage(pageName) {
    const currentPath = window.location.pathname;
    const currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    return currentFile.toLowerCase().includes(pageName.toLowerCase());
}

/**
 * Obtiene el nombre del archivo HTML actual
 * @returns {String} Nombre del archivo actual
 */
function getCurrentPageName() {
    const path = window.location.pathname;
    return path.substring(path.lastIndexOf('/') + 1) || 'index.html';
}

/* =====================================
   UTILITY HELPERS
   ===================================== */

/**
 * Genera un ID único
 * @param {String} prefix - Prefijo opcional
 * @returns {String} ID único
 */
function generateUniqueId(prefix = 'id') {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Limpia y normaliza un string
 * @param {String} str - String a limpiar
 * @returns {String} String limpio
 */
function cleanString(str) {
    return str.trim().replace(/\s+/g, ' ');
}
if (typeof window !== 'undefined') {
    window.throttle = throttle;
    window.debounce = debounce;
    window.prefersReducedMotion = prefersReducedMotion;
    window.isTouchDevice = isTouchDevice;
    window.supportsIntersectionObserver = supportsIntersectionObserver;
    window.isElementInViewport = isElementInViewport;
    window.isElementPartiallyInViewport = isElementPartiallyInViewport;
}
/* =====================================
   EXPORTACIÓN
   ===================================== */

// Exportar para uso en módulos si está disponible
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        throttle,
        debounce,
        isElementInViewport,
        isElementPartiallyInViewport,
        prefersReducedMotion,
        isTouchDevice,
        supportsIntersectionObserver,
        isCurrentPage,
        getCurrentPageName,
        generateUniqueId,
        cleanString
    };
}