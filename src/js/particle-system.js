/**
 * ================================================
 * PARTICLE-SYSTEM.JS - Sistema Unificado de Partículas
 * ================================================
 * Sistema completo para crear efectos de partículas,
 * celebraciones y elementos flotantes.
 */

/* =====================================
   PARTICLE EFFECTS
   ===================================== */

/**
 * Crea efecto de partículas básico
 * @param {HTMLElement} button - Elemento origen
 * @param {Number} particleCount - Cantidad de partículas
 */
function createParticleEffect(button, particleCount = 6) {
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: var(--neon-green, #10b981);
            border-radius: 50%;
            pointer-events: none;
            animation: particle-float 2s ease-out forwards;
            animation-delay: ${i * 0.1}s;
            z-index: 10000;
        `;

        const rect = button.getBoundingClientRect();
        particle.style.left = (rect.left + rect.width / 2) + 'px';
        particle.style.top = (rect.top + rect.height / 2) + 'px';

        document.body.appendChild(particle);
        particles.push(particle);
    }

    ensureParticleStyles();

    // Limpiar partículas
    setTimeout(() => {
        particles.forEach(particle => {
            if (particle && particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        });
    }, 2000);
}

/* =====================================
   CELEBRATION EFFECTS
   ===================================== */

/**
 * Crea partículas de celebración
 * @param {HTMLElement} element - Elemento origen
 * @param {Array} symbols - Símbolos a usar (emojis)
 * @param {Number} count - Cantidad de partículas
 */
function createCelebrationParticles(element, symbols = ['✨', '🎉', '🎊', '⭐'], count = 8) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 10000;
            animation: celebrationParticle 2s ease-out forwards;
            animation-delay: ${i * 0.1}s;
        `;
        
        // Dirección aleatoria
        const angle = (360 / count) * i;
        particle.style.setProperty('--angle', `${angle}deg`);
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 2100);
    }
    
    ensureCelebrationStyles();
}

/**
 * Crea partículas con colores personalizados
 * @param {Object} rect - BoundingClientRect del elemento
 * @param {String} color - Color de la partícula
 * @returns {HTMLElement} Elemento partícula
 */
function createColoredParticle(rect, color) {
    const particle = document.createElement('div');
    const size = Math.random() * 6 + 4;
    
    particle.style.cssText = `
        position: fixed;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        z-index: 10000;
        left: ${rect.left + rect.width / 2}px;
        top: ${rect.top + rect.height / 2}px;
        opacity: 1;
        transform: translate(-50%, -50%);
        animation: celebrationParticle 1s ease-out forwards;
    `;
    
    return particle;
}

/* =====================================
   FLOATING ELEMENTS
   ===================================== */

/**
 * Crea elementos flotantes en un contenedor
 * @param {HTMLElement} container - Contenedor
 * @param {Array} icons - Iconos/símbolos a flotar
 * @param {Number} count - Cantidad de elementos
 * @returns {Array} Array de elementos creados
 */
function createFloatingElements(container, icons = ['💼', '📚', '⚙️', '🤝'], count = 6) {
    if (!container) return [];
    
    const floatingElements = [];
    const positions = generateFloatingPositions(count);
    
    positions.forEach((pos, index) => {
        const element = document.createElement('div');
        element.className = 'floating-icon';
        element.textContent = icons[index % icons.length];
        element.style.cssText = Object.entries(pos)
            .filter(([key]) => key !== 'delay')
            .map(([key, value]) => `${key}: ${value}`)
            .join('; ');
        
        container.appendChild(element);
        floatingElements.push(element);
        
        // Animar con retraso
        if (pos.delay) {
            setTimeout(() => {
                element.style.opacity = '0.1';
                element.style.animation = `floatRotate 10s ease-in-out infinite ${-pos.delay/1000}s`;
            }, pos.delay);
        }
    });
    
    ensureFloatingStyles();
    return floatingElements;
}

/**
 * Genera posiciones aleatorias para elementos flotantes
 * @param {Number} count - Cantidad de posiciones
 * @returns {Array} Array de objetos con posiciones
 */
function generateFloatingPositions(count) {
    const positions = [];
    for (let i = 0; i < count; i++) {
        positions.push({
            top: `${15 + Math.random() * 70}%`,
            left: `${10 + Math.random() * 80}%`,
            delay: i * 1000
        });
    }
    return positions;
}

/* =====================================
   STYLES INJECTION
   ===================================== */

/**
 * Asegura estilos para partículas básicas
 */
function ensureParticleStyles() {
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes particle-float {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        ${Math.random() * 100 - 50}px,
                        ${Math.random() * 100 - 50}px
                    ) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Asegura estilos para celebraciones
 */
function ensureCelebrationStyles() {
    if (!document.querySelector('#celebration-styles')) {
        const style = document.createElement('style');
        style.id = 'celebration-styles';
        style.textContent = `
            @keyframes celebrationParticle {
                0% {
                    transform: translate(0, 0) scale(0) rotate(0deg);
                    opacity: 1;
                }
                50% {
                    opacity: 1;
                }
                100% {
                    transform: translate(
                        calc(cos(var(--angle, 0deg)) * 100px),
                        calc(sin(var(--angle, 0deg)) * 100px)
                    ) scale(1) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Asegura estilos para elementos flotantes
 */
function ensureFloatingStyles() {
    if (!document.querySelector('#floating-styles')) {
        const style = document.createElement('style');
        style.id = 'floating-styles';
        style.textContent = `
            @keyframes floatRotate {
                0%, 100% {
                    transform: translateY(0) rotate(0deg);
                }
                50% {
                    transform: translateY(-20px) rotate(180deg);
                }
            }
            .floating-icon {
                position: absolute;
                font-size: 2rem;
                opacity: 0;
                transition: opacity 0.5s ease;
                pointer-events: none;
            }
        `;
        document.head.appendChild(style);
    }
}
if (typeof window !== 'undefined') {
    window.createParticleEffect = createParticleEffect;
    window.createCelebrationParticles = createCelebrationParticles;
    window.createColoredParticle = createColoredParticle;
    window.createFloatingElements = createFloatingElements;
}
/* =====================================
   EXPORTACIÓN
   ===================================== */

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        createParticleEffect,
        createCelebrationParticles,
        createColoredParticle,
        createFloatingElements,
        generateFloatingPositions,
        ensureParticleStyles,
        ensureCelebrationStyles,
        ensureFloatingStyles
    };
}