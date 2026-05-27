/**
 * Curso de Estética de Salón - Funcionalidades JavaScript
 * Manejo de animaciones, efectos interactivos y optimización de rendimiento
 */

class EsteticaSalonPage {
    constructor() {
        this.isInitialized = false;
        this.observers = [];
        this.animationFrameId = null;
        this.resizeTimeoutId = null;
        
        // Elementos del DOM
        this.elements = {
            statNumbers: [],
            yearCards: [],
            serviceCards: [],
            showcaseItems: [],
            floatingElements: []
        };
        
        // Configuración de animaciones
        this.config = {
            animationDuration: 800,
            staggerDelay: 100,
            intersectionThreshold: 0.1,
            statsAnimationDuration: 2000
        };
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        this.setupEventListeners();
        this.createFloatingElements();
        this.initializeElements();
        this.setupIntersectionObservers();
        this.initializeStatsAnimation();
        this.initializeHeroAnimations();
        
        this.isInitialized = true;
        console.log('✨ Estética de Salón - Página inicializada');
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Resize optimizado
        window.addEventListener('resize', this.throttleResize.bind(this));
        
        // Scroll suave para botones
        document.addEventListener('click', this.handleSmoothScroll.bind(this));
        
        // Efectos de hover mejorados
        this.setupEnhancedHoverEffects();
        
        // Cleanup al descargar página
        window.addEventListener('beforeunload', this.cleanup.bind(this));
    }

    /**
     * Crear elementos flotantes decorativos
     */
    createFloatingElements() {
        const body = document.body;
        const floatingContainer = document.createElement('div');
        floatingContainer.className = 'floating-elements';
        
        const icons = ['💄', '✂️', '💅', '🌸', '✨', '💆‍♀️', '🦋', '🌺'];
        
        icons.forEach((icon, index) => {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.textContent = icon;
            element.style.animationDelay = `${index * 0.5}s`;
            
            // Posición aleatoria
            element.style.top = `${Math.random() * 80 + 10}%`;
            element.style.left = `${Math.random() * 80 + 10}%`;
            
            floatingContainer.appendChild(element);
            this.elements.floatingElements.push(element);
        });
        
        body.appendChild(floatingContainer);
    }

    /**
     * Inicializar elementos del DOM
     */
    initializeElements() {
        // Números estadísticas
        this.elements.statNumbers = Array.from(document.querySelectorAll('.stat-number'));
        
        // Tarjetas de años
        this.elements.yearCards = Array.from(document.querySelectorAll('.year-card'));
        
        // Tarjetas de servicios
        this.elements.serviceCards = Array.from(document.querySelectorAll('.service-card'));
        
        // Elementos del showcase
        this.elements.showcaseItems = Array.from(document.querySelectorAll('.showcase-item'));
        
        // Agregar clases para animación
        this.addAnimationClasses();
    }

    /**
     * Agregar clases de animación a elementos
     */
    addAnimationClasses() {
        // Estadísticas
        document.querySelectorAll('.stat-card').forEach((card, index) => {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = `${index * this.config.staggerDelay}ms`;
        });
        
        // Tarjetas de año
        this.elements.yearCards.forEach((card, index) => {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = `${index * this.config.staggerDelay}ms`;
        });
        
        // Tarjetas de servicios
        this.elements.serviceCards.forEach((card, index) => {
            card.classList.add('animate-on-scroll');
            card.style.animationDelay = `${index * this.config.staggerDelay}ms`;
        });
    }

    /**
     * Configurar Intersection Observers
     */
    setupIntersectionObservers() {
        // Observer para animaciones generales
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    this.triggerElementAnimation(entry.target);
                }
            });
        }, {
            threshold: this.config.intersectionThreshold,
            rootMargin: '50px'
        });

        // Observer para estadísticas
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.5
        });

        // Observar elementos
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            animationObserver.observe(el);
        });

        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }

        this.observers.push(animationObserver, statsObserver);
    }

    /**
     * Animar elementos específicos
     */
    triggerElementAnimation(element) {
        if (element.classList.contains('year-card')) {
            this.animateYearCard(element);
        } else if (element.classList.contains('service-card')) {
            this.animateServiceCard(element);
        }
    }

    /**
     * Animación de tarjetas de año
     */
    animateYearCard(card) {
        const timeline = [
            { transform: 'translateX(-50px)', opacity: 0 },
            { transform: 'translateX(0)', opacity: 1 }
        ];
        
        card.animate(timeline, {
            duration: this.config.animationDuration,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'both'
        });

        // Animar elementos internos
        const subjects = card.querySelectorAll('.subject-group li');
        subjects.forEach((subject, index) => {
            setTimeout(() => {
                subject.style.opacity = '1';
                subject.style.transform = 'translateX(0)';
            }, index * 50);
        });
    }

    /**
     * Animación de tarjetas de servicio
     */
    animateServiceCard(card) {
        const icon = card.querySelector('.service-icon');
        const features = card.querySelectorAll('.feature-tag');
        
        // Animación del ícono
        if (icon) {
            icon.animate([
                { transform: 'scale(0) rotate(0deg)', opacity: 0 },
                { transform: 'scale(1.1) rotate(360deg)', opacity: 1 },
                { transform: 'scale(1) rotate(360deg)', opacity: 1 }
            ], {
                duration: 600,
                easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
            });
        }
        
        // Animación de las etiquetas
        features.forEach((tag, index) => {
            setTimeout(() => {
                tag.animate([
                    { transform: 'scale(0)', opacity: 0 },
                    { transform: 'scale(1)', opacity: 1 }
                ], {
                    duration: 300,
                    easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                    fill: 'both'
                });
            }, index * 100);
        });
    }

    /**
     * Inicializar animación de estadísticas
     */
    initializeStatsAnimation() {
        this.elements.statNumbers.forEach(number => {
            const target = parseInt(number.getAttribute('data-target'));
            number.textContent = '0';
            number.setAttribute('data-animated', 'false');
        });
    }

    /**
     * Animar números de estadísticas
     */
    animateStats() {
        this.elements.statNumbers.forEach((number, index) => {
            if (number.getAttribute('data-animated') === 'true') return;
            
            const target = parseInt(number.getAttribute('data-target'));
            const duration = this.config.statsAnimationDuration;
            const increment = target / (duration / 16); // 60fps
            let current = 0;
            
            setTimeout(() => {
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                        this.addStatsEffect(number);
                    }
                    number.textContent = Math.floor(current);
                }, 16);
                
                number.setAttribute('data-animated', 'true');
            }, index * 200);
        });
    }

    /**
     * Efecto adicional para estadísticas
     */
    addStatsEffect(element) {
        element.animate([
            { transform: 'scale(1)', color: 'var(--primary-color)' },
            { transform: 'scale(1.2)', color: 'var(--accent-gold)' },
            { transform: 'scale(1)', color: 'var(--primary-color)' }
        ], {
            duration: 500,
            easing: 'ease-out'
        });
    }

    /**
     * Inicializar animaciones del hero
     */
    initializeHeroAnimations() {
        this.setupShowcaseInteractions();
        this.animateHeroOnLoad();
    }

    /**
     * Configurar interacciones del showcase
     */
    setupShowcaseInteractions() {
        this.elements.showcaseItems.forEach(item => {
            item.addEventListener('mouseenter', this.handleShowcaseHover.bind(this));
            item.addEventListener('mouseleave', this.handleShowcaseLeave.bind(this));
            item.addEventListener('click', this.handleShowcaseClick.bind(this));
        });
    }

    /**
     * Manejar hover en showcase
     */
    handleShowcaseHover(event) {
        const item = event.target;
        const tool = item.getAttribute('data-tool');
        
        // Efecto de pulso
        item.animate([
            { transform: 'scale(1)', boxShadow: 'var(--shadow-medium)' },
            { transform: 'scale(1.3)', boxShadow: 'var(--glow-effect)' }
        ], {
            duration: 300,
            fill: 'both',
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });

        // Mostrar tooltip (si existe)
        this.showTooltip(item, tool);
    }

    /**
     * Manejar salida de hover en showcase
     */
    handleShowcaseLeave(event) {
        const item = event.target;
        
        item.animate([
            { transform: 'scale(1.3)', boxShadow: 'var(--glow-effect)' },
            { transform: 'scale(1)', boxShadow: 'var(--shadow-medium)' }
        ], {
            duration: 300,
            fill: 'both',
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        });

        this.hideTooltip();
    }

    /**
     * Manejar clic en showcase
     */
    handleShowcaseClick(event) {
        const item = event.target;
        
        // Efecto de celebración
        this.createCelebrationEffect(item);
        
        // Animación de rebote
        item.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(0.8)' },
            { transform: 'scale(1.4)' },
            { transform: 'scale(1)' }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)'
        });
    }

    /**
     * Crear efecto de celebración
     */
    createCelebrationEffect(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Crear partículas
        for (let i = 0; i < 12; i++) {
            this.createParticle(centerX, centerY, i);
        }
    }

    /**
     * Crear partícula individual
     */
    createParticle(x, y, index) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = 'var(--gradient-primary)';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '10000';
        
        document.body.appendChild(particle);
        
        const angle = (index * 30) * (Math.PI / 180);
        const velocity = 100 + Math.random() * 50;
        const gravity = 300;
        
        particle.animate([
            {
                transform: 'translate(0, 0) scale(1)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity - gravity}px) scale(0)`,
                opacity: 0
            }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            particle.remove();
        };
    }

    /**
     * Mostrar tooltip
     */
    showTooltip(element, tool) {
        const tooltips = {
            scissors: 'Técnicas de Corte Profesional',
            makeup: 'Maquillaje y Belleza Facial',
            hair: 'Estilismo y Peinado',
            nails: 'Cuidado de Manos y Uñas'
        };
        
        const tooltip = document.createElement('div');
        tooltip.className = 'showcase-tooltip';
        tooltip.textContent = tooltips[tool] || 'Técnica Profesional';
        tooltip.style.cssText = `
            position: fixed;
            background: var(--text-dark);
            color: white;
            padding: 8px 12px;
            border-radius: 6px;
            font-size: 0.9rem;
            z-index: 10000;
            pointer-events: none;
            opacity: 0;
            transform: translateY(10px);
            transition: all 0.3s ease;
        `;
        
        const rect = element.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.bottom + 10}px`;
        tooltip.style.transform = 'translateX(-50%) translateY(0)';
        tooltip.style.opacity = '1';
        
        document.body.appendChild(tooltip);
        this.currentTooltip = tooltip;
    }

    /**
     * Ocultar tooltip
     */
    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.remove();
            this.currentTooltip = null;
        }
    }

    /**
     * Animar hero al cargar
     */
    animateHeroOnLoad() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroDescription = document.querySelector('.hero-description');
        const heroButtons = document.querySelector('.hero-buttons');
        
        const elements = [heroTitle, heroSubtitle, heroDescription, heroButtons];
        
        elements.forEach((el, index) => {
            if (el) {
                setTimeout(() => {
                    el.animate([
                        { opacity: 0, transform: 'translateY(30px)' },
                        { opacity: 1, transform: 'translateY(0)' }
                    ], {
                        duration: 800,
                        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
                        fill: 'both'
                    });
                }, index * 200);
            }
        });
    }

    /**
     * Configurar efectos de hover mejorados
     */
    setupEnhancedHoverEffects() {
        // Efectos para botones
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('mouseenter', this.handleButtonHover.bind(this));
            btn.addEventListener('mouseleave', this.handleButtonLeave.bind(this));
        });

        // Efectos para tarjetas de servicio
        this.elements.serviceCards.forEach(card => {
            card.addEventListener('mouseenter', this.handleServiceCardHover.bind(this));
            card.addEventListener('mouseleave', this.handleServiceCardLeave.bind(this));
        });

        // Efectos para tarjetas de año
        this.elements.yearCards.forEach(card => {
            card.addEventListener('mouseenter', this.handleYearCardHover.bind(this));
        });
    }

    /**
     * Manejar hover de botones
     */
    handleButtonHover(event) {
        const btn = event.target;
        const ripple = document.createElement('span');
        const rect = btn.getBoundingClientRect();
        
        ripple.style.cssText = `
            position: absolute;
            width: 10px;
            height: 10px;
            background: rgba(255, 255, 255, 0.6);
            border-radius: 50%;
            transform: scale(0);
            pointer-events: none;
            z-index: 1;
        `;
        
        btn.appendChild(ripple);
        
        ripple.animate([
            { transform: 'scale(0)', opacity: 1 },
            { transform: 'scale(20)', opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => ripple.remove();
    }

    /**
     * Manejar salida de hover de botones
     */
    handleButtonLeave(event) {
        // Limpiar efectos residuales
        const ripples = event.target.querySelectorAll('span');
        ripples.forEach(ripple => {
            if (ripple.style.position === 'absolute') {
                ripple.remove();
            }
        });
    }

    /**
     * Manejar hover de tarjetas de servicio
     */
    handleServiceCardHover(event) {
        const card = event.target.closest('.service-card');
        if (!card) return;

        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.animate([
                { transform: 'scale(1) rotate(0deg)' },
                { transform: 'scale(1.1) rotate(10deg)' }
            ], {
                duration: 300,
                fill: 'both',
                easing: 'ease-out'
            });
        }

        // Efecto de brillo
        this.addShineEffect(card);
    }

    /**
     * Manejar salida de hover de tarjetas de servicio
     */
    handleServiceCardLeave(event) {
        const card = event.target.closest('.service-card');
        if (!card) return;

        const icon = card.querySelector('.service-icon');
        if (icon) {
            icon.animate([
                { transform: 'scale(1.1) rotate(10deg)' },
                { transform: 'scale(1) rotate(0deg)' }
            ], {
                duration: 300,
                fill: 'both',
                easing: 'ease-out'
            });
        }
    }

    /**
     * Manejar hover de tarjetas de año
     */
    handleYearCardHover(event) {
        const card = event.target.closest('.year-card');
        if (!card) return;

        const highlights = card.querySelectorAll('.highlight-item');
        highlights.forEach((highlight, index) => {
            setTimeout(() => {
                highlight.animate([
                    { transform: 'scale(1)', backgroundColor: 'var(--bg-pink-light)' },
                    { transform: 'scale(1.05)', backgroundColor: 'var(--primary-color)' }
                ], {
                    duration: 200,
                    fill: 'both',
                    easing: 'ease-out'
                });
            }, index * 50);
        });
    }

    /**
     * Agregar efecto de brillo
     */
    addShineEffect(element) {
        const shine = document.createElement('div');
        shine.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            z-index: 1;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(shine);
        
        shine.animate([
            { left: '-100%' },
            { left: '100%' }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => shine.remove();
    }

    /**
     * Manejar scroll suave
     */
    handleSmoothScroll(event) {
        const btn = event.target.closest('[data-scroll-to]');
        if (!btn) return;
        
        event.preventDefault();
        const targetId = btn.getAttribute('data-scroll-to');
        const target = document.getElementById(targetId);
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    /**
     * Throttle para resize
     */
    throttleResize() {
        if (this.resizeTimeoutId) {
            clearTimeout(this.resizeTimeoutId);
        }
        
        this.resizeTimeoutId = setTimeout(() => {
            this.handleResize();
        }, 250);
    }

    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        // Reposicionar elementos flotantes
        this.repositionFloatingElements();
        
        // Recalcular animaciones si es necesario
        this.recalculateAnimations();
        
        console.log('🔄 Página redimensionada y optimizada');
    }

    /**
     * Reposicionar elementos flotantes
     */
    repositionFloatingElements() {
        this.elements.floatingElements.forEach(element => {
            element.style.top = `${Math.random() * 80 + 10}%`;
            element.style.left = `${Math.random() * 80 + 10}%`;
        });
    }

    /**
     * Recalcular animaciones
     */
    recalculateAnimations() {
        // Reset de animaciones en viewports pequeños
        if (window.innerWidth < 768) {
            document.documentElement.style.setProperty('--animation-duration', '0.4s');
        } else {
            document.documentElement.style.setProperty('--animation-duration', '0.8s');
        }
    }

    /**
     * Optimización de performance
     */
    optimizePerformance() {
        // Pausar animaciones cuando no están visibles
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAnimations();
            } else {
                this.resumeAnimations();
            }
        });

        // Reducir animaciones en dispositivos de bajo rendimiento
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
            this.reduceAnimations();
        }
    }

    /**
     * Pausar animaciones
     */
    pauseAnimations() {
        document.documentElement.style.animationPlayState = 'paused';
        this.elements.floatingElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    }

    /**
     * Reanudar animaciones
     */
    resumeAnimations() {
        document.documentElement.style.animationPlayState = 'running';
        this.elements.floatingElements.forEach(el => {
            el.style.animationPlayState = 'running';
        });
    }

    /**
     * Reducir animaciones para mejor performance
     */
    reduceAnimations() {
        document.documentElement.style.setProperty('--animation-duration', '0.3s');
        this.config.animationDuration = 400;
        this.config.staggerDelay = 50;
    }

    /**
     * Lazy loading para imágenes
     */
    initializeLazyLoading() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });

            this.observers.push(imageObserver);
        }
    }

    /**
     * Manejo de errores
     */
    handleError(error, context = 'general') {
        console.warn(`⚠️ Error en ${context}:`, error);
        
        // Fallback para funcionalidades críticas
        if (context === 'animation') {
            this.enableFallbackMode();
        }
    }

    /**
     * Modo fallback para compatibilidad
     */
    enableFallbackMode() {
        console.log('🔧 Activando modo fallback');
        
        // Desactivar animaciones complejas
        document.documentElement.classList.add('fallback-mode');
        
        // CSS para modo fallback
        const fallbackStyles = `
            .fallback-mode * {
                animation: none !important;
                transition: opacity 0.3s ease, transform 0.3s ease !important;
            }
        `;
        
        const style = document.createElement('style');
        style.textContent = fallbackStyles;
        document.head.appendChild(style);
    }

    /**
     * Cleanup y liberación de recursos
     */
    cleanup() {
        console.log('🧹 Limpiando recursos...');
        
        // Cancelar animation frames
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Limpiar timeouts
        if (this.resizeTimeoutId) {
            clearTimeout(this.resizeTimeoutId);
        }
        
        // Desconectar observers
        this.observers.forEach(observer => {
            if (observer && typeof observer.disconnect === 'function') {
                observer.disconnect();
            }
        });
        
        // Remover event listeners
        window.removeEventListener('resize', this.throttleResize);
        document.removeEventListener('click', this.handleSmoothScroll);
        
        // Limpiar tooltips
        if (this.currentTooltip) {
            this.currentTooltip.remove();
        }
        
        // Limpiar elementos flotantes
        const floatingContainer = document.querySelector('.floating-elements');
        if (floatingContainer) {
            floatingContainer.remove();
        }
        
        this.isInitialized = false;
    }

    /**
     * Método de utilidad para debugging
     */
    debug() {
        return {
            initialized: this.isInitialized,
            elements: this.elements,
            observers: this.observers.length,
            config: this.config
        };
    }
}

/**
 * Inicialización cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
    try {
        // Crear instancia principal
        window.esteticaSalonPage = new EsteticaSalonPage();
        
        // Optimizaciones adicionales
        window.esteticaSalonPage.optimizePerformance();
        window.esteticaSalonPage.initializeLazyLoading();
        
    } catch (error) {
        console.error('❌ Error al inicializar la página:', error);
        
        // Fallback básico
        document.body.classList.add('js-disabled');
    }
});

/**
 * Service Worker registration (opcional)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('✅ Service Worker registrado');
            })
            .catch(error => {
                console.log('❌ Service Worker falló:', error);
            });
    });
}

/**
 * Utilidades adicionales
 */
const EsteticaUtils = {
    /**
     * Formatear números para estadísticas
     */
    formatNumber(num) {
        return new Intl.NumberFormat('es-UY').format(num);
    },

    /**
     * Detectar si el dispositivo soporta hover
     */
    supportsHover() {
        return window.matchMedia('(hover: hover)').matches;
    },

    /**
     * Detectar si prefiere animaciones reducidas
     */
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },

    /**
     * Generar ID único
     */
    generateId() {
        return 'estetica-' + Math.random().toString(36).substr(2, 9);
    },

    /**
     * Throttle function
     */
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
    },

    /**
     * Debounce function
     */
    debounce(func, delay) {
        let timeoutId;
        return function() {
            const args = arguments;
            const context = this;
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(context, args), delay);
        }
    }
};

// Exportar para uso global
window.EsteticaUtils = EsteticaUtils;