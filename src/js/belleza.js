// belleza.js - Funcionalidades interactivas para Estética de Salón
// Temática: Elegancia, sofisticación y experiencias de belleza inmersivas

// Variables globales para la gestión de efectos
let beautyAnimationFrame = null;
let sparkleParticles = [];
let isReducedMotion = false;

// Configuración de la experiencia de belleza
const BeautyConfig = {
    sparkleCount: 25,
    particleLifetime: 3000,
    cursorTrailLength: 12,
    interactionRadius: 150,
    eleganceMode: true,
    glowIntensity: 0.8,
    animationSpeed: 0.015
};

/**
 * Detecta preferencias de movimiento reducido
 */
function detectMotionPreferences() {
    isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (isReducedMotion) {
        console.log('Modo de movimiento reducido activado - Limitando animaciones');
        BeautyConfig.sparkleCount = 5;
        BeautyConfig.animationSpeed = 0.005;
    }
}

/**
 * Sistema de partículas elegante para el fondo
 */
class ElegantParticleSystem {
    constructor() {
        this.particles = [];
        this.container = null;
        this.isActive = false;
    }

    init() {
        this.container = document.querySelector('.beauty-background');
        if (!this.container) return;

        this.createContainer();
        this.generateParticles();
        this.isActive = true;
        this.animate();
        
        console.log(`Sistema de partículas elegante iniciado con ${BeautyConfig.sparkleCount} elementos`);
    }

    createContainer() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'elegant-particles';
        particleContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            overflow: hidden;
            z-index: 1;
        `;
        this.container.appendChild(particleContainer);
        this.container = particleContainer;
    }

    generateParticles() {
        const beautyIcons = ['✨', '💎', '🌸', '⭐', '💫', '🌟', '💐', '🦋'];
        
        for (let i = 0; i < BeautyConfig.sparkleCount; i++) {
            this.createParticle(beautyIcons);
        }
    }

    createParticle(iconArray) {
        const particle = document.createElement('div');
        const icon = iconArray[Math.floor(Math.random() * iconArray.length)];
        
        const size = Math.random() * 12 + 8;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * -10;

        particle.textContent = icon;
        particle.className = 'elegant-particle';
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            font-size: ${size}px;
            opacity: ${Math.random() * 0.4 + 0.2};
            pointer-events: none;
            user-select: none;
            animation: elegant-float ${duration}s ease-in-out infinite;
            animation-delay: ${delay}s;
            filter: drop-shadow(0 0 ${size/2}px rgba(232, 180, 184, 0.6));
            z-index: 1;
        `;

        this.container.appendChild(particle);
        
        this.particles.push({
            element: particle,
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.3,
            life: 0,
            maxLife: duration * 1000
        });
    }

    animate() {
        if (!this.isActive) return;

        this.particles.forEach((particle, index) => {
            if (particle.life > particle.maxLife) {
                // Regenerar partícula
                particle.x = Math.random() * window.innerWidth;
                particle.y = Math.random() * window.innerHeight;
                particle.life = 0;
                particle.element.style.left = particle.x + 'px';
                particle.element.style.top = particle.y + 'px';
            }
            
            particle.life += 16; // ~60fps
        });

        beautyAnimationFrame = requestAnimationFrame(() => this.animate());
    }

    destroy() {
        this.isActive = false;
        if (beautyAnimationFrame) {
            cancelAnimationFrame(beautyAnimationFrame);
        }
        if (this.container && this.container.parentNode) {
            this.container.parentNode.removeChild(this.container);
        }
        this.particles = [];
    }
}

/**
 * Efectos de interacción elegantes
 */
class BeautyInteractions {
    constructor() {
        this.activeElements = new Set();
        this.glowEffects = new Map();
    }

    init() {
        this.setupServiceIcons();
        this.setupCardHovers();
        this.setupButtonEffects();
        this.setupScrollAnimations();
        
        console.log('Interacciones de belleza inicializadas');
    }

    setupServiceIcons() {
        const serviceIcons = document.querySelectorAll('.service-icon');
        
        serviceIcons.forEach((icon, index) => {
            // Animación de entrada escalonada
            icon.style.opacity = '0';
            icon.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                icon.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                icon.style.opacity = '1';
                icon.style.transform = 'translateY(0)';
            }, index * 200 + 500);

            // Efectos hover sofisticados
            icon.addEventListener('mouseenter', (e) => this.createServiceGlow(e.target));
            icon.addEventListener('mouseleave', (e) => this.removeServiceGlow(e.target));
            icon.addEventListener('click', (e) => this.serviceIconClick(e.target));
        });
    }

    createServiceGlow(element) {
        const glowId = 'glow-' + Date.now();
        const glow = document.createElement('div');
        
        glow.id = glowId;
        glow.className = 'service-glow-effect';
        glow.style.cssText = `
            position: absolute;
            inset: -10px;
            border-radius: 50%;
            background: radial-gradient(circle, rgba(232, 180, 184, 0.3) 0%, transparent 70%);
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.4s ease;
            z-index: -1;
        `;

        element.style.position = 'relative';
        element.appendChild(glow);
        
        // Activar glow
        setTimeout(() => {
            glow.style.opacity = '1';
        }, 10);
        
        this.glowEffects.set(element, glow);
        
        // Crear partículas de glamour
        this.createGlamourParticles(element);
    }

    removeServiceGlow(element) {
        const glow = this.glowEffects.get(element);
        if (glow) {
            glow.style.opacity = '0';
            setTimeout(() => {
                if (glow.parentNode) {
                    glow.parentNode.removeChild(glow);
                }
            }, 400);
            this.glowEffects.delete(element);
        }
    }

    createGlamourParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const glamourIcons = ['✨', '💫', '⭐', '🌟'];
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            const icon = glamourIcons[Math.floor(Math.random() * glamourIcons.length)];
            
            particle.textContent = icon;
            particle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                font-size: ${Math.random() * 8 + 12}px;
                pointer-events: none;
                z-index: 9998;
                transform: translate(-50%, -50%);
                opacity: 0.8;
            `;
            
            document.body.appendChild(particle);
            
            // Animación de dispersión elegante
            const angle = (i / 6) * Math.PI * 2;
            const distance = 40 + Math.random() * 20;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            particle.animate([
                {
                    left: centerX + 'px',
                    top: centerY + 'px',
                    opacity: 0.8,
                    transform: 'translate(-50%, -50%) scale(0.3) rotate(0deg)'
                },
                {
                    left: endX + 'px',
                    top: endY + 'px',
                    opacity: 0,
                    transform: 'translate(-50%, -50%) scale(1.2) rotate(180deg)'
                }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            };
        }
    }

    serviceIconClick(element) {
        const service = element.dataset.service;
        
        // Efecto de pulso elegante
        element.style.transform = 'scale(0.95)';
        setTimeout(() => {
            element.style.transform = '';
        }, 150);
        
        // Crear explosion de belleza
        this.createBeautyExplosion(element);
        
        console.log(`Servicio seleccionado: ${service}`);
    }

    createBeautyExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const explosionIcons = ['💎', '🌸', '✨', '💫', '🌟', '⭐', '💐'];
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            const icon = explosionIcons[Math.floor(Math.random() * explosionIcons.length)];
            
            particle.textContent = icon;
            particle.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                font-size: ${Math.random() * 10 + 14}px;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
                opacity: 0.9;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (i / 12) * Math.PI * 2;
            const velocity = 80 + Math.random() * 40;
            const endX = centerX + Math.cos(angle) * velocity;
            const endY = centerY + Math.sin(angle) * velocity;
            
            particle.animate([
                {
                    left: centerX + 'px',
                    top: centerY + 'px',
                    opacity: 0.9,
                    transform: 'translate(-50%, -50%) scale(0.3) rotate(0deg)'
                },
                {
                    left: endX + 'px',
                    top: endY + 'px',
                    opacity: 0,
                    transform: 'translate(-50%, -50%) scale(1.5) rotate(360deg)'
                }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            };
        }
    }

    setupCardHovers() {
        const beautyCard = document.querySelector('.beauty-card');
        if (!beautyCard) return;

        beautyCard.addEventListener('mouseenter', () => {
            this.createCardAura(beautyCard);
        });

        beautyCard.addEventListener('mouseleave', () => {
            this.removeCardAura(beautyCard);
        });
    }

    createCardAura(card) {
        const aura = document.createElement('div');
        aura.className = 'card-aura';
        aura.style.cssText = `
            position: absolute;
            inset: -20px;
            border-radius: 40px;
            background: linear-gradient(45deg, 
                rgba(232, 180, 184, 0.1) 0%, 
                rgba(212, 175, 55, 0.1) 50%, 
                rgba(232, 180, 184, 0.1) 100%);
            opacity: 0;
            transition: opacity 0.5s ease;
            pointer-events: none;
            z-index: -1;
            animation: aura-pulse 3s ease-in-out infinite;
        `;

        card.style.position = 'relative';
        card.appendChild(aura);

        setTimeout(() => {
            aura.style.opacity = '1';
        }, 10);
    }

    removeCardAura(card) {
        const aura = card.querySelector('.card-aura');
        if (aura) {
            aura.style.opacity = '0';
            setTimeout(() => {
                if (aura.parentNode) {
                    aura.parentNode.removeChild(aura);
                }
            }, 500);
        }
    }

    setupButtonEffects() {
        const beautyButtons = document.querySelectorAll('.beauty-btn');
        
        beautyButtons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.createButtonSparkles(button);
            });
            
            button.addEventListener('click', (e) => {
                this.createButtonRipple(e, button);
            });
        });
    }

    createButtonSparkles(button) {
        const sparkleContainer = document.createElement('div');
        sparkleContainer.className = 'button-sparkles';
        sparkleContainer.style.cssText = `
            position: absolute;
            inset: 0;
            pointer-events: none;
            overflow: hidden;
            border-radius: inherit;
            z-index: 1;
        `;

        button.style.position = 'relative';
        button.appendChild(sparkleContainer);

        const sparkleCount = 8;
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                this.createSingleSparkle(sparkleContainer);
            }, i * 100);
        }

        // Limpiar después de la animación
        setTimeout(() => {
            if (sparkleContainer.parentNode) {
                sparkleContainer.parentNode.removeChild(sparkleContainer);
            }
        }, 2000);
    }

    createSingleSparkle(container) {
        const sparkle = document.createElement('div');
        sparkle.textContent = Math.random() > 0.5 ? '✨' : '⭐';
        sparkle.style.cssText = `
            position: absolute;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            font-size: ${Math.random() * 8 + 8}px;
            opacity: 0.8;
            animation: sparkle-rise 1.5s ease-out forwards;
            pointer-events: none;
        `;

        container.appendChild(sparkle);

        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 1500);
    }

    createButtonRipple(event, button) {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: 4px;
            height: 4px;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: translate(-50%, -50%);
            animation: button-ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 2;
        `;

        button.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '50px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos para animar
        const elementsToObserve = document.querySelectorAll(
            '.beauty-card, .cta-section, .study-areas, .course-highlights'
        );

        elementsToObserve.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(40px)';
            observer.observe(el);
        });
    }

    animateElement(element) {
        element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';

        // Crear partículas de entrada
        this.createEntryParticles(element);
    }

    createEntryParticles(element) {
        const rect = element.getBoundingClientRect();
        const particles = ['✨', '💫', '🌟'];
        
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            const icon = particles[Math.floor(Math.random() * particles.length)];
            
            particle.textContent = icon;
            particle.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + rect.height}px;
                font-size: ${Math.random() * 6 + 10}px;
                pointer-events: none;
                z-index: 9997;
                opacity: 0.7;
                animation: entry-sparkle 2s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
    }
}

/**
 * Gestor de experiencia de belleza responsiva
 */
class ResponsiveBeautyManager {
    constructor() {
        this.currentBreakpoint = this.getCurrentBreakpoint();
        this.touchDevice = 'ontouchstart' in window;
    }

    init() {
        this.setupResponsiveHandlers();
        this.adaptToDevice();
        
        window.addEventListener('resize', this.debounce(() => {
            this.handleResize();
        }, 250));
    }

    getCurrentBreakpoint() {
        const width = window.innerWidth;
        if (width <= 480) return 'mobile-small';
        if (width <= 768) return 'mobile';
        if (width <= 1024) return 'tablet';
        return 'desktop';
    }

    adaptToDevice() {
        if (this.touchDevice) {
            document.body.classList.add('touch-device');
            this.setupTouchEnhancements();
        } else {
            document.body.classList.add('mouse-device');
            this.setupMouseEnhancements();
        }
    }

    setupTouchEnhancements() {
        const serviceIcons = document.querySelectorAll('.service-icon');
        serviceIcons.forEach(icon => {
            icon.addEventListener('touchstart', (e) => {
                e.target.style.transform = 'scale(0.95)';
            });
            
            icon.addEventListener('touchend', (e) => {
                setTimeout(() => {
                    e.target.style.transform = '';
                }, 150);
            });
        });
    }

    setupMouseEnhancements() {
        // Cursor personalizado para dispositivos con mouse
        this.createCustomCursor();
    }

    createCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'beauty-cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid rgba(232, 180, 184, 0.8);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.15s ease;
            opacity: 0;
            backdrop-filter: blur(2px);
        `;

        document.body.appendChild(cursor);

        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursor.style.opacity = '1';
        });

        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });

        // Animación suave del cursor
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Efectos especiales en hover
        const interactiveElements = document.querySelectorAll(
            '.beauty-btn, .service-icon, .area-item, .beauty-card'
        );

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(2)';
                cursor.style.borderColor = 'rgba(212, 175, 55, 0.9)';
                cursor.innerHTML = '✨';
                cursor.style.fontSize = '8px';
                cursor.style.display = 'flex';
                cursor.style.alignItems = 'center';
                cursor.style.justifyContent = 'center';
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
                cursor.style.borderColor = 'rgba(232, 180, 184, 0.8)';
                cursor.innerHTML = '';
            });
        });
    }

    setupResponsiveHandlers() {
        // Ajustes específicos por breakpoint
        this.optimizeForBreakpoint(this.currentBreakpoint);
    }

    optimizeForBreakpoint(breakpoint) {
        const root = document.documentElement;
        
        switch(breakpoint) {
            case 'mobile-small':
                BeautyConfig.sparkleCount = Math.max(5, BeautyConfig.sparkleCount);
                break;
            case 'mobile':
                BeautyConfig.sparkleCount = Math.max(10, BeautyConfig.sparkleCount);
                break;
            case 'tablet':
                BeautyConfig.sparkleCount = Math.max(15, BeautyConfig.sparkleCount);
                break;
            default: // desktop
                BeautyConfig.sparkleCount = 25;
        }
    }

    handleResize() {
        const newBreakpoint = this.getCurrentBreakpoint();
        
        if (newBreakpoint !== this.currentBreakpoint) {
            this.currentBreakpoint = newBreakpoint;
            this.optimizeForBreakpoint(newBreakpoint);
            
            // Reinicializar sistema de partículas si es necesario
            if (window.elegantParticles) {
                window.elegantParticles.destroy();
                setTimeout(() => {
                    window.elegantParticles.init();
                }, 100);
            }
        }
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
}

/**
 * Función principal de inicialización
 */
function initBeautyExperience() {
    try {
        console.log('Iniciando experiencia de belleza UTU...');
        
        // Detectar preferencias del usuario
        detectMotionPreferences();
        
        // Inicializar sistemas principales
        window.elegantParticles = new ElegantParticleSystem();
        window.beautyInteractions = new BeautyInteractions();
        window.responsiveManager = new ResponsiveBeautyManager();
        
        // Solo inicializar partículas si no hay preferencia de movimiento reducido
        if (!isReducedMotion) {
            window.elegantParticles.init();
        }
        
        window.beautyInteractions.init();
        window.responsiveManager.init();
        
        // Agregar estilos de animación dinámicos
        addDynamicStyles();
        
        console.log('Experiencia de belleza inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando experiencia de belleza:', error);
    }
}

/**
 * Agregar estilos CSS dinámicos para las animaciones
 */
function addDynamicStyles() {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = `
        @keyframes elegant-float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
            25% { transform: translateY(-15px) rotate(90deg); opacity: 0.7; }
            50% { transform: translateY(-10px) rotate(180deg); opacity: 0.5; }
            75% { transform: translateY(-20px) rotate(270deg); opacity: 0.8; }
        }
        
        @keyframes aura-pulse {
            0%, 100% { transform: scale(1); opacity: 0.3; }
            50% { transform: scale(1.05); opacity: 0.6; }
        }
        
        @keyframes sparkle-rise {
            0% { transform: translateY(0px) scale(0.3); opacity: 0.8; }
            100% { transform: translateY(-30px) scale(1.2); opacity: 0; }
        }
        
        @keyframes button-ripple {
            0% { width: 4px; height: 4px; opacity: 0.8; }
            100% { width: 100px; height: 100px; opacity: 0; }
        }
        
        @keyframes entry-sparkle {
            0% { transform: translateY(0px) scale(0.5); opacity: 0.7; }
            100% { transform: translateY(-50px) scale(1.5); opacity: 0; }
        }
        
        .touch-device .beauty-btn:active {
            transform: scale(0.95) !important;
        }
        
        .mouse-device body {
            cursor: none;
        }
        
        .beauty-cursor {
            mix-blend-mode: difference;
        }
        
        @media (prefers-reduced-motion: reduce) {
            .elegant-particle,
            .card-aura,
            .button-sparkles {
                display: none !important;
            }
        }
    `;
    document.head.appendChild(styleSheet);
}

/**
 * Función de limpieza para evitar memory leaks
 */
function cleanupBeautyExperience() {
    if (window.elegantParticles) {
        window.elegantParticles.destroy();
    }
    
    if (beautyAnimationFrame) {
        cancelAnimationFrame(beautyAnimationFrame);
    }
    
    // Limpiar elementos creados dinámicamente
    const dynamicElements = document.querySelectorAll(
        '.elegant-particle, .service-glow-effect, .card-aura, .button-sparkles, .beauty-cursor'
    );
    
    dynamicElements.forEach(el => {
        if (el.parentNode) {
            el.parentNode.removeChild(el);
        }
    });
    
    console.log('Recursos de belleza limpiados');
}

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    // Integración con el sistema de partículas centralizado si existe
    if (window.ParticulasCursorUTU) {
        ParticulasCursorUTU.init('belleza');
    }
    
    // Retraso para permitir que otros scripts se carguen
    setTimeout(initBeautyExperience, 300);
});

// Limpieza al cambiar de página
window.addEventListener('beforeunload', cleanupBeautyExperience);

// Manejo de cambios de tema
document.addEventListener('themeChange', function(e) {
    const isDark = e.detail.theme === 'oscuro';
    
    if (isDark) {
        BeautyConfig.glowIntensity = 0.6;
    } else {
        BeautyConfig.glowIntensity = 0.8;
    }
    
    console.log(`Tema cambiado a: ${e.detail.theme}`);
});

// Exponer utilidades para testing/debugging
if (typeof window !== 'undefined') {
    window.beautyUtils = {
        config: BeautyConfig,
        reinit: initBeautyExperience,
        cleanup: cleanupBeautyExperience,
        createSparkles: (element) => {
            if (window.beautyInteractions) {
                window.beautyInteractions.createGlamourParticles(element);
            }
        }
    };
}