/**
 * Programa Rumbo UTU - JavaScript Interactivo
 * Funcionalidades: Animaciones de scroll, efectos de celebración, optimización de viewport
 */

class ProgramaRumboAnimations {
    constructor() {
        this.animatedElements = [];
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.resizeTimeout = null;
        this.celebrationActive = false;
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        this.setupIntersectionObserver();
        this.setupEventListeners();
        this.setupCelebrationButtons();
        this.initializeAnimations();
        
        // Marcar como inicializado
        document.body.classList.add('rumbo-initialized');
        console.log('🧭 Programa Rumbo UTU - Sistema iniciado correctamente');
    }

    /**
     * Configuración del observador de intersección para animaciones de scroll
     */
    setupIntersectionObserver() {
        if (!('IntersectionObserver' in window)) {
            // Fallback para navegadores sin soporte
            this.fallbackAnimation();
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, this.observerOptions);

        // Observar elementos animables
        this.observeAnimatableElements();
    }

    /**
     * Observar elementos con clase animate-card
     */
    observeAnimatableElements() {
        const elements = document.querySelectorAll('.animate-card');
        elements.forEach((el, index) => {
            // Agregar delay personalizado si no existe
            if (!el.dataset.delay) {
                el.dataset.delay = index * 100;
            }
            
            this.observer.observe(el);
            this.animatedElements.push(el);
        });
    }

    /**
     * Animar elemento cuando entra en viewport
     */
    animateElement(element) {
        const delay = parseInt(element.dataset.delay) || 0;
        
        setTimeout(() => {
            element.classList.add('visible');
            
            // Efecto de rebote suave para tarjetas importantes
            if (element.classList.contains('info-card') || 
                element.classList.contains('curriculum-card')) {
                this.addBounceEffect(element);
            }
        }, delay);

        // Dejar de observar una vez animado
        this.observer.unobserve(element);
    }

    /**
     * Efecto de rebote para tarjetas
     */
    addBounceEffect(element) {
        element.style.animation = 'bounceIn 0.8s ease-out';
        
        // Limpiar animación después
        setTimeout(() => {
            element.style.animation = '';
        }, 800);
    }

    /**
     * Animación de fallback para navegadores sin IntersectionObserver
     */
    fallbackAnimation() {
        const elements = document.querySelectorAll('.animate-card');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 200);
        });
    }

    /**
     * Configuración de listeners de eventos
     */
    setupEventListeners() {
        // Redimensionamiento de ventana optimizado
        window.addEventListener('resize', this.handleResize.bind(this));
        
        // Scroll suave para navegación
        this.setupSmoothScroll();
        
        // Efectos de hover mejorados
        this.setupHoverEffects();
        
        // Optimización de scroll
        this.setupScrollOptimization();
    }

    /**
     * Manejo optimizado del redimensionamiento
     */
    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            this.recalculateAnimations();
            this.updateFloatingElements();
        }, 250);
    }

    /**
     * Recalcular animaciones después del resize
     */
    recalculateAnimations() {
        // Re-observar elementos si es necesario
        if (this.observer) {
            this.animatedElements.forEach(el => {
                if (!el.classList.contains('visible')) {
                    this.observer.observe(el);
                }
            });
        }
    }

    /**
     * Actualizar posición de elementos flotantes
     */
    updateFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach(el => {
            // Reposicionar elementos según el nuevo tamaño de ventana
            const rect = el.getBoundingClientRect();
            if (rect.left < 0 || rect.right > window.innerWidth) {
                el.style.left = Math.random() * 80 + '%';
            }
        });
    }

    /**
     * Configurar scroll suave
     */
    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Efectos de hover mejorados
     */
    setupHoverEffects() {
        // Efecto de elevación para tarjetas
        const cards = document.querySelectorAll('.info-card, .curriculum-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Efectos para elementos de oportunidades
        const opportunityItems = document.querySelectorAll('.opportunity-item');
        opportunityItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.querySelector('.opportunity-icon').style.transform = 'scale(1.1) rotate(5deg)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.querySelector('.opportunity-icon').style.transform = 'scale(1) rotate(0deg)';
            });
        });
    }

    /**
     * Optimización de scroll para rendimiento
     */
    setupScrollOptimization() {
        let ticking = false;
        
        const updateScrollEffects = () => {
            this.updateParallaxEffects();
            this.updateScrollIndicators();
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollEffects);
                ticking = true;
            }
        });
    }

    /**
     * Efectos de parallax sutiles
     */
    updateParallaxEffects() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        
        if (heroBackground) {
            // Parallax suave para el fondo del hero
            heroBackground.style.transform = `translateY(${scrolled * 0.1}px)`;
        }

        // Parallax para elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((el, index) => {
            const speed = 0.05 + (index * 0.02);
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }

    /**
     * Indicadores de scroll
     */
    updateScrollIndicators() {
        const scrollProgress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        
        // Actualizar indicador de progreso si existe
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = `${scrollProgress}%`;
        }
    }

    /**
     * Configurar botones de celebración
     */
    setupCelebrationButtons() {
        const celebrationBtns = document.querySelectorAll('.celebration-btn');
        celebrationBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.triggerCelebration(e.currentTarget);
            });
        });
    }

    /**
     * Activar efecto de celebración
     */
    triggerCelebration(button) {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear confetti
        this.createConfetti(button);
        
        // Efecto de pulso en el botón
        button.style.animation = 'pulse 0.6s ease-in-out';
        
        // Mensaje de éxito
        this.showSuccessMessage(button);
        
        // Limpiar después de la animación
        setTimeout(() => {
            button.style.animation = '';
            this.celebrationActive = false;
        }, 2000);
    }

    /**
     * Crear efecto confetti
     */
    createConfetti(button) {
        const colors = ['#f39c12', '#e67e22', '#3498db', '#2ecc71', '#e74c3c'];
        const rect = button.getBoundingClientRect();
        
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = (rect.left + rect.width/2 + (Math.random() - 0.5) * rect.width) + 'px';
                confetti.style.top = rect.top + 'px';
                confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
                
                document.body.appendChild(confetti);
                
                // Eliminar después de la animación
                setTimeout(() => {
                    confetti.remove();
                }, 1000);
            }, i * 50);
        }
    }

    /**
     * Mostrar mensaje de éxito
     */
    showSuccessMessage(button) {
        const message = document.createElement('div');
        message.textContent = '🎉 ¡Excelente decisión! Te contactaremos pronto.';
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #2ecc71, #27ae60);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 9999;
            font-weight: 600;
            animation: slideInRight 0.5s ease-out;
        `;
        
        document.body.appendChild(message);
        
        // Remover mensaje después de 3 segundos
        setTimeout(() => {
            message.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => message.remove(), 500);
        }, 3000);
    }

    /**
     * Inicializar animaciones personalizadas
     */
    initializeAnimations() {
        // Animación de entrada para el hero
        this.animateHeroEntry();
        
        // Animaciones de elementos específicos
        this.setupSpecialAnimations();
        
        // Efectos de typing para textos importantes
        this.setupTypingEffects();
    }

    /**
     * Animación de entrada del hero
     */
    animateHeroEntry() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(50px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 1s ease-out';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 300);
        }
    }

    /**
     * Configurar animaciones especiales
     */
    setupSpecialAnimations() {
        // Animación del elemento visual de oportunidades
        const visualElement = document.querySelector('.visual-element');
        if (visualElement) {
            this.observer.observe(visualElement);
        }
        
        // Rotación suave para iconos al hacer hover
        const icons = document.querySelectorAll('.card-icon, .opportunity-icon');
        icons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.1) rotate(360deg)';
                icon.style.transition = 'transform 0.5s ease';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1) rotate(0deg)';
            });
        });
    }

    /**
     * Efectos de typing para textos importantes
     */
    setupTypingEffects() {
        const typingElements = document.querySelectorAll('[data-typing]');
        typingElements.forEach(el => {
            this.observer.observe(el);
            el.addEventListener('intersectionObserver', () => {
                this.startTypingEffect(el);
            });
        });
    }

    /**
     * Efecto de escritura
     */
    startTypingEffect(element) {
        const text = element.textContent;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--accent-color)';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            element.textContent += text.charAt(i);
            i++;
            
            if (i >= text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 500);
            }
        }, 50);
    }

    /**
     * Limpiar recursos y event listeners
     */
    cleanup() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        clearTimeout(this.resizeTimeout);
        
        // Remover listeners
        window.removeEventListener('resize', this.handleResize);
        
        console.log('🧭 Recursos del Programa Rumbo limpiados correctamente');
    }

    /**
     * Método público para reinicializar animaciones
     */
    reinitialize() {
        this.cleanup();
        this.init();
    }
}

// Funciones de utilidad adicionales (SE MANTIENEN AQUÍ - No son utilidades puras globalizables)
const RumboUtils = {
    /**
     * Detectar si el usuario prefiere movimiento reducido
     */
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /**
     * Crear elemento con animación optimizada
     */
    createAnimatedElement(tag, className, content) {
        const element = document.createElement(tag);
        element.className = className;
        element.textContent = content;
        
        if (!this.prefersReducedMotion()) {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'all 0.6s ease-out';
        }
        
        return element;
    }
};

// Estilos CSS adicionales para animaciones (SE MANTIENE - Específico de la página)
const additionalStyles = `
    @keyframes bounceIn {
        0% {
            opacity: 0;
            transform: scale(0.3) translateY(30px);
        }
        50% {
            opacity: 1;
            transform: scale(1.05) translateY(-10px);
        }
        70% {
            transform: scale(0.98) translateY(5px);
        }
        100% {
            transform: scale(1) translateY(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

// Inyectar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Inicialización cuando el DOM está listo
let programaRumboApp;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        programaRumboApp = new ProgramaRumboAnimations();
    });
} else {
    programaRumboApp = new ProgramaRumboAnimations();
}

// Exponer funciones globales útiles
window.ProgramaRumbo = {
    app: programaRumboApp,
    utils: RumboUtils,
    reinitialize: () => programaRumboApp?.reinitialize(),
    cleanup: () => programaRumboApp?.cleanup()
};

// Manejo de errores global
window.addEventListener('error', (e) => {
    console.error('🚨 Error en Programa Rumbo:', e.error);
});

// Cleanup al cerrar la página
window.addEventListener('beforeunload', () => {
    if (programaRumboApp) {
        programaRumboApp.cleanup();
    }
});