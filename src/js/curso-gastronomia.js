// Curso Gastronomía JavaScript - Funcionalidades y Animaciones

class GastronomyEducationalPage {
    constructor() {
        this.observedElements = new Set();
        this.celebrationElements = [];
        this.animationFrame = null;
        this.resizeTimeout = null;
        
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupEventListeners();
        this.initializeAnimations();
        this.setupCelebrationEffects();
        
        // Inicializar cuando el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.onDOMReady());
        } else {
            this.onDOMReady();
        }
    }

    onDOMReady() {
        this.animateInitialElements();
        this.setupScrollAnimations();
        this.optimizeAnimations();
    }

    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: [0.1, 0.3, 0.6]
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target, entry.intersectionRatio);
                }
            });
        }, options);
    }

    setupEventListeners() {
        // Manejo de redimensionamiento de ventana
        window.addEventListener('resize', () => {
            if (this.resizeTimeout) {
                clearTimeout(this.resizeTimeout);
            }
            this.resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });

        // Eventos de interacción con tarjetas
        this.setupCardInteractions();
        
        // Eventos de botones CTA
        this.setupCTAButtons();
        
        // Eventos de scroll suave
        this.setupSmoothScroll();
    }

    setupCardInteractions() {
        const cards = document.querySelectorAll('.curriculum-card, .skill-card');
        
        cards.forEach(card => {
            // Efecto hover mejorado
            card.addEventListener('mouseenter', (e) => {
                this.enhanceCardHover(e.target);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.resetCardHover(e.target);
            });
            
            // Efecto de click con celebración
            card.addEventListener('click', (e) => {
                this.triggerCelebration(e.target);
                this.addRippleEffect(e);
            });
        });
    }

    setupCTAButtons() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.animateButtonClick(e.target);
                this.createButtonRipple(e);
            });
            
            button.addEventListener('mouseenter', () => {
                this.createFloatingElements(button);
            });
        });
    }

    setupSmoothScroll() {
        // Si hay enlaces internos, agregar scroll suave
        const internalLinks = document.querySelectorAll('a[href^="#"]');
        
        internalLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(link.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    setupScrollAnimations() {
        // Elementos que se animarán al hacer scroll
        const animationElements = [
            ...document.querySelectorAll('.curriculum-card'),
            ...document.querySelectorAll('.skill-card'),
            ...document.querySelectorAll('.total-hours-summary'),
            ...document.querySelectorAll('.hero-stats')
        ];

        animationElements.forEach(element => {
            if (!this.observedElements.has(element)) {
                this.observer.observe(element);
                this.observedElements.add(element);
            }
        });
    }

    animateElement(element, ratio) {
        if (element.classList.contains('curriculum-card') || element.classList.contains('skill-card')) {
            const delay = Array.from(element.parentNode.children).indexOf(element) * 100;
            
            setTimeout(() => {
                element.classList.add('animate');
                this.addShimmerEffect(element);
            }, delay);
            
        } else if (element.classList.contains('total-hours-summary')) {
            const summaryCard = element.querySelector('.summary-card');
            if (summaryCard) {
                summaryCard.classList.add('animate');
                this.animateCounter(summaryCard.querySelector('.total-number'), 34, 1500);
            }
            
        } else if (element.classList.contains('hero-stats')) {
            const stats = element.querySelectorAll('.stat-item');
            stats.forEach((stat, index) => {
                setTimeout(() => {
                    stat.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }, index * 150);
            });
        }
    }

    animateCounter(element, finalValue, duration) {
        if (!element) return;
        
        let startValue = 0;
        let startTime = null;
        
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease out)
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (finalValue - startValue) * easeOut);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }

    addShimmerEffect(element) {
        // Crear efecto de brillo sutil
        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        
        const shimmer = document.createElement('div');
        shimmer.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
            pointer-events: none;
            animation: shimmer 2s ease-out;
            z-index: 1;
        `;
        
        element.appendChild(shimmer);
        
        setTimeout(() => {
            shimmer.remove();
        }, 2000);
    }

    enhanceCardHover(card) {
        // Crear partículas flotantes para gastronomía
        const ingredients = ['🍅', '🥕', '🧄', '🥬', '🌶️', '🧅', '🍄', '🥒'];
        const randomIngredient = ingredients[Math.floor(Math.random() * ingredients.length)];
        
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                this.createFloatingIngredient(card, randomIngredient);
            }, i * 100);
        }
        
        // Efecto de elevación suave
        card.style.transform = 'translateY(-12px) scale(1.02)';
        card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
    }

    resetCardHover(card) {
        card.style.transform = '';
        card.style.boxShadow = '';
    }

    createFloatingIngredient(container, ingredient) {
        const particle = document.createElement('div');
        particle.textContent = ingredient;
        particle.style.cssText = `
            position: absolute;
            font-size: 1.2rem;
            pointer-events: none;
            z-index: 10;
            opacity: 0.8;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: floatUp 2s ease-out forwards;
        `;
        
        container.style.position = 'relative';
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }

    triggerCelebration(element) {
        // Efecto de celebración gastronómica
        const celebrationIngredients = ['🎉', '✨', '🍽️', '👨‍🍳', '🥳', '⭐'];
        
        for (let i = 0; i < 12; i++) {
            setTimeout(() => {
                this.createCelebrationParticle(
                    element, 
                    celebrationIngredients[Math.floor(Math.random() * celebrationIngredients.length)]
                );
            }, i * 50);
        }
        
        // Efecto de pulso
        element.style.animation = 'celebrationPulse 0.6s ease-out';
        setTimeout(() => {
            element.style.animation = '';
        }, 600);
    }

    createCelebrationParticle(container, content) {
        const particle = document.createElement('div');
        particle.textContent = content;
        
        const rect = container.getBoundingClientRect();
        const startX = rect.left + rect.width / 2;
        const startY = rect.top + rect.height / 2;
        
        particle.style.cssText = `
            position: fixed;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 1000;
            left: ${startX}px;
            top: ${startY}px;
            animation: celebrationBurst 1.5s ease-out forwards;
        `;
        
        // Dirección aleatoria
        const angle = (Math.random() * 360) * (Math.PI / 180);
        const velocity = 100 + Math.random() * 100;
        const endX = startX + Math.cos(angle) * velocity;
        const endY = startY + Math.sin(angle) * velocity - 50;
        
        particle.style.setProperty('--end-x', `${endX}px`);
        particle.style.setProperty('--end-y', `${endY}px`);
        
        document.body.appendChild(particle);
        this.celebrationElements.push(particle);
        
        setTimeout(() => {
            particle.remove();
            const index = this.celebrationElements.indexOf(particle);
            if (index > -1) {
                this.celebrationElements.splice(index, 1);
            }
        }, 1500);
    }

    addRippleEffect(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('div');
        
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 107, 53, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: ripple 0.6s ease-out;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }

    createButtonRipple(e) {
        this.addRippleEffect(e);
        
        // Crear mini explosión de ingredientes
        const ingredients = ['🍴', '🥄', '🔪', '🍽️'];
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createFloatingIngredient(
                    e.currentTarget, 
                    ingredients[Math.floor(Math.random() * ingredients.length)]
                );
            }, i * 80);
        }
    }

    createFloatingElements(button) {
        // Crear elementos flotantes alrededor del botón
        const rect = button.getBoundingClientRect();
        const ingredients = ['⭐', '✨', '🌟'];
        
        for (let i = 0; i < 3; i++) {
            const element = document.createElement('div');
            element.textContent = ingredients[i % ingredients.length];
            element.style.cssText = `
                position: fixed;
                font-size: 1rem;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top - 10}px;
                opacity: 0.8;
                animation: floatAround 2s ease-out forwards;
            `;
            
            document.body.appendChild(element);
            
            setTimeout(() => {
                element.remove();
            }, 2000);
        }
    }

    setupCelebrationEffects() {
        // Crear estilos CSS dinámicamente para las animaciones
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shimmer {
                0% { left: -100%; }
                100% { left: 100%; }
            }
            
            @keyframes floatUp {
                0% { 
                    opacity: 0.8; 
                    transform: translateY(0) rotate(0deg); 
                }
                100% { 
                    opacity: 0; 
                    transform: translateY(-50px) rotate(180deg); 
                }
            }
            
            @keyframes celebrationPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            @keyframes celebrationBurst {
                0% {
                    opacity: 1;
                    transform: translate(0, 0) scale(1) rotate(0deg);
                }
                100% {
                    opacity: 0;
                    transform: translate(calc(var(--end-x) - var(--start-x)), calc(var(--end-y) - var(--start-y))) scale(0.5) rotate(720deg);
                }
            }
            
            @keyframes ripple {
                0% {
                    transform: scale(0);
                    opacity: 1;
                }
                100% {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            
            @keyframes floatAround {
                0% {
                    opacity: 0.8;
                    transform: translateY(0) scale(1);
                }
                50% {
                    opacity: 1;
                    transform: translateY(-20px) scale(1.2);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-40px) scale(0.8);
                }
            }
        `;
        document.head.appendChild(style);
    }

    initializeAnimations() {
        // Configurar animaciones iniciales para ingredientes flotantes
        this.animateFloatingIngredients();
        
        // Inicializar efectos de parallax suave
        this.setupParallaxEffects();
    }

    animateFloatingIngredients() {
        const ingredients = document.querySelectorAll('.floating-ingredient');
        
        ingredients.forEach((ingredient, index) => {
            // Agregar variación en la animación
            const duration = 6 + Math.random() * 4;
            const delay = Math.random() * 2;
            
            ingredient.style.animationDuration = `${duration}s`;
            ingredient.style.animationDelay = `${delay}s`;
            
            // Agregar movimiento adicional ocasional
            setInterval(() => {
                if (Math.random() < 0.3) {
                    ingredient.style.transform = `translateX(${Math.random() * 20 - 10}px)`;
                    setTimeout(() => {
                        ingredient.style.transform = '';
                    }, 1000);
                }
            }, 5000 + index * 1000);
        });
    }

    setupParallaxEffects() {
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const parallaxElements = document.querySelectorAll('.floating-ingredient');
                    
                    parallaxElements.forEach((element, index) => {
                        const rate = scrolled * -0.5 * (index + 1) * 0.1;
                        element.style.transform = `translateY(${rate}px)`;
                    });
                    
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    optimizeAnimations() {
        // Verificar si el usuario prefiere movimiento reducido
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            // Desactivar animaciones complejas
            const style = document.createElement('style');
            style.textContent = `
                *, *::before, *::after {
                    animation-duration: 0.01ms !important;
                    animation-iteration-count: 1 !important;
                    transition-duration: 0.01ms !important;
                }
                .floating-ingredient {
                    animation: none;
                }
            `;
            document.head.appendChild(style);
        }
        
        // Optimizar rendimiento basado en el dispositivo
        this.optimizeForDevice();
    }

    optimizeForDevice() {
        // Reducir efectos en dispositivos de bajo rendimiento
        const isLowPowerDevice = navigator.hardwareConcurrency <= 4 || 
                                /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (isLowPowerDevice) {
            // Reducir la frecuencia de animaciones
            document.documentElement.style.setProperty('--animation-duration', '0.5s');
            
            // Limitar el número de partículas de celebración
            this.maxCelebrationParticles = 6;
        } else {
            this.maxCelebrationParticles = 12;
        }
    }

    animateInitialElements() {
        // Animar elementos que ya están visibles
        const visibleElements = document.querySelectorAll('.hero-content, .hero-stats');
        
        visibleElements.forEach((element, index) => {
            setTimeout(() => {
                element.style.animation = 'fadeInUp 1s ease-out forwards';
            }, index * 200);
        });
    }

    handleResize() {
        // Recalcular posiciones de elementos flotantes
        this.animateFloatingIngredients();
        
        // Limpiar elementos de celebración que puedan estar fuera de vista
        this.celebrationElements.forEach(element => {
            if (element && element.parentNode) {
                element.remove();
            }
        });
        this.celebrationElements = [];
    }

    // Método de limpieza para liberar recursos
    cleanup() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
        }
        
        // Limpiar elementos de celebración
        this.celebrationElements.forEach(element => {
            if (element && element.parentNode) {
                element.remove();
            }
        });
        
        this.observedElements.clear();
        this.celebrationElements = [];
    }
}

// Función de inicialización principal
function initializeEducationalPage() {
    // Verificar que el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            window.gastronomyPage = new GastronomyEducationalPage();
        });
    } else {
        window.gastronomyPage = new GastronomyEducationalPage();
    }
}

// Inicializar la página
initializeEducationalPage();

// Limpiar recursos cuando la página se descarga
window.addEventListener('beforeunload', () => {
    if (window.gastronomyPage) {
        window.gastronomyPage.cleanup();
    }
});

// Exponer funciones útiles globalmente
window.triggerCelebration = (element) => {
    if (window.gastronomyPage) {
        window.gastronomyPage.triggerCelebration(element);
    }
};

window.animateCounter = (element, finalValue, duration = 2000) => {
    if (window.gastronomyPage) {
        window.gastronomyPage.animateCounter(element, finalValue, duration);
    }
};