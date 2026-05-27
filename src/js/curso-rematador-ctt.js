// Curso Rematador CTT - JavaScript Animations and Interactions
class CursoRematadorAnimations {
    constructor() {
        // Inicializar todas las propiedades primero
        this.animationQueue = [];
        this.isAnimating = false;
        this.observedElements = new Set();
        this.observer = null;
        this.boundHandleResize = null;
        this.boundHandleScrollEffects = null;
        
        // Esperar a que el DOM esté completamente cargado antes de inicializar
        this.initWhenReady();
    }

    // Inicializar cuando esté listo
    initWhenReady() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.init();
                this.setupEventListeners();
            });
        } else {
            this.init();
            this.setupEventListeners();
        }
    }

    // Inicialización principal
    init() {
        try {
            this.setupIntersectionObserver();
            this.initializeAnimations();
            this.createCelebrationEffects();
            this.setupScrollAnimations();
        } catch (error) {
            console.warn('Error initializing animations:', error);
        }
    }

    // Configurar observer para animaciones en scroll
    setupIntersectionObserver() {
        const options = {
            threshold: [0.1, 0.3, 0.5],
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && entry.intersectionRatio > 0.1) {
                    this.handleElementVisible(entry.target);
                }
            });
        }, options);

        // Observar elementos
        this.observeElements();
    }

    // Observar elementos para animaciones
    observeElements() {
        if (!this.observedElements || !this.observer) {
            return;
        }

        const animatableSelectors = [
            '.year-card',
            '.benefit-card',
            '.process-step',
            '.process-arrow',
            '.optional-subjects'
        ];

        animatableSelectors.forEach(selector => {
            try {
                const elements = document.querySelectorAll(selector);
                if (elements && elements.length > 0) {
                    elements.forEach(element => {
                        if (element && !this.observedElements.has(element)) {
                            this.observer.observe(element);
                            this.observedElements.add(element);
                            element.classList.add('loading');
                        }
                    });
                }
            } catch (error) {
                console.warn(`Error observing elements for ${selector}:`, error);
            }
        });
    }

    // Manejar cuando un elemento se vuelve visible
    handleElementVisible(element) {
        if (!element || element.classList.contains('animate')) return;

        element.classList.remove('loading');
        element.classList.add('loaded');

        // Aplicar animación específica según el tipo de elemento
        this.applyElementAnimation(element);
    }

    // Aplicar animación específica a cada elemento
    applyElementAnimation(element) {
        const animationDelay = Math.random() * 200; // Delay aleatorio para efecto escalonado

        setTimeout(() => {
            try {
                if (element.classList.contains('year-card')) {
                    this.animateYearCard(element);
                } else if (element.classList.contains('benefit-card')) {
                    this.animateBenefitCard(element);
                } else if (element.classList.contains('process-step')) {
                    this.animateProcessStep(element);
                } else if (element.classList.contains('process-arrow')) {
                    this.animateProcessArrow(element);
                }

                element.classList.add('animate');
            } catch (error) {
                console.warn('Error applying animation:', error);
            }
        }, animationDelay);
    }

    // Animar tarjetas de año
    animateYearCard(card) {
        if (!card) return;

        const subjects = card.querySelectorAll('.subjects li');
        
        subjects.forEach((subject, index) => {
            setTimeout(() => {
                if (subject) {
                    subject.style.opacity = '0';
                    subject.style.transform = 'translateX(-20px)';
                    
                    setTimeout(() => {
                        subject.style.transition = 'all 0.5s ease';
                        subject.style.opacity = '1';
                        subject.style.transform = 'translateX(0)';
                    }, index * 100);
                }
            }, 300);
        });

        // Efecto especial en hover para la tarjeta
        this.setupCardHoverEffects(card);
    }

    // Animar tarjetas de beneficios
    animateBenefitCard(card) {
        if (!card) return;

        const icon = card.querySelector('.benefit-icon');
        const title = card.querySelector('h3');
        const description = card.querySelector('p');

        // Animación secuencial
        setTimeout(() => {
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
                icon.style.transition = 'transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        }, 200);

        setTimeout(() => {
            if (title) {
                title.style.opacity = '1';
                title.style.transform = 'translateY(0)';
                title.style.transition = 'all 0.6s ease';
            }
        }, 400);

        setTimeout(() => {
            if (description) {
                description.style.opacity = '1';
                description.style.transform = 'translateY(0)';
                description.style.transition = 'all 0.6s ease';
            }
        }, 600);
    }

    // Animar pasos del proceso
    animateProcessStep(step) {
        if (!step) return;

        const number = step.querySelector('.step-number');
        const content = step.querySelector('.step-content');

        // Animación del número con efecto de contador
        if (number) {
            this.animateCounter(number);
        }

        setTimeout(() => {
            if (content) {
                content.style.opacity = '1';
                content.style.transform = 'translateY(0)';
                content.style.transition = 'all 0.6s ease';
            }
        }, 300);
    }

    // Animar flechas del proceso
    animateProcessArrow(arrow) {
        if (arrow) {
            arrow.style.animation = 'pulse 2s infinite';
        }
    }

    // Contador animado para números
    animateCounter(element) {
        if (!element || !element.textContent) return;

        const finalNumber = parseInt(element.textContent);
        if (isNaN(finalNumber)) return;

        let currentNumber = 0;
        const increment = finalNumber / 20;
        const duration = 1000;
        const stepTime = duration / 20;

        const counter = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= finalNumber) {
                element.textContent = finalNumber;
                clearInterval(counter);
            } else {
                element.textContent = Math.floor(currentNumber);
            }
        }, stepTime);
    }

    // Configurar efectos hover para tarjetas
    setupCardHoverEffects(card) {
        if (!card) return;

        card.addEventListener('mouseenter', () => {
            this.createSparkleEffect(card);
            
            // Efecto de brillo en las materias
            const subjects = card.querySelectorAll('.subjects li i');
            subjects.forEach((icon, index) => {
                if (icon) {
                    setTimeout(() => {
                        icon.style.color = 'var(--accent-color)';
                        icon.style.transform = 'scale(1.2)';
                        icon.style.transition = 'all 0.3s ease';
                        icon.style.filter = 'drop-shadow(0 0 8px var(--accent-color))';
                    }, index * 50);
                }
            });
        });

        card.addEventListener('mouseleave', () => {
            const subjects = card.querySelectorAll('.subjects li i');
            subjects.forEach(icon => {
                if (icon) {
                    icon.style.transform = 'scale(1)';
                    icon.style.filter = 'none';
                }
            });
        });
    }

    // Crear efecto de destellos
    createSparkleEffect(element) {
        if (!element) return;

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: absolute;
                    width: 4px;
                    height: 4px;
                    background: var(--accent-color);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                `;
                
                const rect = element.getBoundingClientRect();
                sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
                
                document.body.appendChild(sparkle);
                
                const animation = sparkle.animate([
                    { opacity: 0, transform: 'scale(0) translateY(0)' },
                    { opacity: 1, transform: 'scale(1) translateY(-10px)' },
                    { opacity: 0, transform: 'scale(0) translateY(-20px)' }
                ], {
                    duration: 1000,
                    easing: 'ease-out'
                });

                animation.addEventListener('finish', () => {
                    if (sparkle && sparkle.parentNode) {
                        sparkle.remove();
                    }
                });
            }, i * 100);
        }
    }

    // Efectos de celebración
    createCelebrationEffects() {
        this.setupButtonClickEffects();
        this.setupSuccessAnimations();
    }

    // Efectos de click en botones
    setupButtonClickEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        buttons.forEach(button => {
            if (button) {
                button.addEventListener('click', (e) => {
                    this.createRippleEffect(e, button);
                    this.createSuccessParticles(button);
                });
            }
        });
    }

    // Efecto ripple en botones
    createRippleEffect(event, button) {
        if (!event || !button) return;

        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            pointer-events: none;
            z-index: 1;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        const animation = ripple.animate([
            { transform: 'scale(0)', opacity: 1 },
            { transform: 'scale(1)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        });

        animation.addEventListener('finish', () => {
            if (ripple && ripple.parentNode) {
                ripple.remove();
            }
        });
    }

    // Partículas de éxito
    createSuccessParticles(element) {
        if (!element) return;

        const colors = ['#d4af37', '#f4d03f', '#fbbf24', '#f59e0b'];
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 15;
            const distance = 50 + Math.random() * 50;
            
            const animation = particle.animate([
                {
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });

            animation.addEventListener('finish', () => {
                if (particle && particle.parentNode) {
                    particle.remove();
                }
            });
        }
    }

    // Animaciones de scroll suave
    setupScrollAnimations() {
        // Las animaciones de scroll se configuran en setupEventListeners
    }

    // Efectos de scroll
    handleScrollEffects() {
        try {
            const scrollY = window.scrollY;
            const heroBackground = document.querySelector('.hero-background');
            
            if (heroBackground) {
                const parallaxSpeed = 0.5;
                heroBackground.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
            }

            // Efecto parallax en elementos flotantes
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach((element, index) => {
                if (element) {
                    const speed = 0.2 + (index * 0.1);
                    element.style.transform = `translateY(${scrollY * speed}px)`;
                }
            });
        } catch (error) {
            console.warn('Error in scroll effects:', error);
        }
    }

    // Configurar event listeners
    setupEventListeners() {
        // Crear funciones bound para poder removerlas después
        this.boundHandleResize = this.throttle(() => {
            this.handleResize();
        }, 250);

        this.boundHandleScrollEffects = this.throttle(() => {
            this.handleScrollEffects();
        }, 16); // 60fps

        window.addEventListener('resize', this.boundHandleResize);
        window.addEventListener('scroll', this.boundHandleScrollEffects);

        window.addEventListener('load', () => {
            this.handlePageLoad();
        });

        // Reinicializar animaciones si es necesario
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.reinitializeIfNeeded();
            }
        });
    }

    // Manejar redimensionamiento
    handleResize() {
        try {
            // Reiniciar observer con nuevas dimensiones
            if (this.observer) {
                this.observer.disconnect();
                // Reinicializar el Set de elementos observados
                this.observedElements = new Set();
                this.setupIntersectionObserver();
            }
        } catch (error) {
            console.warn('Error handling resize:', error);
        }
    }

    // Manejar carga de página
    handlePageLoad() {
        try {
            document.body.classList.add('loaded');
            
            // Inicializar animaciones retrasadas
            setTimeout(() => {
                this.initializeDelayedAnimations();
            }, 500);
        } catch (error) {
            console.warn('Error handling page load:', error);
        }
    }

    // Animaciones iniciales
    initializeAnimations() {
        try {
            // Animación de entrada del hero
            const heroContent = document.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.opacity = '0';
                heroContent.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    heroContent.style.transition = 'all 1s ease';
                    heroContent.style.opacity = '1';
                    heroContent.style.transform = 'translateY(0)';
                }, 300);
            }
        } catch (error) {
            console.warn('Error initializing animations:', error);
        }
    }

    // Animaciones retrasadas
    initializeDelayedAnimations() {
        try {
            // Efectos adicionales que se ejecutan después de la carga
            const auctionScene = document.querySelector('.auction-scene');
            if (auctionScene) {
                auctionScene.style.animation = 'pulse 4s ease-in-out infinite';
            }
        } catch (error) {
            console.warn('Error initializing delayed animations:', error);
        }
    }

    // Setup para animaciones de éxito (placeholder)
    setupSuccessAnimations() {
        // Placeholder para animaciones adicionales de éxito
    }

    // Reinicializar si es necesario
    reinitializeIfNeeded() {
        try {
            // Verificar si las animaciones siguen funcionando
            if (!this.observedElements || this.observedElements.size === 0) {
                this.observeElements();
            }
        } catch (error) {
            console.warn('Error reinitializing:', error);
        }
    }

    // Función throttle para optimizar rendimiento
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    // Limpiar recursos
    cleanup() {
        try {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
            
            if (this.observedElements) {
                this.observedElements.clear();
            }
            this.animationQueue = [];
            
            // Remover event listeners usando las referencias guardadas
            if (this.boundHandleScrollEffects) {
                window.removeEventListener('scroll', this.boundHandleScrollEffects);
            }
            if (this.boundHandleResize) {
                window.removeEventListener('resize', this.boundHandleResize);
            }
        } catch (error) {
            console.warn('Error during cleanup:', error);
        }
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    try {
        const cursoRematadorApp = new CursoRematadorAnimations();
        
        // Hacer disponible globalmente para debugging
        window.cursoRematadorApp = cursoRematadorApp;
    } catch (error) {
        console.error('Error initializing Curso Rematador app:', error);
    }
});

// Limpiar recursos al descargar la página
window.addEventListener('beforeunload', () => {
    try {
        if (window.cursoRematadorApp) {
            window.cursoRematadorApp.cleanup();
        }
    } catch (error) {
        console.warn('Error during cleanup on beforeunload:', error);
    }
});