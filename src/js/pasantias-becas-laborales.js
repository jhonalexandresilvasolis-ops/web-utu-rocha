/* =====================================
   PASANTÍAS Y BECAS LABORALES - JAVASCRIPT
   ===================================== */

// Animación suave de entrada para elementos
function animateOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elementos a animar
    const elementsToAnimate = document.querySelectorAll(
        '.definicion-card, .tabla-comparativa-wrapper, .nota-especial, .tipo-cese, .evaluacion-card, .contacto-card'
    );

    elementsToAnimate.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Mejoras de accesibilidad para la tabla comparativa
function enhanceTableAccessibility() {
    const tabla = document.querySelector('.tabla-comparativa');
    if (!tabla) return;

    // Agregar descripciones adicionales para lectores de pantalla
    const caption = document.createElement('caption');
    caption.textContent = 'Comparativa detallada entre Becarios y Pasantes según la Ley 18719';
    caption.className = 'sr-only';
    tabla.insertBefore(caption, tabla.firstChild);

    // Agregar atributos scope a las cabeceras
    const headers = tabla.querySelectorAll('th');
    headers.forEach((header, index) => {
        if (index === 0) {
            header.setAttribute('scope', 'col');
            header.setAttribute('id', 'aspecto-header');
        } else if (index === 1) {
            header.setAttribute('scope', 'col');
            header.setAttribute('id', 'becario-header');
        } else if (index === 2) {
            header.setAttribute('scope', 'col');
            header.setAttribute('id', 'pasante-header');
        }
    });

    // Conectar celdas con cabeceras
    const rows = tabla.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        cells.forEach((cell, index) => {
            if (index === 0) {
                cell.setAttribute('scope', 'row');
                cell.setAttribute('headers', 'aspecto-header');
            } else if (index === 1) {
                cell.setAttribute('headers', 'becario-header');
            } else if (index === 2) {
                cell.setAttribute('headers', 'pasante-header');
            }
        });
    });
}

// Función para manejar enlaces externos con confirmación
function handleExternalLinks() {
    const externalLinks = document.querySelectorAll('a[href^="http"], a[target="_blank"]');
    
    externalLinks.forEach(link => {
        // Agregar icono visual para enlaces externos
        if (!link.querySelector('.icon-external-link')) {
            const icon = document.createElement('span');
            icon.className = 'icon-external-link';
            icon.setAttribute('aria-hidden', 'true');
            link.appendChild(icon);
        }

        // Mejorar accesibilidad
        if (link.getAttribute('target') === '_blank') {
            link.setAttribute('rel', 'noopener noreferrer');
            const linkText = link.textContent || link.getAttribute('aria-label') || '';
            if (!linkText.includes('se abre en nueva ventana')) {
                link.setAttribute('aria-label', `${linkText} (se abre en nueva ventana)`);
            }
        }

        // Agregar confirmación opcional para enlaces importantes
        if (link.href.includes('formularios-institucionales') || link.href.includes('normativas')) {
            link.addEventListener('click', function(e) {
                const confirmMessage = '¿Deseas acceder al sitio web oficial de UTU para ver los formularios/normativas?';
                if (!confirm(confirmMessage)) {
                    e.preventDefault();
                }
            });
        }
    });
}

// Función para mejorar la navegación por teclado
function enhanceKeyboardNavigation() {
    // Navegación por teclado en tarjetas de definición
    const definitionCards = document.querySelectorAll('.definicion-card');
    definitionCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center'
                });
            }
        });
    });
}

// Función para crear tooltips informativos
function createTooltips() {
    const tooltipElements = [
        { selector: '.badge-primary', text: 'Información regulada por normativa legal vigente' },
        { selector: '.badge-secondary', text: 'Duración máxima establecida por ley' },
        { selector: '.no-benefit .icon-x', text: 'No incluye beneficios adicionales como asignación familiar' }
    ];

    tooltipElements.forEach(({ selector, text }) => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
            el.setAttribute('title', text);
            el.setAttribute('aria-describedby', `tooltip-${generateUniqueId('tooltip')}`);
        });
    });
}

// Función para validar formularios (si se agregan en el futuro)
function setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                    
                    // Crear mensaje de error si no existe
                    let errorMsg = field.parentNode.querySelector('.error-message');
                    if (!errorMsg) {
                        errorMsg = document.createElement('div');
                        errorMsg.className = 'error-message';
                        errorMsg.textContent = 'Este campo es obligatorio';
                        errorMsg.setAttribute('role', 'alert');
                        field.parentNode.appendChild(errorMsg);
                    }
                } else {
                    field.classList.remove('error');
                    const errorMsg = field.parentNode.querySelector('.error-message');
                    if (errorMsg) {
                        errorMsg.remove();
                    }
                }
            });

            if (!isValid) {
                e.preventDefault();
                const firstError = form.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
            }
        });
    });
}

// Función para manejar el cambio de tema
function handleThemeChanges() {
    // Observar cambios en el atributo data-bs-theme
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                const newTheme = document.documentElement.getAttribute('data-bs-theme');
                console.log(`Tema cambiado a: ${newTheme}`);
                
                // Reiniciar animaciones de elementos flotantes si es necesario
                const elementosFlotantes = document.querySelectorAll('.elemento-flotante');
                elementosFlotantes.forEach(el => {
                    el.style.animation = 'none';
                    el.offsetHeight; // Trigger reflow
                    el.style.animation = null;
                });
            }
        });
    });

    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bs-theme']
    });
}

// Función para optimizar el rendimiento de las animaciones
// Función para optimizar el rendimiento de las animaciones
function optimizeAnimations() {
    // Usar función global prefersReducedMotion
    const shouldReduceMotion = prefersReducedMotion();
    
    function handleReducedMotionChange() {
        const elementosFlotantes = document.querySelectorAll('.elemento-flotante');
        if (shouldReduceMotion || prefersReducedMotion()) {
            elementosFlotantes.forEach(el => {
                el.style.animation = 'none';
            });
        } else {
            elementosFlotantes.forEach(el => {
                el.style.animation = null;
            });
        }
    }

    // Escuchar cambios en preferencias
    const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    prefersReducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    handleReducedMotionChange();
}

// Función para manejar errores de carga de recursos
function handleResourceErrors() {
    // Manejo de errores para imágenes SVG inline
    const svgElements = document.querySelectorAll('svg');
    svgElements.forEach(svg => {
        svg.addEventListener('error', function() {
            console.warn('Error cargando SVG:', svg);
            // Reemplazar con texto alternativo
            const fallback = document.createElement('span');
            fallback.textContent = svg.getAttribute('alt') || '❓';
            fallback.setAttribute('aria-label', 'Icono no disponible');
            svg.parentNode.replaceChild(fallback, svg);
        });
    });
}

// Función de limpieza para remover event listeners
function cleanup() {
    // Limpiar listeners específicos si es necesario
    console.log('🧹 Recursos de Pasantías y Becas limpiados');
}

// Función de inicialización principal
function initPasantiasBecasPage() {
    try {
        console.log('Inicializando página de Pasantías y Becas...');
        
        // Aplicar todas las mejoras
        animateOnScroll();
        enhanceTableAccessibility();
        handleExternalLinks();
        enhanceKeyboardNavigation();
        createTooltips();
        setupFormValidation();
        handleThemeChanges();
        optimizeAnimations();
        handleResourceErrors();
        
        console.log('Página de Pasantías y Becas inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando página de Pasantías y Becas:', error);
    }
}

// Event Listeners principales
document.addEventListener('DOMContentLoaded', function() {
    initPasantiasBecasPage();
});

// Limpiar al salir de la página
window.addEventListener('beforeunload', function() {
    cleanup();
});

// Reinicializar si el contenido se recarga dinámicamente
document.addEventListener('contentChanged', function() {
    console.log('Contenido cambiado, reinicializando...');
    initPasantiasBecasPage();
});

// Exportar funciones para uso externo si es necesario
window.PasantiasBecasModule = {
    initPasantiasBecasPage,
    cleanup
};