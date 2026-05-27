// Sistema de animaciones para Comercio y Ventas
class ComercioVentasAnimations {
    constructor() {
        this.observers = [];
        this.animationElements = [];
        this.isInitialized = false;
        this.celebrationActive = false;
        
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupIntersectionObservers();
            this.setupCounters();
            this.setupProgressBars();
            this.setupScrollAnimations();
            this.setupInteractiveEffects();
            this.setupCelebrationEffects();
            this.initializeAnimationClasses();
            
            this.isInitialized = true;
            console.log('Comercio y Ventas animations initialized');
        });

        // Cleanup al cambiar de página
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });
    }

    // Configurar observadores de intersección para animaciones de entrada
    setupIntersectionObservers() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '50px 0px -50px 0px'
        };

        // Observador principal para elementos animados
        const mainObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger específico para diferentes tipos de elementos
                    if (entry.target.classList.contains('stat-item')) {
                        this.animateStatCounter(entry.target);
                    }
                    
                    if (entry.target.classList.contains('skill-card')) {
                        this.animateSkillCard(entry.target);
                    }
                    
                    if (entry.target.classList.contains('year-card')) {
                        this.animateTimelineCard(entry.target);
                    }
                }
            });
        }, observerOptions);

        this.observers.push(mainObserver);

        // Aplicar clases de animación y observar elementos
        this.setupAnimationElements(mainObserver);
    }

    setupAnimationElements(observer) {
        // Stats section
        const stats = document.querySelectorAll('.stat-item');
        stats.forEach((stat, index) => {
            stat.classList.add('fade-in-up');
            stat.style.animationDelay = `${index * 0.2}s`;
            observer.observe(stat);
        });

        // Skills cards
        const skills = document.querySelectorAll('.skill-card');
        skills.forEach((skill, index) => {
            skill.classList.add('scale-in');
            skill.style.animationDelay = `${index * 0.3}s`;
            observer.observe(skill);
        });

        // Timeline cards
        const timelineCards = document.querySelectorAll('.year-card');
        timelineCards.forEach((card, index) => {
            const isEven = index % 2 === 0;
            card.classList.add(isEven ? 'fade-in-left' : 'fade-in-right');
            card.style.animationDelay = `${index * 0.4}s`;
            observer.observe(card);
        });

        // Otros elementos
        const fadeElements = document.querySelectorAll('.hero-visual, .cta-visual, .section-header');
        fadeElements.forEach((element, index) => {
            element.classList.add('fade-in-up');
            element.style.animationDelay = `${index * 0.2}s`;
            observer.observe(element);
        });
    }

    // Configurar contadores animados
    setupCounters() {
        const counterElements = document.querySelectorAll('.stat-number[data-count]');
        
        counterElements.forEach(element => {
            element.dataset.originalCount = element.dataset.count;
            element.textContent = '0';
        });
    }

    animateStatCounter(statElement) {
        const numberElement = statElement.querySelector('.stat-number[data-count]');
        if (!numberElement || numberElement.classList.contains('counted')) return;

        const targetValue = parseInt(numberElement.dataset.count);
        const duration = 2000; // 2 segundos
        const steps = 60;
        const stepValue = targetValue / steps;
        const stepDuration = duration / steps;

        let currentValue = 0;
        numberElement.classList.add('counted');

        const counter = setInterval(() => {
            currentValue += stepValue;
            
            if (currentValue >= targetValue) {
                numberElement.textContent = targetValue + (numberElement.textContent.includes('%') ? '' : '');
                clearInterval(counter);
            } else {
                const displayValue = Math.floor(currentValue);
                const suffix = numberElement.textContent.includes('%') ? '%' : 
                              numberElement.textContent.includes('+') ? '+' : '';
                numberElement.textContent = displayValue + suffix;
            }
        }, stepDuration);

        // Efecto de celebración al completar
        setTimeout(() => {
            this.createCelebrationBurst(statElement);
        }, duration + 200);
    }

    // Configurar barras de progreso
    setupProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar[data-progress]');
        
        progressBars.forEach(bar => {
            bar.style.width = '0%';
        });
    }

    animateSkillCard(skillCard) {
        const progressBar = skillCard.querySelector('.progress-bar[data-progress]');
        if (!progressBar || progressBar.classList.contains('animated')) return;

        const targetProgress = parseInt(progressBar.dataset.progress);
        progressBar.classList.add('animated');

        // Animar la barra de progreso
        setTimeout(() => {
            progressBar.style.width = targetProgress + '%';
        }, 300);

        // Efecto hover mejorado
        this.enhanceSkillCardInteraction(skillCard);
    }

    enhanceSkillCardInteraction(skillCard) {
        let isHovering = false;

        const handleMouseEnter = () => {
            if (isHovering) return;
            isHovering = true;

            // Crear partículas de habilidad
            this.createSkillParticles(skillCard);
            
            // Efecto de pulso en el icono
            const icon = skillCard.querySelector('.skill-icon');
            if (icon) {
                icon.style.animation = 'pulse 0.6s ease-in-out';
            }
        };

        const handleMouseLeave = () => {
            isHovering = false;
            
            const icon = skillCard.querySelector('.skill-icon');
            if (icon) {
                icon.style.animation = '';
            }
        };

        skillCard.addEventListener('mouseenter', handleMouseEnter);
        skillCard.addEventListener('mouseleave', handleMouseLeave);

        // Guardar referencias para cleanup
        skillCard._eventListeners = {
            mouseenter: handleMouseEnter,
            mouseleave: handleMouseLeave
        };
    }

    // Animaciones de timeline
    animateTimelineCard(timelineCard) {
        const subjects = timelineCard.querySelectorAll('.subject-item');
        
        subjects.forEach((subject, index) => {
            setTimeout(() => {
                subject.style.transform = 'translateX(0)';
                subject.style.opacity = '1';
                
                // Efecto de aparecer gradualmente
                subject.style.transition = 'all 0.4s ease-out';
                subject.style.transform = 'scale(1.05)';
                
                setTimeout(() => {
                    subject.style.transform = 'scale(1)';
                }, 200);
                
            }, index * 100);
        });

        // Inicializar efectos hover para materias
        subjects.forEach(subject => {
            subject.addEventListener('mouseenter', () => {
                subject.style.background = 'linear-gradient(135deg, var(--primary-color), var(--primary-light))';
                subject.style.color = 'white';
                subject.style.transform = 'scale(1.05)';
            });

            subject.addEventListener('mouseleave', () => {
                subject.style.background = 'var(--bg-gray-50)';
                subject.style.color = '';
                subject.style.transform = 'scale(1)';
            });
        });
    }

    // Configurar efectos de scroll
    setupScrollAnimations() {
        let ticking = false;

        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.updateScrollEffects();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Parallax para elementos flotantes
        this.setupParallaxEffects();
    }

    updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Efecto parallax en hero
        const heroVisual = document.querySelector('.hero-visual');
        if (heroVisual) {
            heroVisual.style.transform = `translateY(${rate * 0.3}px)`;
        }

        // Actualizar elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.05);
            element.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
        });
    }

    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.business-card, .success-illustration');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('parallax-active');
                }
            });
        });

        parallaxElements.forEach(element => {
            observer.observe(element);
        });

        this.observers.push(observer);
    }

    // Efectos interactivos
    setupInteractiveEffects() {
        this.setupButtonEffects();
        this.setupHoverEffects();
        this.setupClickEffects();
    }

    setupButtonEffects() {
        const buttons = document.querySelectorAll('.cta-button');
        
        buttons.forEach(button => {
            // Efecto ripple
            button.addEventListener('click', (e) => {
                this.createRippleEffect(e, button);
            });

            // Efecto hover mejorado
            button.addEventListener('mouseenter', () => {
                button.style.transform = 'translateY(-3px) scale(1.05)';
            });

            button.addEventListener('mouseleave', () => {
                button.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    setupHoverEffects() {
        // Timeline markers
        const timelineMarkers = document.querySelectorAll('.timeline-marker');
        timelineMarkers.forEach(marker => {
            marker.addEventListener('mouseenter', () => {
                marker.style.transform = 'translateX(-50%) scale(1.2) rotate(360deg)';
                marker.style.transition = 'transform 0.6s ease-out';
            });

            marker.addEventListener('mouseleave', () => {
                marker.style.transform = 'translateX(-50%) scale(1) rotate(0deg)';
            });
        });
    }

    setupClickEffects() {
        // Stats cards
        const statItems = document.querySelectorAll('.stat-item');
        statItems.forEach(stat => {
            stat.addEventListener('click', () => {
                this.createCelebrationBurst(stat, 'success');
            });
        });
    }

    // Efectos de celebración
    setupCelebrationEffects() {
        // Auto-celebración en elementos importantes
        setTimeout(() => {
            const heroTitle = document.querySelector('.hero-title');
            if (heroTitle && this.isElementInViewport(heroTitle)) {
                this.createFloatingText('¡Bienvenido!', heroTitle);
            }
        }, 3000);
    }

    createCelebrationBurst(element, type = 'primary') {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const colors = {
            primary: ['#2563eb', '#3b82f6', '#60a5fa'],
            success: ['#10b981', '#34d399', '#6ee7b7'],
            secondary: ['#f97316', '#fb923c', '#fdba74']
        };

        const particleColors = colors[type] || colors.primary;

        for (let i = 0; i < 12; i++) {
            this.createParticle(centerX, centerY, particleColors[i % particleColors.length]);
        }

        // Efecto de flash
        element.style.boxShadow = `0 0 30px ${particleColors[0]}`;
        setTimeout(() => {
            element.style.boxShadow = '';
        }, 300);
    }

    createParticle(x, y, color) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            top: ${y}px;
            left: ${x}px;
            width: 8px;
            height: 8px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            animation: particleExplode 1s ease-out forwards;
        `;

        document.body.appendChild(particle);

        // Dirección aleatoria
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const gravity = 0.5;

        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;
        let currentX = x;
        let currentY = y;

        const animate = () => {
            currentX += vx * 0.016;
            currentY += vy * 0.016;
            vy += gravity;

            particle.style.left = currentX + 'px';
            particle.style.top = currentY + 'px';
            particle.style.opacity = Math.max(0, parseFloat(particle.style.opacity || 1) - 0.02);

            if (parseFloat(particle.style.opacity) > 0 && currentY < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                document.body.removeChild(particle);
            }
        };

        requestAnimationFrame(animate);
    }

    createSkillParticles(skillCard) {
        const rect = skillCard.getBoundingClientRect();
        const icon = skillCard.querySelector('.skill-icon');
        
        if (!icon) return;

        const iconRect = icon.getBoundingClientRect();
        const centerX = iconRect.left + iconRect.width / 2;
        const centerY = iconRect.top + iconRect.height / 2;

        // Crear mini partículas alrededor del icono
        for (let i = 0; i < 6; i++) {
            setTimeout(() => {
                this.createParticle(
                    centerX + (Math.random() - 0.5) * 20,
                    centerY + (Math.random() - 0.5) * 20,
                    '#10b981'
                );
            }, i * 100);
        }
    }

    createFloatingText(text, targetElement) {
        const floatingText = document.createElement('div');
        floatingText.textContent = text;
        floatingText.style.cssText = `
            position: fixed;
            top: ${targetElement.getBoundingClientRect().top - 30}px;
            left: 50%;
            transform: translateX(-50%);
            color: var(--secondary-color);
            font-weight: bold;
            font-size: 1.2rem;
            pointer-events: none;
            z-index: 10000;
            animation: floatUp 2s ease-out forwards;
        `;

        document.body.appendChild(floatingText);

        setTimeout(() => {
            if (floatingText.parentNode) {
                document.body.removeChild(floatingText);
            }
        }, 2000);
    }

    createRippleEffect(event, button) {
        const ripple = document.createElement('div');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;

        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);

        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    // Utilidades
    initializeAnimationClasses() {
        // Añadir estilos CSS dinámicamente para animaciones
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleExplode {
                0% {
                    transform: scale(1);
                    opacity: 1;
                }
                100% {
                    transform: scale(0);
                    opacity: 0;
                }
            }

            @keyframes floatUp {
                0% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                100% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-50px);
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

            .parallax-active {
                animation: gentleFloat 6s ease-in-out infinite;
            }

            @keyframes gentleFloat {
                0%, 100% {
                    transform: translateY(0px);
                }
                50% {
                    transform: translateY(-10px);
                }
            }

            .subject-item {
                transform: translateX(-20px);
                opacity: 0;
            }

            .chart-bar:nth-child(1) { --final-height: 40%; animation-delay: 0.2s; }
            .chart-bar:nth-child(2) { --final-height: 65%; animation-delay: 0.4s; }
            .chart-bar:nth-child(3) { --final-height: 85%; animation-delay: 0.6s; }
            .chart-bar:nth-child(4) { --final-height: 100%; animation-delay: 0.8s; }
        `;

        document.head.appendChild(style);
    }

    isElementInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // Manejo de eventos de redimensionamiento
    handleResize = () => {
        // Recalcular posiciones y animaciones según el nuevo tamaño
        this.updateResponsiveAnimations();
    }

    updateResponsiveAnimations() {
        const isMobile = window.innerWidth <= 768;
        
        // Ajustar animaciones para móviles
        if (isMobile) {
            // Reducir intensidad de animaciones en móviles
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach(element => {
                element.style.animationDuration = '30s';
                element.style.opacity = '0.05';
            });

            // Simplificar efectos de partículas en móviles
            this.celebrationActive = false;
        } else {
            // Restaurar animaciones completas en escritorio
            const floatingElements = document.querySelectorAll('.floating-element');
            floatingElements.forEach(element => {
                element.style.animationDuration = '20s';
                element.style.opacity = '0.1';
            });

            this.celebrationActive = true;
        }

        // Actualizar posiciones de elementos animados
        this.recalculateAnimationPositions();
    }

    recalculateAnimationPositions() {
        // Recalcular posiciones de elementos con animaciones basadas en posición
        const timelineCards = document.querySelectorAll('.timeline-content');
        timelineCards.forEach((card, index) => {
            card.style.transition = 'none';
            card.style.transform = 'translateX(0)';
            
            setTimeout(() => {
                card.style.transition = '';
            }, 100);
        });
    }

    // Optimización de rendimiento
    optimizeAnimations() {
        // Usar will-change para elementos que se van a animar
        const animatedElements = document.querySelectorAll(`
            .skill-card, .stat-item, .timeline-content, 
            .floating-element, .cta-button, .hero-visual
        `);

        animatedElements.forEach(element => {
            element.style.willChange = 'transform, opacity';
        });

        // Cleanup will-change después de las animaciones
        setTimeout(() => {
            animatedElements.forEach(element => {
                element.style.willChange = 'auto';
            });
        }, 5000);
    }

    // Efectos especiales para eventos específicos
    triggerSuccessAnimation() {
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            this.createCelebrationBurst(heroSection, 'success');
            this.createFloatingText('¡Excelente elección!', heroSection);
        }
    }

    triggerEnrollmentAnimation() {
        const ctaButtons = document.querySelectorAll('.cta-button.primary');
        ctaButtons.forEach((button, index) => {
            setTimeout(() => {
                this.createCelebrationBurst(button, 'secondary');
                button.style.transform = 'scale(1.1)';
                
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 200);
            }, index * 300);
        });

        // Mensaje de éxito flotante
        setTimeout(() => {
            this.createFloatingText('¡Tu futuro comienza aquí!', document.querySelector('main'));
        }, 1000);
    }

    // Gestión avanzada de animaciones por viewport
    setupAdvancedViewportAnimations() {
        const advancedObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const element = entry.target;
                const animationType = element.dataset.animation;
                
                if (entry.isIntersecting) {
                    switch(animationType) {
                        case 'counter':
                            this.animateStatCounter(element);
                            break;
                        case 'progress':
                            this.animateProgressBar(element);
                            break;
                        case 'typewriter':
                            this.animateTypewriter(element);
                            break;
                        case 'reveal':
                            this.animateReveal(element);
                            break;
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -100px 0px'
        });

        // Aplicar animaciones especiales
        const specialElements = document.querySelectorAll('[data-animation]');
        specialElements.forEach(element => {
            advancedObserver.observe(element);
        });

        this.observers.push(advancedObserver);
    }

    animateProgressBar(element) {
        const progress = element.dataset.progress || '0';
        element.style.width = progress + '%';
        
        // Efecto de brillo al completarse
        element.addEventListener('transitionend', () => {
            element.style.boxShadow = '0 0 20px var(--accent-green)';
            setTimeout(() => {
                element.style.boxShadow = '';
            }, 500);
        });
    }

    animateTypewriter(element) {
        const text = element.textContent;
        const speed = 50; // ms por caracter
        
        element.textContent = '';
        element.style.borderRight = '2px solid var(--primary-color)';
        
        let i = 0;
        const type = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // Remover cursor al finalizar
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        type();
    }

    animateReveal(element) {
        element.style.clipPath = 'inset(0 100% 0 0)';
        element.style.transition = 'clip-path 1s ease-out';
        
        setTimeout(() => {
            element.style.clipPath = 'inset(0 0% 0 0)';
        }, 100);
    }

    // Sistema de eventos personalizados
    setupCustomEvents() {
        // Evento cuando se completa una animación importante
        const completionEvent = new CustomEvent('animationComplete', {
            detail: { type: 'stats', timestamp: Date.now() }
        });

        // Evento de interacción del usuario
        const interactionEvent = new CustomEvent('userInteraction', {
            detail: { element: 'skill-card', action: 'hover' }
        });

        // Listeners para eventos personalizados
        document.addEventListener('animationComplete', (e) => {
            console.log('Animation completed:', e.detail);
            // Trigger efectos adicionales basados en completación
        });

        document.addEventListener('userInteraction', (e) => {
            console.log('User interaction:', e.detail);
            // Analytics o efectos basados en interacción
        });

        // Guardar referencias para cleanup
        this.customEvents = { completionEvent, interactionEvent };
    }

    // Efectos de temporización inteligente
    setupSmartTiming() {
        // Detectar si el usuario ha estado inactivo
        let lastActivity = Date.now();
        let inactivityTimer;

        const updateActivity = () => {
            lastActivity = Date.now();
            clearTimeout(inactivityTimer);
            
            inactivityTimer = setTimeout(() => {
                // Usuario inactivo por 10 segundos - mostrar animación de atención
                this.triggerAttentionAnimation();
            }, 10000);
        };

        document.addEventListener('mousemove', updateActivity);
        document.addEventListener('click', updateActivity);
        document.addEventListener('scroll', updateActivity);
        document.addEventListener('keypress', updateActivity);

        // Cleanup
        this._activityListeners = {
            mousemove: updateActivity,
            click: updateActivity,
            scroll: updateActivity,
            keypress: updateActivity
        };
    }

    triggerAttentionAnimation() {
        const ctaButtons = document.querySelectorAll('.cta-button:not(.animated)');
        if (ctaButtons.length > 0) {
            const randomButton = ctaButtons[Math.floor(Math.random() * ctaButtons.length)];
            randomButton.classList.add('animated');
            
            // Efecto de pulso suave
            randomButton.style.animation = 'pulse 2s ease-in-out 3';
            
            setTimeout(() => {
                randomButton.style.animation = '';
                randomButton.classList.remove('animated');
            }, 6000);
        }
    }

    // Cleanup y gestión de memoria
    cleanup() {
        console.log('Cleaning up Comercio y Ventas animations...');

        // Remover observers
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        this.observers = [];

        // Remover event listeners
        if (this._activityListeners) {
            Object.keys(this._activityListeners).forEach(event => {
                document.removeEventListener(event, this._activityListeners[event]);
            });
        }

        // Cleanup de elementos con event listeners personalizados
        const skillCards = document.querySelectorAll('.skill-card');
        skillCards.forEach(card => {
            if (card._eventListeners) {
                Object.keys(card._eventListeners).forEach(event => {
                    card.removeEventListener(event, card._eventListeners[event]);
                });
            }
        });

        // Limpiar animaciones activas
        const animatedElements = document.querySelectorAll('[style*="animation"]');
        animatedElements.forEach(element => {
            element.style.animation = '';
            element.style.willChange = 'auto';
        });

        // Remover partículas activas
        const particles = document.querySelectorAll('[style*="particleExplode"]');
        particles.forEach(particle => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        });

        this.isInitialized = false;
    }

    // Método para reinicializar si es necesario
    reinitialize() {
        if (this.isInitialized) {
            this.cleanup();
        }
        this.init();
    }

    // API pública para triggear animaciones específicas
    triggerAnimation(type, element = null) {
        switch(type) {
            case 'celebration':
                if (element) {
                    this.createCelebrationBurst(element);
                }
                break;
            case 'success':
                this.triggerSuccessAnimation();
                break;
            case 'enrollment':
                this.triggerEnrollmentAnimation();
                break;
            case 'attention':
                this.triggerAttentionAnimation();
                break;
            default:
                console.warn(`Animation type "${type}" not recognized`);
        }
    }
}

// Inicialización global
const comercioVentasAnimations = new ComercioVentasAnimations();

// API global para uso externo
window.ComercioVentasAPI = {
    triggerAnimation: (type, element) => comercioVentasAnimations.triggerAnimation(type, element),
    cleanup: () => comercioVentasAnimations.cleanup(),
    reinitialize: () => comercioVentasAnimations.reinitialize()
};

// Event listeners adicionales para casos específicos
document.addEventListener('DOMContentLoaded', () => {
    // Setup adicional después de que el DOM esté listo
    setTimeout(() => {
        comercioVentasAnimations.optimizeAnimations();
        comercioVentasAnimations.setupAdvancedViewportAnimations();
        comercioVentasAnimations.setupCustomEvents();
        comercioVentasAnimations.setupSmartTiming();
    }, 1000);

    // Event listeners para botones específicos
    const enrollButtons = document.querySelectorAll('.cta-button.primary');
    enrollButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            comercioVentasAnimations.triggerEnrollmentAnimation();
        });
    });

    // Configurar resize handler
    window.addEventListener('resize', comercioVentasAnimations.handleResize);
});

// Compatibilidad con sistemas de navegación SPA
if (typeof window !== 'undefined' && window.history) {
    window.addEventListener('popstate', () => {
        comercioVentasAnimations.reinitialize();
    });
}

// Export para módulos ES6 si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ComercioVentasAnimations;
}