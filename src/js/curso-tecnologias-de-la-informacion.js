/**
 * Bachillerato Tecnológico en Tecnologías de la Información - ANEP
 * Script principal para animaciones y efectos interactivos
 */

class CursoTecnologiasAnimations {
    constructor() {
        this.animatedElements = [];
        this.isInitialized = false;
        this.resizeTimeout = null;
        this.scrollTimeout = null;
        
        // Configuración de animaciones
        this.config = {
            threshold: 0.1,
            rootMargin: '50px',
            animationDelay: 100,
            celebrationDuration: 2000
        };
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        try {
            this.setupObserver();
            this.createFloatingElements();
            this.setupEventListeners();
            this.setupButtonEffects();
            this.initializeAnimations();
            
            this.isInitialized = true;
            console.log('✅ Animaciones de Tecnologías de la Información inicializadas');
        } catch (error) {
            console.error('❌ Error inicializando animaciones:', error);
        }
    }

    /**
     * Configuración del Intersection Observer
     */
    setupObserver() {
        if (!window.IntersectionObserver) {
            // Fallback para navegadores antiguos
            this.fallbackAnimation();
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, {
            threshold: this.config.threshold,
            rootMargin: this.config.rootMargin
        });

        // Observar elementos con atributo data-animate
        const elementsToAnimate = document.querySelectorAll('[data-animate]');
        elementsToAnimate.forEach(element => {
            this.observer.observe(element);
        });
    }

    /**
     * Animar elemento individual
     */
    animateElement(element) {
        if (element.classList.contains('animate')) return;

        // Delay progresivo para elementos hermanos
        const siblings = Array.from(element.parentNode.children);
        const index = siblings.indexOf(element);
        const delay = index * this.config.animationDelay;

        setTimeout(() => {
            element.classList.add('animate');
            this.triggerCelebration(element);
        }, delay);

        // Desconectar observer después de animar
        if (this.observer) {
            this.observer.unobserve(element);
        }
    }

    /**
     * Crear elementos flotantes dinámicos en el hero
     */
    createFloatingElements() {
        const heroBackground = document.querySelector('.hero-background .floating-elements');
        if (!heroBackground) return;

        // Elementos tecnológicos flotantes
        const techElements = ['💻', '🔧', '⚙️', '🌐', '💾', '📡', '🔒', '💡'];
        
        for (let i = 0; i < 8; i++) {
            const element = document.createElement('div');
            element.className = 'floating-tech-element';
            element.textContent = techElements[i % techElements.length];
            
            // Posición aleatoria
            element.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 20}px;
                left: ${Math.random() * 90}%;
                top: ${Math.random() * 90}%;
                animation: float ${Math.random() * 4 + 6}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                opacity: 0.3;
                pointer-events: none;
                z-index: 1;
                filter: drop-shadow(0 0 10px rgba(0, 204, 255, 0.5));
            `;
            
            heroBackground.appendChild(element);
        }
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Redimensionamiento de ventana
        window.addEventListener('resize', () => {
            clearTimeout(this.resizeTimeout);
            this.resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });

        // Scroll suave para botones de navegación
        document.addEventListener('click', (e) => {
            const button = e.target.closest('button');
            if (button && button.textContent.includes('Plan de Estudios')) {
                e.preventDefault();
                this.scrollToSection('.curriculum-section');
            }
        });

        // Efectos de hover para tarjetas
        this.setupCardHoverEffects();
    }

    /**
     * Configurar efectos de botones
     */
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
        
        buttons.forEach(button => {
            // Efecto ripple
            button.addEventListener('click', (e) => {
                createRippleEffect(e, button);
            });

            // Efecto de partículas para botones principales
            if (button.classList.contains('btn-primary')) {
                button.addEventListener('mouseenter', () => {
                    createParticleEffect(button);
                });
            }
        });
    }

    /**
     * Efectos hover para tarjetas
     */
    setupCardHoverEffects() {
        const cards = document.querySelectorAll('.feature-card, .year-card, .skill-category');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.enhanceCardHover(card);
            });

            card.addEventListener('mouseleave', () => {
                this.resetCardHover(card);
            });
        });
    }

    /**
     * Mejorar hover de tarjetas
     */
    enhanceCardHover(card) {
        const icon = card.querySelector('.feature-icon, .subject-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.filter = 'drop-shadow(0 8px 16px rgba(0, 102, 255, 0.4))';
        }

        // Efecto de brillo
        card.style.background = `
            linear-gradient(135deg, 
                rgba(0, 102, 255, 0.05) 0%, 
                transparent 50%, 
                rgba(57, 255, 20, 0.05) 100%
            ), var(--bg-card)
        `;
    }

    /**
     * Resetear hover de tarjetas
     */
    resetCardHover(card) {
        const icon = card.querySelector('.feature-icon, .subject-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
            icon.style.filter = '';
        }
        card.style.background = '';
    }

    /**
     * Trigger de celebración
     */
    triggerCelebration(element) {
        // Solo celebrar elementos importantes
        if (!element.classList.contains('year-card') && 
            !element.classList.contains('cta-content')) return;

        const celebration = document.createElement('div');
        celebration.className = 'celebration-burst';
        celebration.innerHTML = '🎉✨💻🚀';
        celebration.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 2rem;
            animation: celebration 2s ease-out forwards;
            pointer-events: none;
            z-index: 100;
        `;

        // Agregar animación de celebración
        if (!document.querySelector('#celebration-styles')) {
            const style = document.createElement('style');
            style.id = 'celebration-styles';
            style.textContent = `
                @keyframes celebration {
                    0% {
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 1;
                    }
                    50% {
                        transform: translate(-50%, -50%) scale(1.2);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(-50%, -50%) scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        element.style.position = 'relative';
        element.appendChild(celebration);

        setTimeout(() => {
            if (celebration && celebration.parentNode) {
                celebration.parentNode.removeChild(celebration);
            }
        }, this.config.celebrationDuration);
    }

    /**
     * Scroll suave a sección
     */
    scrollToSection(selector) {
        const element = document.querySelector(selector);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    /**
     * Manejo de redimensionamiento
     */
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-tech-element');
        floatingElements.forEach((element, index) => {
            element.style.left = Math.random() * 90 + '%';
            element.style.animationDelay = (Math.random() * 2) + 's';
        });
    }

    /**
     * Fallback para navegadores sin IntersectionObserver
     */
    fallbackAnimation() {
        const elementsToAnimate = document.querySelectorAll('[data-animate]');
        
        const checkVisibility = () => {
            elementsToAnimate.forEach(element => {
                if (isElementInViewport(element) && !element.classList.contains('animate')) {
                    element.classList.add('animate');
                }
            });
        };

        // Check inicial
        checkVisibility();

        // Check en scroll
        window.addEventListener('scroll', () => {
            clearTimeout(this.scrollTimeout);
            this.scrollTimeout = setTimeout(checkVisibility, 10);
        });
    }

    /**
     * Inicializar animaciones específicas
     */
    initializeAnimations() {
        // Animación de typing para el título
        this.initTypingAnimation();
        
        // Contador animado para estadísticas (si las hay)
        this.initCounterAnimations();
        
        // Parallax suave para hero
        this.initParallaxEffect();
    }

    /**
     * Efecto de escritura para título
     */
    initTypingAnimation() {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;

        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.borderRight = '2px solid var(--neon-green)';

        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            } else {
                // Remover cursor después de completar
                setTimeout(() => {
                    heroTitle.style.borderRight = 'none';
                }, 500);
            }
        };

        // Iniciar después de un delay
        setTimeout(typeWriter, 1000);
    }

    /**
     * Animaciones de contador
     */
    initCounterAnimations() {
        const counters = document.querySelectorAll('[data-count]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            // Iniciar cuando el elemento sea visible
            if (this.observer) {
                this.observer.observe(counter);
                counter.addEventListener('animate', updateCounter, { once: true });
            }
        });
    }

    /**
     * Efecto parallax suave
     */
    initParallaxEffect() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        let ticking = false;

        const updateParallax = () => {
            const scrolled = window.pageYOffset;
            const parallax = heroSection.querySelector('.floating-elements');
            
            if (parallax) {
                const yPos = -(scrolled * 0.3);
                parallax.style.transform = `translateY(${yPos}px)`;
            }
            
            ticking = false;
        };

        const requestTick = () => {
            if (!ticking) {
                requestAnimationFrame(updateParallax);
                ticking = true;
            }
        };

        window.addEventListener('scroll', requestTick, { passive: true });
    }

    /**
     * Cleanup de recursos
     */
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }

        clearTimeout(this.resizeTimeout);
        clearTimeout(this.scrollTimeout);

        // Remover event listeners
        window.removeEventListener('resize', this.handleResize);
        
        this.isInitialized = false;
        console.log('🧹 Recursos de animaciones limpiados');
    }
}

// Inicialización automática
let cursoTecnologiasAnimations;

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        cursoTecnologiasAnimations = new CursoTecnologiasAnimations();
    });
} else {
    cursoTecnologiasAnimations = new CursoTecnologiasAnimations();
}

// Cleanup al salir de la página
window.addEventListener('beforeunload', () => {
    if (cursoTecnologiasAnimations) {
        cursoTecnologiasAnimations.destroy();
    }
});

// Exportar para uso externo si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CursoTecnologiasAnimations;
}