/**
 * Sistemas de Climatización - Controlador de Animaciones CORREGIDO
 * FIX: Eliminado parallax de elementos flotantes para evitar conflictos con scroll
 */

class ClimatizacionController {
    constructor() {
        this.isInitialized = false;
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.animationElements = [];
        this.celebrationActive = false;
        this.resizeTimeout = null;
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        // FIX: NO aplicar CSS fixes que interfieren con scroll
        // this.applyCSSFixes(); <- REMOVIDO
        
        this.setupEventListeners();
        this.initializeIntersectionObserver();
        this.setupCardAnimations();
        this.setupTechnicalDiagram();
        this.setupFloatingElements();
        this.setupPerformanceOptimizations();
        
        this.isInitialized = true;
        
        // Trigger inicial para elementos visibles
        this.checkInitialVisibility();
        
        console.log('🌡️ Sistema de Climatización inicializado correctamente');
    }

    /**
     * FIX: Método applyCSSFixes() REMOVIDO completamente
     * Este método estaba causando conflictos con el scroll natural del navegador
     */

    /**
     * Configuración de event listeners CORREGIDA
     */
    setupEventListeners() {
        // Resize handler optimizado
        window.addEventListener('resize', () => {
            if (this.resizeTimeout) clearTimeout(this.resizeTimeout);
            this.resizeTimeout = setTimeout(() => this.handleResize(), 150);
        }, { passive: true });

        // FIX: Scroll handler COMPLETAMENTE REMOVIDO
        // El parallax de elementos flotantes causaba conflictos con el scroll del navegador
        // window.addEventListener('scroll', ...) <- REMOVIDO

        // Click handlers para botones CTA
        document.querySelectorAll('.cta-button, .cta-button-large').forEach(button => {
            button.addEventListener('click', (e) => this.handleCTAClick(e));
        });

        // Hover effects para tarjetas de año
        document.querySelectorAll('.year-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => this.handleCardHover(e));
            card.addEventListener('mouseleave', (e) => this.handleCardLeave(e));
        });

        // Click en componentes del diagrama técnico
        document.querySelectorAll('.diagram-component').forEach(component => {
            component.addEventListener('click', (e) => this.handleDiagramClick(e));
        });
    }

    /**
     * Configuración del Intersection Observer
     */
    initializeIntersectionObserver() {
        if (!window.IntersectionObserver) {
            console.warn('IntersectionObserver no soportado, usando fallback');
            this.fallbackAnimation();
            return;
        }

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.triggerElementAnimation(entry.target);
                }
            });
        }, this.observerOptions);

        // Observar elementos animables
        this.observeElements();
    }

    /**
     * Observar elementos para animación
     */
    observeElements() {
        const elements = [
            '.year-card',
            '.concept-card',
            '.hero-content',
            '.hero-visual',
            '.section-title',
            '.technical-diagram'
        ];

        elements.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                this.observer.observe(element);
                this.animationElements.push(element);
            });
        });
    }

    /**
     * Trigger de animación para elemento
     */
    triggerElementAnimation(element) {
        if (element.classList.contains('animated')) return;

        const animationClass = this.getAnimationClass(element);
        element.style.opacity = '0';
        element.style.transform = this.getInitialTransform(animationClass);

        // Delay escalonado para múltiples elementos
        const delay = this.getAnimationDelay(element);
        
        setTimeout(() => {
            element.classList.add('animated', animationClass);
            element.style.opacity = '1';
            element.style.transform = 'none';
            element.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        }, delay);

        // Efecto especial para tarjetas de año
        if (element.classList.contains('year-card')) {
            this.addSpecialCardEffects(element);
        }
    }

    /**
     * Obtener clase de animación según el elemento
     */
    getAnimationClass(element) {
        if (element.classList.contains('hero-content')) return 'fade-in-left';
        if (element.classList.contains('hero-visual')) return 'fade-in-right';
        if (element.classList.contains('year-card')) return 'fade-in-up';
        if (element.classList.contains('concept-card')) return 'fade-in-up';
        return 'fade-in-up';
    }

    /**
     * Obtener transformación inicial
     */
    getInitialTransform(animationClass) {
        switch (animationClass) {
            case 'fade-in-left': return 'translateX(-50px)';
            case 'fade-in-right': return 'translateX(50px)';
            case 'fade-in-up': return 'translateY(50px)';
            default: return 'translateY(30px)';
        }
    }

    /**
     * Obtener delay de animación
     */
    getAnimationDelay(element) {
        if (element.classList.contains('year-card')) {
            const index = Array.from(element.parentNode.children).indexOf(element);
            return index * 200;
        }
        if (element.classList.contains('concept-card')) {
            const index = Array.from(element.parentNode.children).indexOf(element);
            return index * 150;
        }
        return 0;
    }

    /**
     * Efectos especiales para tarjetas
     */
    addSpecialCardEffects(card) {
        // Efecto de partículas técnicas
        setTimeout(() => {
            this.createTechnicalParticles(card);
        }, 300);

        // Efecto de scan line
        const scanLine = document.createElement('div');
        scanLine.className = 'technical-highlight';
        scanLine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--primary-color), transparent);
            animation: scanLine 2s ease-in-out;
        `;
        
        card.style.position = 'relative';
        card.appendChild(scanLine);
        
        setTimeout(() => scanLine.remove(), 2000);
    }

    /**
     * Crear partículas técnicas
     */
    createTechnicalParticles(container) {
        const particles = ['❄️', '🌡️', '⚡', '🔧', '⚙️'];
        
        for (let i = 0; i < 3; i++) {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.style.cssText = `
                position: absolute;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                font-size: 1.2rem;
                pointer-events: none;
                opacity: 0.7;
                animation: particleFloat 3s ease-out forwards;
                z-index: 10;
            `;
            
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 3000);
        }
    }

    /**
     * Configuración de animaciones de tarjetas
     */
    setupCardAnimations() {
        // Añadir estilos dinámicos para partículas
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0;
                }
                50% {
                    opacity: 0.7;
                }
                100% {
                    transform: translateY(-50px) rotate(360deg);
                    opacity: 0;
                }
            }
            
            @keyframes scanLine {
                0% { left: -100%; }
                100% { left: 100%; }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Configuración del diagrama técnico
     */
    setupTechnicalDiagram() {
        const diagram = document.querySelector('.technical-diagram');
        if (!diagram) return;

        // Animación de flujos
        const flows = diagram.querySelectorAll('.diagram-flow');
        flows.forEach((flow, index) => {
            flow.style.animationDelay = `${index * 0.5}s`;
        });

        // Efecto de datos en tiempo real
        this.simulateRealTimeData();
    }

    /**
     * Simular datos en tiempo real
     */
    simulateRealTimeData() {
        const components = document.querySelectorAll('.diagram-component');
        
        setInterval(() => {
            components.forEach(component => {
                // Simular parpadeo de actividad
                if (Math.random() > 0.7) {
                    component.style.boxShadow = '0 0 20px rgba(38, 198, 218, 0.8)';
                    setTimeout(() => {
                        component.style.boxShadow = '';
                    }, 500);
                }
            });
        }, 3000);
    }

    /**
     * FIX: Configuración de elementos flotantes SIN parallax
     */
    setupFloatingElements() {
        const elements = document.querySelectorAll('.floating-element');
        
        elements.forEach((element, index) => {
            // Variación en velocidad de animación
            const duration = 6 + (index % 3) * 2;
            element.style.animationDuration = `${duration}s`;
            
            // FIX: NO usar will-change que puede causar problemas
            // FIX: NO almacenar posiciones iniciales (no hay parallax)
        });
    }

    /**
     * Optimizaciones de performance
     */
    setupPerformanceOptimizations() {
        // Pausar animaciones cuando la pestaña no está visible
        document.addEventListener('visibilitychange', () => {
            const elements = document.querySelectorAll('.floating-element, .diagram-flow');
            
            if (document.hidden) {
                elements.forEach(el => {
                    el.style.animationPlayState = 'paused';
                });
            } else {
                elements.forEach(el => {
                    el.style.animationPlayState = 'running';
                });
            }
        });

        // Reducir animaciones en dispositivos de bajos recursos
        if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) {
            document.body.classList.add('reduce-animations');
            
            const style = document.createElement('style');
            style.textContent = `
                .reduce-animations * {
                    animation-duration: 0.5s !important;
                    transition-duration: 0.3s !important;
                }
                .reduce-animations .floating-element {
                    animation: none !important;
                    transform: none !important;
                }
            `;
            document.head.appendChild(style);
        }

        // Optimización para modo de movimiento reducido
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach(el => {
                el.style.animation = 'none';
                el.style.transform = 'none';
            });
        }
    }

    /**
     * Handler para clics en CTA
     */
    handleCTAClick(event) {
        const button = event.target.closest('.cta-button, .cta-button-large');
        
        // Efecto de celebración
        this.triggerCelebration(button);
        
        // Efecto visual en el botón
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
        
        console.log('🚀 Acción CTA activada');
    }

    /**
     * Trigger de celebración
     */
    triggerCelebration(element) {
        if (this.celebrationActive) return;
        this.celebrationActive = true;

        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Crear partículas de celebración
        for (let i = 0; i < 15; i++) {
            this.createCelebrationParticle(centerX, centerY, i);
        }

        setTimeout(() => {
            this.celebrationActive = false;
        }, 1000);
    }

    /**
     * Crear partícula de celebración
     */
    createCelebrationParticle(x, y, index) {
        const particle = document.createElement('div');
        const icons = ['🎉', '✨', '🌟', '💫', '🔥', '❄️', '⚡'];
        
        particle.textContent = icons[index % icons.length];
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 1.5rem;
            pointer-events: none;
            z-index: 9999;
            animation: celebrationBurst 1s ease-out forwards;
        `;
        
        const angle = (index / 15) * Math.PI * 2;
        const velocity = 100 + Math.random() * 50;
        
        particle.style.setProperty('--angle', `${angle}rad`);
        particle.style.setProperty('--velocity', `${velocity}px`);
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }

    /**
     * Handler para hover en tarjetas
     */
    handleCardHover(event) {
        const card = event.target.closest('.year-card');
        const yearNumber = card.dataset.year;
        
        // Efecto de temperatura según el año
        const tempEffect = this.getTemperatureEffect(yearNumber);
        card.style.boxShadow = `0 10px 40px ${tempEffect.shadow}`;
        
        // Crear indicador de temperatura
        this.showTemperatureIndicator(card, tempEffect);
    }

    /**
     * Handler para salida de hover
     */
    handleCardLeave(event) {
        const card = event.target.closest('.year-card');
        card.style.boxShadow = '';
        
        // Remover indicador de temperatura
        const indicator = card.querySelector('.temp-indicator');
        if (indicator) indicator.remove();
    }

    /**
     * Obtener efecto de temperatura
     */
    getTemperatureEffect(year) {
        const effects = {
            '1': { shadow: 'rgba(33, 150, 243, 0.4)', class: 'temp-neutral', text: 'Fundamentos' },
            '2': { shadow: 'rgba(2, 119, 189, 0.4)', class: 'temp-cold', text: 'Refrigeración' },
            '3': { shadow: 'rgba(244, 67, 54, 0.4)', class: 'temp-hot', text: 'Industrial' }
        };
        return effects[year] || effects['1'];
    }

    /**
     * Mostrar indicador de temperatura
     */
    showTemperatureIndicator(card, effect) {
        let indicator = card.querySelector('.temp-indicator');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.className = `temp-indicator ${effect.class}`;
            indicator.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                z-index: 10;
                animation: fadeInScale 0.3s ease-out;
            `;
            card.appendChild(indicator);
        }
        indicator.textContent = effect.text;
    }

    /**
     * Handler para clics en diagrama
     */
    handleDiagramClick(event) {
        const component = event.target.closest('.diagram-component');
        const componentName = component.querySelector('span').textContent;
        
        // Efecto visual
        component.style.transform = 'scale(1.1)';
        component.style.background = 'rgba(38, 198, 218, 0.3)';
        
        setTimeout(() => {
            component.style.transform = '';
            component.style.background = '';
        }, 300);
        
        console.log(`🔧 Componente seleccionado: ${componentName}`);
    }

    /**
     * FIX: handleScroll() COMPLETAMENTE REMOVIDO
     * El parallax causaba conflictos con el scroll del navegador
     */

    /**
     * Handler para resize CORREGIDO
     */
    handleResize() {
        // Reajustar elementos que dependen del tamaño de pantalla
        this.adjustResponsiveElements();
        
        // FIX: NO reajustar CSS fixes (método removido)
    }

    /**
     * Ajustar elementos responsivos
     */
    adjustResponsiveElements() {
        const isMobile = window.innerWidth < 768;
        
        // Ajustar elementos flotantes en móviles
        document.querySelectorAll('.floating-element').forEach(element => {
            element.style.fontSize = isMobile ? '1.2rem' : '2rem';
        });
        
        // Ajustar altura del hero en móviles si es necesario
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && isMobile) {
            heroSection.style.minHeight = '100vh';
        }
    }

    /**
     * Verificar visibilidad inicial
     */
    checkInitialVisibility() {
        setTimeout(() => {
            this.animationElements.forEach(element => {
                const rect = element.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible && !element.classList.contains('animated')) {
                    this.triggerElementAnimation(element);
                }
            });
        }, 100);
    }

    /**
     * Fallback para navegadores sin Intersection Observer
     */
    fallbackAnimation() {
        const elements = document.querySelectorAll('.year-card, .concept-card, .hero-content');
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('fade-in-up');
            }, index * 200);
        });
    }

    /**
     * Cleanup de recursos
     */
    destroy() {
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Limpiar timeouts
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        // Limpiar event listeners
        window.removeEventListener('resize', this.handleResize);
        
        this.isInitialized = false;
        console.log('🧹 Recursos limpiados');
    }
}

// Inicialización automática cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.climatizacionController = new ClimatizacionController();
});

// Añadir estilos de animación adicionales
document.addEventListener('DOMContentLoaded', () => {
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        @keyframes fadeInScale {
            0% {
                opacity: 0;
                transform: scale(0.5);
            }
            100% {
                opacity: 1;
                transform: scale(1);
            }
        }
        
        @keyframes celebrationBurst {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(
                    calc(cos(var(--angle)) * var(--velocity)),
                    calc(sin(var(--angle)) * var(--velocity))
                ) scale(0.5);
                opacity: 0;
            }
        }
        
        .animated {
            animation-fill-mode: forwards !important;
        }
    `;
    document.head.appendChild(additionalStyles);
});