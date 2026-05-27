/* =====================================
   BECAS.JS - Funcionalidad interactiva para becas estudiantiles
   ===================================== */

/**
 * Inicialización cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function() {
    initScholarshipPage();
});

/**
 * Inicializa toda la funcionalidad de la página de becas
 */
function initScholarshipPage() {
    initToggleButtons();
    initSearch();
    initAccessibility();
    initAnimations();
}

/**
 * Inicializa los botones de toggle para mostrar/ocultar detalles
 */
function initToggleButtons() {
    const toggleButtons = document.querySelectorAll('.details-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            toggleScholarshipDetails(this);
        });
        
        // Inicializar estado ARIA
        button.setAttribute('aria-expanded', 'false');
    });
}

/**
 * Alterna la visibilidad de los detalles de una beca
 * @param {HTMLElement} button - El botón que fue clickeado
 */
function toggleScholarshipDetails(button) {
    const card = button.closest('.scholarship-card');
    const details = card.querySelector('.scholarship-details');
    const toggleText = button.querySelector('.toggle-text');
    const toggleIcon = button.querySelector('.toggle-icon');
    
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    
    if (isExpanded) {
        // Contraer
        details.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-expanded', 'false');
        toggleText.textContent = 'Más Información';
        
        // Anunciar cambio a lectores de pantalla
        announceToScreenReader('Detalles contraídos');
        
    } else {
        // Expandir
        details.setAttribute('aria-expanded', 'true');
        button.setAttribute('aria-expanded', 'true');
        toggleText.textContent = 'Menos Información';
        
        // Anunciar cambio a lectores de pantalla
        announceToScreenReader('Detalles expandidos');
        
        // Scroll suave hacia la tarjeta si es necesario
        scrollToCardIfNeeded(card);
    }
    
    // Agregar clase para animación
    card.classList.add('expanding');
    setTimeout(() => {
        card.classList.remove('expanding');
    }, 400);
}

/**
 * Inicializa la funcionalidad de búsqueda
 */
function initSearch() {
    const searchInput = document.getElementById('search-scholarship');
    const scholarshipCards = document.querySelectorAll('.scholarship-card');
    const noResultsMsg = document.getElementById('no-results');
    
    if (!searchInput) return;
    
    // Búsqueda en tiempo real con debounce
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            performSearch(this.value, scholarshipCards, noResultsMsg);
        }, 300);
    });
    
    // Limpiar búsqueda con Escape
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            this.value = '';
            performSearch('', scholarshipCards, noResultsMsg);
            this.blur();
        }
    });
}

/**
 * Realiza la búsqueda y filtrado de becas
 * @param {string} searchTerm - Término de búsqueda
 * @param {NodeList} cards - Tarjetas de becas
 * @param {HTMLElement} noResultsMsg - Mensaje de sin resultados
 */
function performSearch(searchTerm, cards, noResultsMsg) {
    const term = searchTerm.toLowerCase().trim();
    let visibleCount = 0;
    
    cards.forEach(card => {
        if (!term) {
            // Mostrar todas las tarjetas
            showCard(card);
            visibleCount++;
        } else {
            // Buscar en keywords, título y descripción
            const keywords = card.getAttribute('data-keywords') || '';
            const title = card.querySelector('h3').textContent;
            const description = card.querySelector('.scholarship-description').textContent;
            
            const searchableContent = `${keywords} ${title} ${description}`.toLowerCase();
            
            if (searchableContent.includes(term)) {
                showCard(card);
                visibleCount++;
            } else {
                hideCard(card);
            }
        }
    });
    
    // Mostrar/ocultar mensaje de sin resultados
    if (visibleCount === 0 && term) {
        noResultsMsg.style.display = 'block';
        announceToScreenReader(`No se encontraron resultados para "${term}"`);
    } else {
        noResultsMsg.style.display = 'none';
        if (term) {
            announceToScreenReader(`${visibleCount} beca${visibleCount !== 1 ? 's' : ''} encontrada${visibleCount !== 1 ? 's' : ''}`);
        }
    }
}

/**
 * Muestra una tarjeta de beca
 * @param {HTMLElement} card - Tarjeta a mostrar
 */
function showCard(card) {
    card.classList.remove('hidden');
    card.classList.add('filtered');
    card.style.display = '';
    
    // Remover clase de animación después de la transición
    setTimeout(() => {
        card.classList.remove('filtered');
    }, 400);
}

/**
 * Oculta una tarjeta de beca
 * @param {HTMLElement} card - Tarjeta a ocultar
 */
function hideCard(card) {
    card.classList.add('hidden');
    card.classList.remove('filtered');
}

/**
 * Inicializa mejoras de accesibilidad
 */
function initAccessibility() {
    // Mejorar navegación por teclado
    initKeyboardNavigation();
    
    // Configurar región live para anuncios
    createLiveRegion();
    
    // Mejorar enlaces externos
    improveExternalLinks();
}

/**
 * Mejora la navegación por teclado
 */
function initKeyboardNavigation() {
    const toggleButtons = document.querySelectorAll('.details-toggle');
    
    toggleButtons.forEach(button => {
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleScholarshipDetails(this);
            }
        });
    });
    
    // Focus trap para búsqueda
    const searchInput = document.getElementById('search-scholarship');
    if (searchInput) {
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const firstCard = document.querySelector('.scholarship-card:not(.hidden) .details-toggle');
                if (firstCard) {
                    firstCard.focus();
                }
            }
        });
    }
}

/**
 * Crea una región live para anuncios a lectores de pantalla
 */
function createLiveRegion() {
    if (document.getElementById('live-region')) return;
    
    const liveRegion = document.createElement('div');
    liveRegion.id = 'live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
}

/**
 * Anuncia mensajes a lectores de pantalla
 * @param {string} message - Mensaje a anunciar
 */
function announceToScreenReader(message) {
    const liveRegion = document.getElementById('live-region');
    if (liveRegion) {
        liveRegion.textContent = message;
        
        // Limpiar después de un tiempo
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    }
}

/**
 * Mejora los enlaces externos con indicadores de accesibilidad
 */
function improveExternalLinks() {
    const externalLinks = document.querySelectorAll('.external-link');
    
    externalLinks.forEach(link => {
        // Confirmar que se abre en nueva ventana
        link.addEventListener('click', function(e) {
            const confirmMsg = '¿Deseas abrir el sitio oficial en una nueva ventana?';
            
            // Solo mostrar confirmación si no hay modificadores de teclado
            if (!e.ctrlKey && !e.metaKey && !e.shiftKey) {
                if (!confirm(confirmMsg)) {
                    e.preventDefault();
                }
            }
        });
    });
}

/**
 * Scroll suave hacia una tarjeta si es necesario
 * @param {HTMLElement} card - Tarjeta hacia la cual hacer scroll
 */
function scrollToCardIfNeeded(card) {
    const rect = card.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Si la parte inferior de la tarjeta no es visible, hacer scroll
    if (rect.bottom > windowHeight - 100) {
        const offset = card.offsetTop - 100;
        
        // Scroll suave con soporte para navegadores antiguos
        if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({
                top: offset,
                behavior: 'smooth'
            });
        } else {
            // Fallback para navegadores sin soporte de scroll suave
            smoothScrollTo(offset, 500);
        }
    }
}

/**
 * Implementación de scroll suave para navegadores antiguos
 * @param {number} to - Posición destino
 * @param {number} duration - Duración de la animación
 */
function smoothScrollTo(to, duration) {
    const start = window.pageYOffset;
    const change = to - start;
    let currentTime = 0;
    const increment = 20;
    
    const animateScroll = () => {
        currentTime += increment;
        const val = easeInOutQuad(currentTime, start, change, duration);
        window.scrollTo(0, val);
        
        if (currentTime < duration) {
            requestAnimationFrame(animateScroll);
        }
    };
    
    animateScroll();
}

/**
 * Función de easing para animaciones suaves
 * @param {number} t - Tiempo actual
 * @param {number} b - Valor inicial
 * @param {number} c - Cambio en el valor
 * @param {number} d - Duración
 * @returns {number} Valor calculado
 */
function easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
}

/**
 * Inicializa animaciones de entrada
 */
function initAnimations() {
    // Observador de intersección para animaciones al scroll
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observar las tarjetas de becas
        document.querySelectorAll('.scholarship-card').forEach(card => {
            observer.observe(card);
        });
    } else {
        // Fallback para navegadores sin soporte
        document.querySelectorAll('.scholarship-card').forEach(card => {
            card.classList.add('animate-in');
        });
    }
}

/**
 * Funciones utilitarias para manejo de errores
 */
window.becasErrorHandler = {
    logError: function(error, context) {
        console.error(`[Becas] Error en ${context}:`, error);
        
        // Reportar a servicio de tracking si está disponible
        if (window.analytics && typeof window.analytics.track === 'function') {
            window.analytics.track('Error', {
                context: context,
                error: error.message || 'Error desconocido',
                page: 'becas'
            });
        }
    },
    
    handleSearchError: function(error) {
        this.logError(error, 'búsqueda de becas');
        const noResultsMsg = document.getElementById('no-results');
        if (noResultsMsg) {
            noResultsMsg.innerHTML = '<p>Ocurrió un error durante la búsqueda. Por favor, recarga la página e intenta nuevamente.</p>';
            noResultsMsg.style.display = 'block';
        }
    }
};

/**
 * Manejo global de errores para esta página
 */
window.addEventListener('error', function(e) {
    if (e.filename && e.filename.includes('becas.js')) {
        window.becasErrorHandler.logError(e.error, 'script general');
    }
});

/**
 * Export para testing (si está disponible)
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        performSearch,
        toggleScholarshipDetails,
        announceToScreenReader
    };
}