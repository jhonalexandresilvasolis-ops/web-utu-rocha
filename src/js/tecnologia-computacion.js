// tecnologia-computacion.js - Funcionalidad específica para la página de tecnología

// Función para animar las tarjetas cuando entran en viewport
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.curso-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '50px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-animation-delay') || '0s';
                entry.target.style.animationDelay = delay;
                entry.target.classList.add('fade-in');
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

// Función para mejorar la performance pausando animaciones fuera del viewport
function optimizeAnimations() {
    const animatedElements = document.querySelectorAll('.particle, .data-stream, .circuit-pattern');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const element = entry.target;
            if (entry.isIntersecting) {
                element.style.animationPlayState = 'running';
            } else {
                element.style.animationPlayState = 'paused';
            }
        });
    }, { rootMargin: '100px' });
    
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
}

// Función para observar cambios de tema y actualizar botón
function observeThemeChanges() {
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                updateTechButtonState();
            }
        });
    });
    
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bs-theme']
    });
}

// Función para actualizar el estado del botón tecnológico
function updateTechButtonState() {
    const techButton = document.getElementById('tech-boton-tema');
    if (!techButton) return;
    
    const currentTheme = document.documentElement.getAttribute('data-bs-theme');
    const shouldBeChecked = currentTheme === 'oscuro';
    
    if (techButton.checked !== shouldBeChecked) {
        techButton.checked = shouldBeChecked;
        techButton.setAttribute('aria-checked', String(shouldBeChecked));
    }
}

// Función para limpiar recursos cuando se cambie de página
function cleanupTechResources() {
    // Remover botón personalizado
    const techContainer = document.querySelector('.tech-theme-container');
    if (techContainer && techContainer.parentNode) {
        techContainer.parentNode.removeChild(techContainer);
    }
}

// Función principal de inicialización
function initializeTechPage() {
    try {
        // Configurar animaciones
        animateCardsOnScroll();
        optimizeAnimations();
        
        // Observar cambios de tema
        observeThemeChanges();
        
        // Limpiar recursos al salir de la página
        window.addEventListener('beforeunload', cleanupTechResources);
        
    } catch (error) {
        console.error('Error inicializando página de tecnología:', error);
    }
}

// Función para recrear efectos cuando cambie el tamaño de pantalla
function handleResize() {
    clearTimeout(window.techResizeTimeout);
    window.techResizeTimeout = setTimeout(() => {
        
    }, 250);
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Esperar un poco para asegurar que otros scripts se hayan cargado
    setTimeout(initializeTechPage, 300);
});

// Reinicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initializeTechPage, 300);
    });
} else {
    setTimeout(initializeTechPage, 300);
}

// Manejar redimensionado de ventana
window.addEventListener('resize', handleResize);

// Exponer funciones para debug/testing
if (typeof window !== 'undefined') {
    window.techPageUtils = {
        updateButtonState: updateTechButtonState,
        cleanup: cleanupTechResources
    };
}