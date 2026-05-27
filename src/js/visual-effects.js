/**
 * ================================================
 * VISUAL-EFFECTS.JS - Efectos Visuales Reutilizables
 * ================================================
 * Efectos visuales puros: ripple, hover, mensajes, etc.
 * Funciones que manipulan el DOM pero son genéricas.
 */

/* =====================================
   RIPPLE EFFECT
   ===================================== */

/**
 * Crea efecto ripple en un botón
 * @param {Event} event - Evento de click
 * @param {HTMLElement} button - Elemento botón
 */
function createRippleEffect(event, button) {
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1;
    `;

    // Asegurar que el botón tiene position relative
    if (!button.style.position || button.style.position === 'static') {
        button.style.position = 'relative';
    }
    button.style.overflow = 'hidden';
    
    button.appendChild(ripple);

    // Remover ripple después de la animación
    setTimeout(() => {
        if (ripple && ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
    
    // Asegurar estilos CSS
    ensureRippleStyles();
}

/**
 * Asegura que existen los estilos para ripple
 */
function ensureRippleStyles() {
    if (!document.querySelector('#ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            .btn-primary, .btn-secondary, .btn-outline {
                position: relative;
                overflow: hidden;
            }
        `;
        document.head.appendChild(style);
    }
}

/* =====================================
   BUTTON EFFECTS
   ===================================== */

/**
 * Configura efectos hover en botones
 * @param {String} selector - Selector CSS de botones
 */
function setupButtonHoverEffects(selector = '.btn-primary, .btn-secondary') {
    const buttons = document.querySelectorAll(selector);
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            if (!prefersReducedMotion || !window.prefersReducedMotion || !prefersReducedMotion()) {
                createRippleEffect(e, button);
            }
        });
    });
}

/* =====================================
   SUCCESS/ERROR MESSAGES
   ===================================== */

/**
 * Muestra un mensaje temporal
 * @param {String} message - Mensaje a mostrar
 * @param {String} type - Tipo: 'success', 'error', 'info', 'warning'
 * @param {Number} duration - Duración en ms
 */
function showTemporaryMessage(message, type = 'info', duration = 3000) {
    const messageEl = document.createElement('div');
    messageEl.className = `temporary-message message-${type}`;
    messageEl.textContent = message;
    messageEl.setAttribute('role', 'alert');
    messageEl.setAttribute('aria-live', 'polite');
    
    messageEl.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: var(--message-bg, #333);
        color: var(--message-color, white);
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    
    // Colores según tipo
    const colors = {
        success: { bg: '#10b981', color: 'white' },
        error: { bg: '#ef4444', color: 'white' },
        warning: { bg: '#f59e0b', color: 'white' },
        info: { bg: '#3b82f6', color: 'white' }
    };
    
    if (colors[type]) {
        messageEl.style.background = colors[type].bg;
        messageEl.style.color = colors[type].color;
    }
    
    document.body.appendChild(messageEl);
    
    // Remover después de la duración
    setTimeout(() => {
        messageEl.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.parentNode.removeChild(messageEl);
            }
        }, 300);
    }, duration);
    
    // Asegurar estilos CSS
    ensureMessageStyles();
}

/**
 * Asegura que existen los estilos para mensajes
 */
function ensureMessageStyles() {
    if (!document.querySelector('#message-styles')) {
        const style = document.createElement('style');
        style.id = 'message-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/* =====================================
   EXPORTACIÓN
   ===================================== */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createRippleEffect,
        setupButtonHoverEffects,
        showTemporaryMessage,
        ensureRippleStyles,
        ensureMessageStyles
    };
}