/**
 * Curso Técnico en Recreación - UTU
 * Controlador de animaciones y efectos interactivos
 */

class RecreationPageController {
    constructor() {
        this.animatedElements = [];
        this.celebrationActive = false;
        this.resizeTimeout = null;
        
        // Configuración de animaciones
        this.animationConfig = {
            threshold: 0.15,
            rootMargin: '50px 0px',
            observerOptions: {
                threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5]
            }
        };
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupInteractiveElements();
        this.setupCelebrationEffects();
        this.setupResizeHandler();
        this.initializeFloatingElements();
        
        console.log('🎉 Curso Técnico en Recreación - Página inicializada');
    }

    /**
     * Configura el observador de intersección para animaciones
     */
    setupIntersectionObserver() {
        if (!supportsIntersectionObserver()) {
            this.animateAllElements();
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, this.animationConfig.observerOptions);

        // Observar todos los elementos con data-animation
        document.querySelectorAll('[data-animation]').forEach(el => {
            this.observer.observe(el);
        });
    }

    /**
     * Anima un elemento específico
     */
    animateElement(element) {
        const animationType = element.dataset.animation;
        
        // Añadir clase de animación
        element.classList.add('animate');
        
        // Efectos específicos por tipo de animación
        switch(animationType) {
            case 'bounce-in':
                this.addBounceEffect(element);
                break;
            case 'slide-up':
                this.addSlideEffect(element);
                break;
            case 'fade-in':
                this.addFadeEffect(element);
                break;
        }

        // Dejar de observar el elemento una vez animado
        if (this.observer) {
            this.observer.unobserve(element);
        }
    }

    /**
     * Efectos de rebote para las tarjetas de habilidades
     */
    addBounceEffect(element) {
        const delay = Math.random() * 500;
        setTimeout(() => {
            element.style.transform = 'scale(1.02)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }, delay);
    }

    /**
     * Efectos de deslizamiento para las tarjetas de beneficios
     */
    addSlideEffect(element) {
        element.addEventListener('mouseenter', () => {
            element.style.transform = 'translateY(-12px) scale(1.02)';
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translateY(-8px) scale(1)';
        });
    }

    /**
     * Efectos de desvanecimiento para las tarjetas de años
     */
    addFadeEffect(element) {
        element.addEventListener('click', () => {
            this.createSparkleEffect(element);
        });
    }

    /**
     * Configura animaciones de scroll
     */
    setupScrollAnimations() {
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScrollAnimations();
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    /**
     * Maneja animaciones basadas en scroll
     */
    handleScrollAnimations() {
        const scrollTop = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Parallax suave para elementos flotantes
        this.updateFloatingElements(scrollTop);
        
        // Efectos de la escena del hero
        this.updateHeroScene(scrollTop);
    }

    /**
     * Actualiza elementos flotantes del fondo
     */
    updateFloatingElements(scrollTop) {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((el, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = scrollTop * speed;
            el.style.transform = `translateY(${yPos}px)`;
        });
    }

    /**
     * Actualiza la escena del hero
     */
    updateHeroScene(scrollTop) {
        const heroScene = document.querySelector('.recreation-scene');
        if (heroScene) {
            const rotation = scrollTop * 0.1;
            heroScene.style.transform = `rotate(${rotation}deg)`;
        }
    }

    /**
     * Configura elementos interactivos
     */
    setupInteractiveElements() {
        this.setupButtonEffects();
        this.setupCardHovers();
        this.setupSubjectTags();
    }

    /**
     * Efectos para botones
     */
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn');
        
        buttons.forEach(button => {
            // Efecto de ondas al hacer click
            button.addEventListener('click', (e) => {
                createRippleEffect(e, button);
            });

            // Efectos hover mejorados
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px) scale(1.05)';
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    /**
     * Efectos hover para tarjetas
     */
    setupCardHovers() {
        const cards = document.querySelectorAll('.benefit-card, .year-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.addCardGlow(card);
            });

            card.addEventListener('mouseleave', () => {
                this.removeCardGlow(card);
            });
        });
    }

    /**
     * Añade efecto de brillo a las tarjetas
     */
    addCardGlow(card) {
        card.style.boxShadow = `
            0 15px 60px rgba(255, 107, 53, 0.25),
            0 0 0 1px rgba(255, 107, 53, 0.1),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
        `;
    }

    /**
     * Remueve efecto de brillo de las tarjetas
     */
    removeCardGlow(card) {
        card.style.boxShadow = '';
    }

    /**
     * Efectos para etiquetas de materias
     */
    setupSubjectTags() {
        const tags = document.querySelectorAll('.subject-tag');
        
        tags.forEach((tag, index) => {
            tag.addEventListener('click', () => {
                this.animateTag(tag);
            });

            // Animación de entrada escalonada
            setTimeout(() => {
                tag.style.opacity = '1';
                tag.style.transform = 'translateY(0) scale(1)';
            }, index * 100);
        });
    }

    /**
     * Anima etiquetas de materias
     */
    animateTag(tag) {
        tag.style.transform = 'scale(1.1) rotate(5deg)';
        setTimeout(() => {
            tag.style.transform = 'scale(1) rotate(0deg)';
        }, 200);
    }

    /**
     * Configura efectos de celebración
     */
    setupCelebrationEffects() {
        const ctaButton = document.querySelector('.final-cta .btn-cta');
        
        if (ctaButton) {
            ctaButton.addEventListener('click', () => {
                this.triggerCelebration();
            });
        }

        // Celebración automática al llegar a la sección final
        const finalCta = document.querySelector('.final-cta');
        if (finalCta && this.observer) {
            this.observer.observe(finalCta);
            
            finalCta.addEventListener('animationend', () => {
                setTimeout(() => {
                    this.triggerCelebration();
                }, 1000);
            });
        }
    }

    /**
     * Dispara efectos de celebración
     */
    triggerCelebration() {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear partículas de celebración usando función global
        const finalCta = document.querySelector('.final-cta');
        if (finalCta) {
            createCelebrationParticles(finalCta, ['🎉', '🎊', '✨', '🌟', '🎈', '🎆', '🎇', '💫'], 15);
        }
        
        // Animar partículas existentes
        const particles = document.querySelectorAll('.particle');
        particles.forEach(particle => {
            particle.style.animationDuration = '1s';
            particle.style.animationIterationCount = '3';
        });
        
        // Resetear después de la celebración
        setTimeout(() => {
            this.celebrationActive = false;
            particles.forEach(particle => {
                particle.style.animationDuration = '4s';
                particle.style.animationIterationCount = 'infinite';
            });
        }, 3000);
    }

    /**
     * Crea efecto de destellos
     */
    createSparkleEffect(element) {
        const sparkles = ['✨', '⭐', '🌟', '💫'];
        
        for (let i = 0; i < 5; i++) {
            const sparkle = document.createElement('span');
            sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
            sparkle.style.cssText = `
                position: absolute;
                font-size: 16px;
                pointer-events: none;
                animation: sparkle 1s ease-out forwards;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                z-index: 100;
            `;
            
            element.style.position = 'relative';
            element.appendChild(sparkle);
            
            setTimeout(() => {
                sparkle.remove();
            }, 1000);
        }
    }

    /**
     * Configura manejo de redimensionamiento
     */
    setupResizeHandler() {
        window.addEventListener('resize', debounce(() => {
            this.handleResize();
        }, 250));
    }

    /**
     * Maneja el redimensionamiento de la ventana
     */
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        this.reinitializeFloatingElements();
        
        // Ajustar animaciones según el tamaño de pantalla
        this.adjustAnimationsForScreenSize();
    }

    /**
     * Inicializa elementos flotantes del fondo
     */
    initializeFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((el, index) => {
            // Posiciones aleatorias más distribuidas
            const x = Math.random() * 80 + 10;
            const y = Math.random() * 80 + 10;
            
            el.style.left = `${x}%`;
            el.style.top = `${y}%`;
            
            // Delays aleatorios para las animaciones
            el.style.animationDelay = `${Math.random() * 8}s`;
            el.style.animationDuration = `${8 + Math.random() * 4}s`;
        });
    }

    /**
     * Reinicializa elementos flotantes tras redimensionar
     */
    reinitializeFloatingElements() {
        // Solo reinicializar en cambios significativos de tamaño
        const isMobile = window.innerWidth <= 768;
        const wasInitializedForMobile = this.mobileLayout === true;
        
        if (isMobile !== wasInitializedForMobile) {
            this.mobileLayout = isMobile;
            this.initializeFloatingElements();
        }
    }

    /**
     * Ajusta animaciones según el tamaño de pantalla
     */
    adjustAnimationsForScreenSize() {
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            // Reducir animaciones en móviles
            document.querySelectorAll('.floating-element').forEach(el => {
                el.style.opacity = '0.05';
            });
        } else {
            document.querySelectorAll('.floating-element').forEach(el => {
                el.style.opacity = '0.1';
            });
        }
    }

    /**
     * Fallback para animar todos los elementos sin IntersectionObserver
     */
    animateAllElements() {
        const elements = document.querySelectorAll('[data-animation]');
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate');
            }, index * 100);
        });
    }

    /**
     * Limpieza de recursos
     */
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        clearTimeout(this.resizeTimeout);
        
        // Remover event listeners
        window.removeEventListener('scroll', this.handleScrollAnimations);
        window.removeEventListener('resize', this.handleResize);
        
        console.log('🧹 Curso Técnico en Recreación - Recursos limpiados');
    }
}

// Estilos CSS adicionales para animaciones dinámicas
const additionalStyles = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes celebrationPop {
        0% {
            transform: scale(0) translateY(0);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) translateY(-50px);
            opacity: 0.8;
        }
        100% {
            transform: scale(1) translateY(-100px);
            opacity: 0;
        }
    }
    
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.2) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0.8) rotate(360deg);
            opacity: 0;
        }
    }
`;

// Inyectar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Inicialización
let recreationController;

// Esperar a que el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeRecreationPage);
} else {
    initializeRecreationPage();
}

function initializeRecreationPage() {
    recreationController = new RecreationPageController();
}

// Limpieza al salir de la página
window.addEventListener('beforeunload', () => {
    if (recreationController) {
        recreationController.destroy();
    }
});

// Exportar para uso en otros scripts si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RecreationPageController;
}