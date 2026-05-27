/**
 * Curso de Robótica - JavaScript Optimizado
 * Manejo de animaciones y efectos interactivos para la página del curso
 */

class RoboticsPageController {
    constructor() {
        this.animatedElements = new Set();
        this.observerOptions = {
            root: null,
            rootMargin: '-10% 0px -10% 0px',
            threshold: [0, 0.1, 0.5, 1]
        };
        this.isAnimating = false;
        this.resizeTimeout = null;
        this.animationFrameId = null;
        this.ledSequenceInterval = null;
        this.robotBreathingInterval = null;
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupInteractiveElements();
        this.setupRobotAnimations();
        this.setupEventListeners();
        this.initializeFloatingElements();
        this.setupSmoothScrolling();
        
        // Inicializar animaciones una vez que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.startInitialAnimations();
            });
        } else {
            this.startInitialAnimations();
        }
        
        console.log('🤖 Robótica Page Controller inicializado con optimizaciones');
    }

    /**
     * Configurar smooth scrolling para CTAs
     */
    setupSmoothScrolling() {
        const ctaButtons = document.querySelectorAll('a[href^="#"]');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = button.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Añadir efecto visual al target
                    this.highlightSection(targetElement);
                }
            });
        });
    }

    /**
     * Destacar sección objetivo
     */
    highlightSection(element) {
        element.style.transform = 'scale(1.02)';
        element.style.transition = 'transform 0.3s ease-out';
        
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 300);
    }

    /**
     * Configurar Intersection Observer para animaciones de scroll
     */
    setupIntersectionObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                    this.animateElement(entry.target);
                }
            });
        }, this.observerOptions);

        // Observar elementos animables
        const animatableElements = document.querySelectorAll('[data-animate]');
        animatableElements.forEach(element => {
            this.observer.observe(element);
        });
    }

    /**
     * Configurar animaciones de scroll optimizadas
     */
    setupScrollAnimations() {
        let ticking = false;
        let lastScrollY = window.pageYOffset;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                this.animationFrameId = requestAnimationFrame(() => {
                    this.handleScrollAnimations(lastScrollY);
                    lastScrollY = window.pageYOffset;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /**
     * Manejar animaciones durante el scroll (optimizado)
     */
    handleScrollAnimations(lastScrollY) {
        const scrolled = window.pageYOffset;
        const scrollDelta = scrolled - lastScrollY;
        
        // Solo animar si hay cambio significativo
        if (Math.abs(scrollDelta) < 1) return;
        
        // Parallax optimizado para elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-elements > *');
        floatingElements.forEach((element, index) => {
            const speed = 0.3 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });

        // Efecto de movimiento sutil en el robot display
        const robotDisplay = document.querySelector('.robot-display');
        if (robotDisplay && this.isElementInViewport(robotDisplay)) {
            const movement = Math.sin(scrolled * 0.002) * 8;
            robotDisplay.style.transform = `translateY(${movement}px)`;
        }
    }

    /**
     * Verificar si elemento está en viewport
     */
    isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    /**
     * Animar elemento cuando entra en viewport (optimizado)
     */
    animateElement(element) {
        if (this.animatedElements.has(element)) return;
        
        this.animatedElements.add(element);
        
        const animationType = element.dataset.animate;
        
        // Usar requestAnimationFrame para animaciones suaves
        requestAnimationFrame(() => {
            switch (animationType) {
                case 'card':
                    this.animateCard(element);
                    break;
                case 'hero':
                    this.animateHero(element);
                    break;
                default:
                    element.classList.add('animate');
            }
        });
    }

    /**
     * Animar tarjetas del curriculum (optimizado)
     */
    animateCard(card) {
        // Agregar clase animate con delay
        setTimeout(() => {
            card.classList.add('animate');
        }, 100);
        
        // Animar elementos internos con delay escalonado
        const subjects = card.querySelectorAll('.subject-item');
        subjects.forEach((subject, index) => {
            // Pre-configurar estado inicial
            subject.style.opacity = '0';
            subject.style.transform = 'translateX(-15px)';
            subject.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            
            setTimeout(() => {
                subject.style.opacity = '1';
                subject.style.transform = 'translateX(0)';
            }, 200 + (index * 80));
        });

        // Efecto de celebración para tarjetas importantes (optimizado)
        if (card.classList.contains('first-year') || card.classList.contains('second-year')) {
            setTimeout(() => {
                this.createCelebrationEffect(card);
            }, 600);
        }
    }

    /**
     * Crear efecto de celebración optimizado
     */
    createCelebrationEffect(element) {
        const particles = [];
        const colors = ['#2563eb', '#0ea5e9', '#06b6d4', '#10b981', '#f59e0b'];
        const particleCount = window.innerWidth < 768 ? 8 : 12; // Menos partículas en móvil
        
        for (let i = 0; i < particleCount; i++) {
            const particle = this.createParticle(colors, element, i, particleCount);
            particles.push(particle);
        }
        
        // Limpiar partículas de forma eficiente
        setTimeout(() => {
            particles.forEach(particle => {
                if (particle && particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            });
        }, 1200);
    }

    /**
     * Crear partícula individual optimizada
     */
    createParticle(colors, element, index, total) {
        const particle = document.createElement('div');
        particle.className = 'celebration-particle';
        
        const color = colors[Math.floor(Math.random() * colors.length)];
        const rect = element.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            left: ${startX}px;
            top: ${startY}px;
            will-change: transform, opacity;
        `;
        
        document.body.appendChild(particle);
        
        // Animar partícula con propiedades CSS optimizadas
        const angle = (index / total) * Math.PI * 2;
        const velocity = 80 + Math.random() * 40;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        this.animateParticleOptimized(particle, vx, vy);
        
        return particle;
    }

    /**
     * Animar partícula con optimizaciones de performance
     */
    animateParticleOptimized(particle, vx, vy) {
        let x = 0;
        let y = 0;
        const gravity = 0.8;
        const friction = 0.94;
        let velocityX = vx;
        let velocityY = vy;
        let frame = 0;
        const maxFrames = 60; // Limitar frames
        
        const animate = () => {
            if (frame >= maxFrames) return;
            
            velocityY += gravity;
            velocityX *= friction;
            velocityY *= friction;
            
            x += velocityX * 0.016; // Normalizar por 60fps
            y += velocityY * 0.016;
            
            const opacity = Math.max(0, 1 - (frame / maxFrames));
            
            particle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            particle.style.opacity = opacity;
            
            frame++;
            
            if (opacity > 0.1 && (Math.abs(velocityX) > 0.5 || Math.abs(velocityY) > 0.5)) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    }

    /**
     * Configurar elementos interactivos mejorados
     */
    setupInteractiveElements() {
        // Botones con efecto de ondas optimizado
        const buttons = document.querySelectorAll('.robotics-btn');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.createRippleEffectOptimized(e);
            });
            
            // Efecto hover mejorado con debounce
            let hoverTimeout;
            button.addEventListener('mouseenter', () => {
                clearTimeout(hoverTimeout);
                button.style.transform = 'translateY(-2px) scale(1.03)';
            });
            
            button.addEventListener('mouseleave', () => {
                hoverTimeout = setTimeout(() => {
                    button.style.transform = 'translateY(0) scale(1)';
                }, 50);
            });
        });

        // Tarjetas interactivas optimizadas
        const cards = document.querySelectorAll('.year-card, .feature-card');
        cards.forEach(card => {
            let isHovering = false;
            
            card.addEventListener('mouseenter', () => {
                isHovering = true;
                requestAnimationFrame(() => {
                    if (isHovering) this.enhanceCardHover(card);
                });
            });
            
            card.addEventListener('mouseleave', () => {
                isHovering = false;
                requestAnimationFrame(() => {
                    this.resetCardHover(card);
                });
            });
        });
    }

    /**
     * Crear efecto de ondas optimizado
     */
    createRippleEffectOptimized(event) {
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 0.8;
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple-optimized 0.5s ease-out;
            pointer-events: none;
            will-change: transform;
        `;
        
        button.appendChild(ripple);
        
        // Crear animación CSS optimizada si no existe
        this.ensureRippleAnimation();
        
        setTimeout(() => {
            if (ripple && ripple.parentNode) {
                ripple.remove();
            }
        }, 500);
    }

    /**
     * Asegurar que la animación ripple esté definida
     */
    ensureRippleAnimation() {
        if (!document.querySelector('#ripple-animation-optimized')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation-optimized';
            style.textContent = `
                @keyframes ripple-optimized {
                    to {
                        transform: scale(3);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Mejorar hover de tarjetas (optimizado)
     */
    enhanceCardHover(card) {
        const subjects = card.querySelectorAll('.subject-item');
        subjects.forEach((subject, index) => {
            setTimeout(() => {
                subject.style.transform = 'translateX(10px)';
                subject.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
            }, index * 30);
        });
    }

    /**
     * Resetear hover de tarjetas
     */
    resetCardHover(card) {
        const subjects = card.querySelectorAll('.subject-item');
        subjects.forEach(subject => {
            subject.style.transform = 'translateX(0)';
            subject.style.boxShadow = '';
        });
    }

    /**
     * Configurar animaciones del robot optimizadas
     */
    setupRobotAnimations() {
        const robotBody = document.querySelector('.robot-body');
        const statusLights = document.querySelectorAll('.led');
        
        if (robotBody) {
            // La animación CSS se encarga del breathing effect
            // Sincronizar con las luces LED
            this.syncRobotAnimations(statusLights);
        }
        
        // Secuencia de luces LED optimizada
        if (statusLights.length > 0) {
            this.startLEDSequence(statusLights);
        }
    }

    /**
     * Sincronizar animaciones del robot
     */
    syncRobotAnimations(leds) {
        // Crear un patrón más natural
        this.robotBreathingInterval = setInterval(() => {
            // Efecto sutil de "parpadeo" sincronizado
            leds.forEach((led, index) => {
                setTimeout(() => {
                    led.style.animationDuration = (1.2 + Math.random() * 0.8) + 's';
                }, index * 200);
            });
        }, 4000); // Sincronizado con la animación CSS de breathing
    }

    /**
     * Iniciar secuencia de LEDs optimizada
     */
    startLEDSequence(leds) {
        let currentIndex = 0;
        
        this.ledSequenceInterval = setInterval(() => {
            // Apagar todos los LEDs de forma más eficiente
            leds.forEach(led => led.classList.remove('active'));
            
            // Encender LED actual con transición suave
            leds[currentIndex].classList.add('active');
            
            // Avanzar al siguiente LED
            currentIndex = (currentIndex + 1) % leds.length;
        }, 1200); // Ligeramente más rápido y sincronizado
    }

    /**
     * Inicializar elementos flotantes optimizado
     */
    initializeFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-elements > *');
        
        floatingElements.forEach((element, index) => {
            // Posición inicial más natural
            const randomTop = 10 + (Math.random() * 60);
            const randomLeft = 5 + (Math.random() * 90);
            
            element.style.top = randomTop + '%';
            element.style.left = randomLeft + '%';
            element.style.animationDelay = (index * 0.6) + 's';
            
            // Optimización de performance
            element.style.willChange = 'transform';
        });
    }

    /**
     * Configurar event listeners optimizados
     */
    setupEventListeners() {
        // Redimensionamiento de ventana con throttle
        let resizeThrottle = false;
        window.addEventListener('resize', () => {
            if (!resizeThrottle) {
                requestAnimationFrame(() => {
                    this.handleResize();
                    resizeThrottle = false;
                });
                resizeThrottle = true;
            }
        });

        // Visibilidad de la página para optimización
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimations();
            } else {
                this.resumeAnimations();
            }
        });

        // Optimización para dispositivos con batería baja
        if ('getBattery' in navigator) {
            navigator.getBattery().then(battery => {
                if (battery.level < 0.2) {
                    this.enableLowPowerMode();
                }
            });
        }
    }

    /**
     * Habilitar modo de bajo consumo
     */
    enableLowPowerMode() {
        // Reducir animaciones complejas
        const complexAnimations = document.querySelectorAll('.floating-elements > *');
        complexAnimations.forEach(el => {
            el.style.animation = 'none';
        });
        
        console.log('🔋 Modo de bajo consumo habilitado');
    }

    /**
     * Manejar redimensionamiento optimizado
     */
    handleResize() {
        // Recalcular solo si es necesario
        const newWidth = window.innerWidth;
        if (this.lastWidth && Math.abs(this.lastWidth - newWidth) < 50) return;
        
        this.lastWidth = newWidth;
        
        // Recalcular posiciones de elementos flotantes
        this.initializeFloatingElements();
        
        // Reconfigurar observer
        if (this.observer) {
            this.observer.disconnect();
            // Delay para evitar múltiples reconfiguraciónes
            clearTimeout(this.resizeTimeout);
            this.resizeTimeout = setTimeout(() => {
                this.setupIntersectionObserver();
            }, 250);
        }
    }

    /**
     * Pausar animaciones (optimización de rendimiento)
     */
    pauseAnimations() {
        if (this.ledSequenceInterval) {
            clearInterval(this.ledSequenceInterval);
        }
        if (this.robotBreathingInterval) {
            clearInterval(this.robotBreathingInterval);
        }
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Pausar animaciones CSS
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'paused';
        });
    }

    /**
     * Reanudar animaciones
     */
    resumeAnimations() {
        // Reanudar animaciones CSS
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(element => {
            element.style.animationPlayState = 'running';
        });
        
        // Reiniciar intervalos si es necesario
        const statusLights = document.querySelectorAll('.led');
        if (statusLights.length > 0 && !this.ledSequenceInterval) {
            this.startLEDSequence(statusLights);
        }
        
        const robotBody = document.querySelector('.robot-body');
        if (robotBody && !this.robotBreathingInterval) {
            this.syncRobotAnimations(statusLights);
        }
    }

    /**
     * Iniciar animaciones iniciales optimizadas
     */
    startInitialAnimations() {
        const elements = [
            { selector: '.hero-title', delay: 200 },
            { selector: '.hero-description', delay: 400 },
            { selector: '.hero-buttons .robotics-btn', delay: 600, stagger: 100 }
        ];

        elements.forEach(({ selector, delay, stagger = 0 }) => {
            const elementNodes = document.querySelectorAll(selector);
            
            elementNodes.forEach((element, index) => {
                // Estado inicial
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                
                // Animación con delay
                setTimeout(() => {
                    element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay + (index * stagger));
            });
        });
    }

    /**
     * Optimización de performance usando Intersection Observer para pausar animaciones fuera de viewport
     */
    setupPerformanceOptimization() {
        const performanceObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const element = entry.target;
                if (entry.isIntersecting) {
                    // Reanudar animaciones
                    element.style.animationPlayState = 'running';
                } else {
                    // Pausar animaciones fuera de viewport
                    element.style.animationPlayState = 'paused';
                }
            });
        }, { rootMargin: '50px' });

        // Observar elementos con animaciones costosas
        const expensiveAnimations = document.querySelectorAll('.floating-elements > *, .robot-body');
        expensiveAnimations.forEach(element => {
            performanceObserver.observe(element);
        });
    }

    /**
     * Detectar preferencias de movimiento reducido
     */
    respectMotionPreferences() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            // Desactivar animaciones complejas
            const style = document.createElement('style');
            style.textContent = `
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
            `;
            document.head.appendChild(style);
            console.log('🎯 Modo de movimiento reducido activado');
        }
    }

    /**
     * Función de utilidad para crear elementos de forma eficiente
     */
    createElement(tag, className, styles = {}) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        
        Object.assign(element.style, styles);
        return element;
    }

    /**
     * Throttle function para optimizar eventos frecuentes
     */
    throttle(func, limit) {
        let lastFunc;
        let lastRan;
        return function() {
            const context = this;
            const args = arguments;
            if (!lastRan) {
                func.apply(context, args);
                lastRan = Date.now();
            } else {
                clearTimeout(lastFunc);
                lastFunc = setTimeout(function() {
                    if ((Date.now() - lastRan) >= limit) {
                        func.apply(context, args);
                        lastRan = Date.now();
                    }
                }, limit - (Date.now() - lastRan));
            }
        };
    }

    /**
     * Debounce function para eventos de resize
     */
    debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    /**
     * Limpiar recursos de forma completa
     */
    cleanup() {
        // Limpiar observers
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Limpiar intervalos
        if (this.ledSequenceInterval) {
            clearInterval(this.ledSequenceInterval);
        }
        if (this.robotBreathingInterval) {
            clearInterval(this.robotBreathingInterval);
        }
        
        // Limpiar timeouts
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        // Limpiar animation frames
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Limpiar partículas restantes
        const particles = document.querySelectorAll('.celebration-particle');
        particles.forEach(particle => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        });
        
        // Limpiar event listeners
        window.removeEventListener('scroll', this.throttledScrollHandler);
        window.removeEventListener('resize', this.debouncedResizeHandler);
        
        // Limpiar sets y arrays
        this.animatedElements.clear();
        
        console.log('🧹 Recursos de Robótica Page Controller limpiados completamente');
    }

    /**
     * Inicializar controlador con verificaciones de compatibilidad
     */
    static init() {
        // Verificar soporte para funcionalidades modernas
        if (!('IntersectionObserver' in window)) {
            console.warn('⚠️ IntersectionObserver no soportado, usando fallback');
            // Implementar fallback básico
            return new RoboticsPageControllerFallback();
        }

        if (!('requestAnimationFrame' in window)) {
            console.warn('⚠️ requestAnimationFrame no soportado');
            window.requestAnimationFrame = function(callback) {
                return setTimeout(callback, 16);
            };
        }

        return new RoboticsPageController();
    }
}

/**
 * Clase fallback para navegadores antiguos
 */
class RoboticsPageControllerFallback {
    constructor() {
        this.initBasicAnimations();
    }

    initBasicAnimations() {
        // Implementación básica sin APIs modernas
        const cards = document.querySelectorAll('.year-card, .feature-card');
        cards.forEach(card => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        });
        
        console.log('🔧 Modo compatibilidad activado');
    }

    cleanup() {
        // Cleanup básico
        console.log('🧹 Cleanup básico completado');
    }
}

// Inicializar cuando el DOM esté listo con verificaciones
let roboticsController;

function initializeRoboticsController() {
    try {
        roboticsController = RoboticsPageController.init();
        
        // Configurar optimizaciones adicionales
        if (roboticsController instanceof RoboticsPageController) {
            roboticsController.setupPerformanceOptimization();
            roboticsController.respectMotionPreferences();
        }
        
    } catch (error) {
        console.error('❌ Error al inicializar RoboticsPageController:', error);
        // Fallback silencioso
        roboticsController = new RoboticsPageControllerFallback();
    }
}

// Inicialización con detección de estado del DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeRoboticsController);
} else {
    initializeRoboticsController();
}

// Limpiar al salir de la página
window.addEventListener('beforeunload', () => {
    if (roboticsController && typeof roboticsController.cleanup === 'function') {
        roboticsController.cleanup();
    }
});

// Manejo de errores global
window.addEventListener('error', (event) => {
    if (event.error && event.error.message.includes('robotics')) {
        console.error('🚨 Error en animaciones de robótica:', event.error);
        // Continuar sin animaciones en caso de error crítico
    }
});

// Exportar para uso global si es necesario
if (typeof window !== 'undefined') {
    window.RoboticsPageController = RoboticsPageController;
    window.RoboticsPageControllerFallback = RoboticsPageControllerFallback;
}