/**
 * PASANTIAS.JS - Funcionalidades específicas para la página de Pasantías
 * Maneja animaciones, efectos interactivos y comportamientos dinámicos
 */

class PasantiasController {
    constructor() {
        this.animationObserver = null;
        this.isInitialized = false;
        this.animationQueue = [];
        this.floatingElements = [];
        this.celebrationActive = false;
        
        // Configuración de animaciones
        this.config = {
            observerOptions: {
                threshold: [0.1, 0.3, 0.7],
                rootMargin: '50px'
            },
            animationDelays: {
                cards: 150,
                timeline: 200,
                floating: 100
            },
            performance: {
                enableAnimations: true,
                reducedMotion: false
            }
        };
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        try {
            this.checkPerformanceSettings();
            this.createFloatingElements();
            this.setupIntersectionObserver();
            this.initializeAnimations();
            this.setupEventListeners();
            this.handleInitialVisibleElements();
            
            this.isInitialized = true;
            console.log('✓ Pasantías Controller inicializado correctamente');
        } catch (error) {
            console.error('Error al inicializar Pasantías Controller:', error);
        }
    }

    /**
     * Verificar configuraciones de rendimiento
     */
    checkPerformanceSettings() {
        // Usar función global
        this.config.performance.reducedMotion = prefersReducedMotion();
        
        // Ajustar animaciones según el rendimiento
        if (this.config.performance.reducedMotion) {
            this.config.performance.enableAnimations = false;
            document.documentElement.style.setProperty('--transition-smooth', 'none');
            document.documentElement.style.setProperty('--transition-bounce', 'none');
        }
        
        // Escuchar cambios en las preferencias
        const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        prefersReducedMotionQuery.addEventListener('change', (e) => {
            this.config.performance.reducedMotion = e.matches;
            this.config.performance.enableAnimations = !e.matches;
            this.updateAnimationsState();
        });
    }

    /**
     * Crear elementos flotantes animados
     */
    createFloatingElements() {
        if (!this.config.performance.enableAnimations) return;
        
        const heroBackground = document.querySelector('.hero-background');
        if (!heroBackground) return;
        
        const icons = ['💼', '📚', '⚙️', '🤝', '📊', '🎯'];
        
        // Usar función global de particle-system.js
        this.floatingElements = createFloatingElements(heroBackground, icons, 6);
    }

    /**
     * Configurar Intersection Observer para animaciones on scroll
     */
    setupIntersectionObserver() {
        if (!this.config.performance.enableAnimations) return;
        
        this.animationObserver = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            this.config.observerOptions
        );
        
        // Elementos a observar
        const elementsToObserve = [
            '.caracteristica-card',
            '.modalidad-card',
            '.timeline-item-main',
            '.hero-stats .stat-item'
        ];
        
        elementsToObserve.forEach(selector => {
            document.querySelectorAll(selector).forEach(el => {
                this.animationObserver.observe(el);
            });
        });
    }

    /**
     * Manejar intersecciones del observer
     */
    handleIntersection(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = this.getAnimationDelay(entry.target, index);
                
                setTimeout(() => {
                    this.animateElement(entry.target);
                }, delay);
                
                // Dejar de observar elementos ya animados para optimizar rendimiento
                this.animationObserver.unobserve(entry.target);
            }
        });
    }

    /**
     * Calcular delay de animación basado en el elemento
     */
    getAnimationDelay(element, index) {
        if (element.closest('.caracteristicas-grid')) {
            return index * this.config.animationDelays.cards;
        }
        if (element.classList.contains('timeline-item-main')) {
            return index * this.config.animationDelays.timeline;
        }
        return index * this.config.animationDelays.floating;
    }

    /**
     * Animar elemento individual
     */
    animateElement(element) {
        if (!this.config.performance.enableAnimations) {
            element.style.opacity = '1';
            element.style.transform = 'none';
            return;
        }
        
        // Animaciones específicas por tipo de elemento
        if (element.classList.contains('caracteristica-card')) {
            this.animateCard(element);
        } else if (element.classList.contains('modalidad-card')) {
            this.animateModalidad(element);
        } else if (element.classList.contains('timeline-item-main')) {
            this.animateTimelineItem(element);
        } else if (element.classList.contains('stat-item')) {
            this.animateStatItem(element);
        }
        
        // Agregar clase de animación completada
        element.classList.add('animated');
    }

    /**
     * Animar tarjetas de características
     */
    animateCard(card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        });
        
        // Efecto de pulso en el ícono
        setTimeout(() => {
            const icon = card.querySelector('.card-icon');
            if (icon) {
                icon.style.animation = 'pulse 1s ease-in-out';
            }
        }, 300);
    }

    /**
     * Animar tarjetas de modalidades
     */
    animateModalidad(card) {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9) translateY(20px)';
        card.style.transition = 'all 0.7s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1) translateY(0)';
        });
        
        // Animar elementos internos secuencialmente
        this.animateModalidadContent(card);
    }

    /**
     * Animar contenido interno de modalidades
     */
    animateModalidadContent(card) {
        const elements = [
            card.querySelector('.modalidad-icon'),
            card.querySelector('h3'),
            card.querySelector('p'),
            card.querySelector('.modalidad-features'),
            card.querySelector('.proceso-timeline, .proceso-roles, .proceso-flujo')
        ];
        
        elements.forEach((el, index) => {
            if (el) {
                setTimeout(() => {
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(-10px)';
                    el.style.transition = 'all 0.4s ease';
                    
                    requestAnimationFrame(() => {
                        el.style.opacity = '1';
                        el.style.transform = 'translateX(0)';
                    });
                }, index * 100);
            }
        });
    }

    /**
     * Animar elementos del timeline
     */
    animateTimelineItem(item) {
        const isEven = Array.from(item.parentNode.children).indexOf(item) % 2 === 1;
        const initialTransform = isEven ? 'translateX(50px)' : 'translateX(-50px)';
        
        item.style.opacity = '0';
        item.style.transform = initialTransform;
        item.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        
        requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
            item.classList.add('animate');
        });
        
        // Efecto en la fecha
        setTimeout(() => {
            const dateEl = item.querySelector('.timeline-date');
            if (dateEl) {
                dateEl.style.animation = 'bounce 0.8s ease-out';
            }
        }, 400);
    }

    /**
     * Animar elementos de estadísticas
     */
    animateStatItem(item) {
        const number = item.querySelector('.stat-number');
        
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'all 0.5s ease';
        
        requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        });
        
        // Contar números animadamente
        if (number) {
            this.animateCounter(number);
        }
    }

    /**
     * Animar contador numérico
     */
    animateCounter(element) {
        const target = parseInt(element.textContent);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;
        
        const counter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(counter);
            } else {
                element.textContent = target;
            }
        };
        
        setTimeout(counter, 200);
    }

    /**
     * Inicializar animaciones automáticas
     */
    initializeAnimations() {
        if (!this.config.performance.enableAnimations) return;
        
        // Animación de entrada del hero
        this.animateHeroEntrance();
        
        // Configurar hover effects mejorados
        this.setupHoverEffects();
        
        // Efectos de paralaje suave
        this.setupParallaxEffects();
    }

    /**
     * Animación de entrada del hero
     */
    animateHeroEntrance() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroStats = document.querySelector('.hero-stats');
        
        if (heroTitle) {
            heroTitle.style.animation = 'slideInDown 1s ease-out';
        }
        
        if (heroSubtitle) {
            heroSubtitle.style.animation = 'slideInUp 1s ease-out 0.2s both';
        }
        
        if (heroStats) {
            heroStats.style.animation = 'fadeIn 1s ease-out 0.5s both';
        }
    }

    /**
     * Configurar efectos hover mejorados
     */
    setupHoverEffects() {
        // Efecto hover en tarjetas de características
        document.querySelectorAll('.caracteristica-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (!this.config.performance.enableAnimations) return;
                
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.1) rotate(5deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.card-icon');
                if (icon) {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }
            });
        });
        
        // Efecto hover en botones CTA - Usar función global
        document.querySelectorAll('.btn-primary-pasantias, .btn-secondary-pasantias').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                if (!this.config.performance.enableAnimations) return;
                createRippleEffect(e, btn);
            });
        });
    }

    /**
     * Configurar efectos de paralaje
     */
    setupParallaxEffects() {
        if (!this.config.performance.enableAnimations) return;
        
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    /**
     * Actualizar efectos de paralaje
     */
    updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-icon');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Redimensionamiento de ventana - Usar función global debounce
        window.addEventListener('resize', debounce(() => {
            this.handleResize();
        }, 250));
        
        // Visibilidad de la página
        document.addEventListener('visibilitychange', () => {
            this.handleVisibilityChange();
        });
        
        // Click en botones CTA
        this.setupCTAListeners();
        
        // Teclado navigation
        this.setupKeyboardNavigation();
    }

    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        if (window.innerWidth < 768) {
            this.disableMobileAnimations();
        } else {
            this.enableDesktopAnimations();
        }
    }

    /**
     * Deshabilitar animaciones en móvil para rendimiento
     */
    disableMobileAnimations() {
        this.floatingElements.forEach(el => {
            el.style.display = 'none';
        });
    }

    /**
     * Habilitar animaciones en desktop
     */
    enableDesktopAnimations() {
        if (this.config.performance.enableAnimations) {
            this.floatingElements.forEach(el => {
                el.style.display = 'block';
            });
        }
    }

    /**
     * Manejar cambios de visibilidad de la página
     */
    handleVisibilityChange() {
        if (document.hidden) {
            this.pauseAnimations();
        } else {
            this.resumeAnimations();
        }
    }

    /**
     * Pausar animaciones cuando la página no es visible
     */
    pauseAnimations() {
        this.floatingElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }

    /**
     * Reanudar animaciones
     */
    resumeAnimations() {
        if (this.config.performance.enableAnimations) {
            this.floatingElements.forEach(el => {
                el.style.animationPlayState = 'running';
            });
        }
    }

    /**
     * Configurar listeners para botones CTA
     */
    setupCTAListeners() {
        const ctaButtons = document.querySelectorAll('.btn-primary-pasantias, .btn-secondary-pasantias');
        
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleCTAClick(e, button);
            });
        });
    }

    /**
     * Manejar clicks en botones CTA
     */
    handleCTAClick(event, button) {
        // Crear efecto de celebración
        if (this.config.performance.enableAnimations && !this.celebrationActive) {
            this.triggerCelebrationEffect(button);
        }
        
        // Analytics tracking (si está disponible)
        if (typeof gtag !== 'undefined') {
            gtag('event', 'cta_click', {
                'button_text': button.textContent.trim(),
                'page_title': document.title
            });
        }
    }

    /**
     * Efecto de celebración al hacer click
     */
    triggerCelebrationEffect(button) {
        this.celebrationActive = true;
        
        // Usar función global de particle-system.js
        createCelebrationParticles(button, ['✨', '🎉', '🎊', '⭐'], 8);
        
        // Efecto de escala en el botón
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
        
        setTimeout(() => {
            this.celebrationActive = false;
        }, 2000);
    }

    /**
     * Configurar navegación por teclado
     */
    setupKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Navegación con Tab mejorada
            if (e.key === 'Tab') {
                this.enhanceTabNavigation(e);
            }
            
            // Atajos de teclado
            if (e.ctrlKey || e.metaKey) {
                this.handleKeyboardShortcuts(e);
            }
        });
    }

    /**
     * Mejorar navegación con Tab
     */
    enhanceTabNavigation(event) {
        const focusableElements = document.querySelectorAll(
            'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const currentIndex = Array.from(focusableElements).indexOf(document.activeElement);
        
        // Agregar indicadores visuales mejorados
        focusableElements.forEach((el, index) => {
            if (index === currentIndex + (event.shiftKey ? -1 : 1)) {
                el.style.outline = '3px solid var(--accent-color)';
                el.style.outlineOffset = '2px';
            }
        });
    }

    /**
     * Manejar atajos de teclado
     */
    handleKeyboardShortcuts(event) {
        switch(event.key.toLowerCase()) {
            case 't':
                // Toggle tema (si está disponible)
                event.preventDefault();
                this.toggleTheme();
                break;
            case 'h':
                // Ir al inicio
                event.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;
        }
    }

    /**
     * Toggle tema (integración con sistema de temas)
     */
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'oscuro' ? 'claro' : 'oscuro';
        document.documentElement.setAttribute('data-bs-theme', newTheme);
        
        // Actualizar animaciones según el nuevo tema
        this.updateAnimationsForTheme(newTheme);
    }

    /**
     * Actualizar animaciones según el tema
     */
    updateAnimationsForTheme(theme) {
        if (!this.config.performance.enableAnimations) return;
        
        // Ajustar colores de elementos flotantes
        this.floatingElements.forEach(el => {
            if (theme === 'oscuro') {
                el.style.filter = 'brightness(1.2) saturate(1.1)';
            } else {
                el.style.filter = 'brightness(0.9) saturate(0.9)';
            }
        });
    }

    /**
     * Manejar elementos inicialmente visibles
     */
    handleInitialVisibleElements() {
        // Animar elementos que ya están en viewport al cargar
        const initialElements = document.querySelectorAll('[data-animation]');
        
        initialElements.forEach((element, index) => {
            // Usar función global isElementPartiallyInViewport
            if (isElementPartiallyInViewport(element)) {
                setTimeout(() => {
                    this.animateElement(element);
                }, index * 100);
            }
        });
    }

    /**
     * Actualizar estado de animaciones
     */
    updateAnimationsState() {
        if (this.config.performance.enableAnimations) {
            this.resumeAnimations();
            this.createFloatingElements();
        } else {
            this.pauseAnimations();
            this.removeFloatingElements();
        }
    }

    /**
     * Remover elementos flotantes
     */
    removeFloatingElements() {
        this.floatingElements.forEach(el => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });
        this.floatingElements = [];
    }

    /**
     * Limpiar recursos al destruir
     */
    destroy() {
        try {
            // Remover observers
            if (this.animationObserver) {
                this.animationObserver.disconnect();
                this.animationObserver = null;
            }
            
            // Remover event listeners
            window.removeEventListener('resize', this.handleResize);
            window.removeEventListener('scroll', this.updateParallax);
            document.removeEventListener('visibilitychange', this.handleVisibilityChange);
            
            // Limpiar elementos flotantes
            this.removeFloatingElements();
            
            this.isInitialized = false;
            console.log('✓ Pasantías Controller destruido correctamente');
        } catch (error) {
            console.error('Error al destruir Pasantías Controller:', error);
        }
    }

    /**
     * Reinicializar si es necesario
     */
    reinitialize() {
        this.destroy();
        setTimeout(() => {
            this.init();
        }, 100);
    }
}

// Inicialización automática cuando el DOM esté listo
let pasantiasController = null;

function initializePasantias() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            pasantiasController = new PasantiasController();
        });
    } else {
        pasantiasController = new PasantiasController();
    }
}

// Cleanup al cerrar la página
window.addEventListener('beforeunload', () => {
    if (pasantiasController) {
        pasantiasController.destroy();
    }
});

// Reinicializar si la página cambia dinámicamente
if (typeof window.addEventListener === 'function') {
    window.addEventListener('pageshow', (event) => {
        if (event.persisted && pasantiasController) {
            pasantiasController.reinitialize();
        }
    });
}

// Iniciar
initializePasantias();

// Exportar para uso externo si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PasantiasController;
} else if (typeof window !== 'undefined') {
    window.PasantiasController = PasantiasController;
}