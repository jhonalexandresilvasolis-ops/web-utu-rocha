/**
 * JavaScript para la página de Vehículos Eléctricos y Sistemas Híbridos
 * Maneja animaciones, efectos interactivos y optimización de rendimiento
 */

class ElectricVehicleAnimations {
    constructor() {
        this.initialized = false;
        this.observers = new Map();
        this.animationFrameId = null;
        this.resizeTimeoutId = null;
        
        // Configuración de animaciones
        this.config = {
            observerOptions: {
                threshold: [0, 0.25, 0.5, 0.75, 1],
                rootMargin: '-50px 0px'
            },
            animationDuration: 1000,
            staggerDelay: 200
        };
        
        this.init();
    }
    
    /**
     * Inicialización principal
     */
    init() {
        if (this.initialized) return;
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupObservers();
            this.initAnimations();
            this.setupEventListeners();
            this.startBackgroundAnimations();
            this.initialized = true;
        });
    }
    
    /**
     * Configurar observers para elementos visibles
     */
    setupObservers() {
        // Observer para tarjetas de años
        const yearCardsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    this.animateYearCard(entry.target, index);
                }
            });
        }, this.config.observerOptions);
        
        // Observer para tarjetas de características
        const featureCardsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    this.animateFeatureCard(entry.target, index);
                }
            });
        }, this.config.observerOptions);
        
        // Observer para estadísticas
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateStatCard(entry.target);
                }
            });
        }, this.config.observerOptions);
        
        // Registrar observers
        this.observers.set('yearCards', yearCardsObserver);
        this.observers.set('featureCards', featureCardsObserver);
        this.observers.set('stats', statsObserver);
        
        // Aplicar observers a elementos
        this.applyObservers();
    }
    
    /**
     * Aplicar observers a los elementos correspondientes
     */
    applyObservers() {
        // Tarjetas de años
        document.querySelectorAll('.year-card').forEach(card => {
            this.observers.get('yearCards').observe(card);
        });
        
        // Tarjetas de características
        document.querySelectorAll('.feature-card').forEach(card => {
            this.observers.get('featureCards').observe(card);
        });
        
        // Estadísticas
        document.querySelectorAll('.stat-card').forEach(card => {
            this.observers.get('stats').observe(card);
        });
    }
    
    /**
     * Inicializar animaciones generales
     */
    initAnimations() {
        this.initHeroAnimations();
        this.initProgressRings();
        this.initParallaxEffects();
    }
    
    /**
     * Animaciones del hero
     */
    initHeroAnimations() {
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroContent) {
            this.animateHeroContent(heroContent);
        }
        
        if (heroImage) {
            this.animateHeroImage(heroImage);
        }
        
        // Animación de las partículas de energía
        this.initEnergyParticles();
    }
    
    /**
     * Animar contenido del hero
     */
    animateHeroContent(element) {
        const children = element.querySelectorAll('.badge-container, .hero-title, .hero-subtitle, .hero-buttons, .hero-stats');
        
        children.forEach((child, index) => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                child.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
    
    /**
     * Animar imagen del hero
     */
    animateHeroImage(element) {
        element.style.opacity = '0';
        element.style.transform = 'scale(0.8) rotateY(20deg)';
        
        setTimeout(() => {
            element.style.transition = 'all 1.2s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'scale(1) rotateY(0deg)';
        }, 500);
    }
    
    /**
     * Inicializar partículas de energía
     */
    initEnergyParticles() {
        const energyFlow = document.querySelector('.energy-flow');
        if (!energyFlow) return;
        
        // Crear partículas adicionales dinámicas
        setInterval(() => {
            this.createEnergyParticle(energyFlow);
        }, 2000);
    }
    
    /**
     * Crear partícula de energía
     */
    createEnergyParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'energy-particle dynamic';
        particle.style.cssText = `
            position: absolute;
            width: 15px;
            height: 100%;
            background: rgba(57, 255, 138, 0.8);
            border-radius: 2px;
            left: -15px;
            animation: energyFlow 2s linear forwards;
        `;
        
        container.appendChild(particle);
        
        // Remover partícula después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 2000);
    }
    
    /**
     * Animar tarjeta de año
     */
    animateYearCard(card, index) {
        if (card.classList.contains('animated')) return;
        
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) rotateX(15deg)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) rotateX(0deg)';
            
            // Animar elementos internos
            this.animateCardContent(card);
            
            // Celebración para la última tarjeta
            if (index === 2) {
                setTimeout(() => this.createCelebration(card), 500);
            }
            
        }, index * this.config.staggerDelay);
        
        card.classList.add('animated');
    }
    
    /**
     * Animar contenido de tarjeta
     */
    animateCardContent(card) {
        const elements = card.querySelectorAll('.year-header, .year-content, .year-footer');
        
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.6s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 150);
        });
        
        // Animar lista de highlights
        const highlights = card.querySelectorAll('.year-highlights li');
        highlights.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 300 + (index * 100));
        });
    }
    
    /**
     * Animar tarjeta de características
     */
    animateFeatureCard(card, index) {
        if (card.classList.contains('animated')) return;
        
        const isLeft = index % 2 === 0;
        const translateX = isLeft ? '-50px' : '50px';
        
        card.style.opacity = '0';
        card.style.transform = `translateX(${translateX}) scale(0.9)`;
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'translateX(0) scale(1)';
            
            // Efecto de ondas en el icono
            const icon = card.querySelector('.feature-icon');
            if (icon) {
                this.createRippleEffect(icon);
            }
            
        }, index * 200);
        
        card.classList.add('animated');
    }
    
    /**
     * Animar tarjeta de estadísticas
     */
    animateStatCard(card) {
        if (card.classList.contains('animated')) return;
        
        const numberElement = card.querySelector('.stat-number');
        if (!numberElement) return;
        
        const targetValue = parseInt(numberElement.getAttribute('data-target'));
        
        // Animar la tarjeta
        card.style.opacity = '0';
        card.style.transform = 'scale(0.8) rotateY(20deg)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            card.style.opacity = '1';
            card.style.transform = 'scale(1) rotateY(0deg)';
            
            // Animar contador
            this.animateCounter(numberElement, targetValue);
            
        }, 200);
        
        card.classList.add('animated');
    }
    
    /**
     * Animar contador numérico
     */
    animateCounter(element, target) {
        let start = 0;
        const increment = target / 60; // 60 frames para 1 segundo
        
        const updateCounter = () => {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
                this.createSparkles(element);
            }
        };
        
        requestAnimationFrame(updateCounter);
    }
    
    /**
     * Inicializar anillos de progreso
     */
    initProgressRings() {
        const progressRings = document.querySelectorAll('.progress-ring-circle');
        
        progressRings.forEach(ring => {
            const progress = ring.style.getPropertyValue('--progress') || 0;
            ring.style.strokeDashoffset = `calc(164 - (164 * ${progress}) / 100)`;
        });
    }
    
    /**
     * Crear efecto de ondas
     */
    createRippleEffect(element) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            pointer-events: none;
            transform: scale(0);
            animation: ripple 1s linear;
            top: 50%;
            left: 50%;
            width: 100%;
            height: 100%;
            margin-top: -50%;
            margin-left: -50%;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 1000);
        
        // Crear keyframes dinámicamente si no existen
        if (!document.querySelector('#ripple-keyframes')) {
            const style = document.createElement('style');
            style.id = 'ripple-keyframes';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Crear celebración con partículas
     */
    createCelebration(element) {
        const colors = ['#00d4ff', '#39ff8a', '#ff6b35', '#ffd700'];
        const particleCount = 20;
        
        for (let i = 0; i < particleCount; i++) {
            setTimeout(() => {
                this.createParticle(element, colors[Math.floor(Math.random() * colors.length)]);
            }, i * 50);
        }
    }
    
    /**
     * Crear partícula de celebración
     */
    createParticle(container, color) {
        const particle = document.createElement('div');
        const size = Math.random() * 6 + 4;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 1;
        `;
        
        container.style.position = 'relative';
        container.appendChild(particle);
        
        // Animación de la partícula
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 100;
        const gravity = 500;
        const duration = 2000;
        
        let startTime = null;
        
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const x = Math.cos(angle) * velocity * progress;
                const y = Math.sin(angle) * velocity * progress + 0.5 * gravity * progress * progress;
                
                particle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
                particle.style.opacity = 1 - progress;
                
                requestAnimationFrame(animate);
            } else {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    /**
     * Crear chispas alrededor de un elemento
     */
    createSparkles(element) {
        const sparkleCount = 8;
        const colors = ['#00d4ff', '#39ff8a', '#ffd700'];
        
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                this.createSparkle(element, colors[i % colors.length]);
            }, i * 100);
        }
    }
    
    /**
     * Crear una chispa individual
     */
    createSparkle(container, color) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        
        sparkle.style.cssText = `
            position: absolute;
            color: ${color};
            font-size: 16px;
            pointer-events: none;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 1;
            z-index: 10;
        `;
        
        container.style.position = 'relative';
        container.appendChild(sparkle);
        
        // Animación de la chispa
        const angle = (Math.PI * 2 * Math.random());
        const distance = 30 + Math.random() * 20;
        
        let startTime = null;
        const duration = 1000;
        
        const animate = (currentTime) => {
            if (!startTime) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = elapsed / duration;
            
            if (progress < 1) {
                const x = Math.cos(angle) * distance * progress;
                const y = Math.sin(angle) * distance * progress - 10 * progress * progress;
                
                sparkle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${1 - progress * 0.5})`;
                sparkle.style.opacity = 1 - progress;
                
                requestAnimationFrame(animate);
            } else {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    /**
     * Inicializar efectos parallax
     */
    initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.floating-element');
        
        window.addEventListener('scroll', this.throttle(() => {
            const scrolled = window.pageYOffset;
            
            parallaxElements.forEach((element, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrolled * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        }, 16));
    }
    
    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Resize listener con throttling
        window.addEventListener('resize', this.throttle(() => {
            this.handleResize();
        }, 250));
        
        // Scroll listener para efectos adicionales
        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
        }, 16));
        
        // Click listeners para interacciones
        this.setupClickListeners();
        
        // Keyboard listeners para accesibilidad
        this.setupKeyboardListeners();
    }
    
    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        this.updateFloatingElements();
        
        // Reinicializar efectos si es necesario
        if (window.innerWidth < 768) {
            this.optimizeForMobile();
        } else {
            this.optimizeForDesktop();
        }
    }
    
    /**
     * Manejar scroll
     */
    handleScroll() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Efecto parallax en el hero
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && scrolled < windowHeight) {
            const opacity = 1 - (scrolled / windowHeight) * 0.5;
            heroSection.style.opacity = Math.max(opacity, 0.5);
        }
        
        // Animación de la barra de navegación (si existe)
        this.updateNavigationBar(scrolled);
    }
    
    /**
     * Actualizar barra de navegación
     */
    updateNavigationBar(scrolled) {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        if (scrolled > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    /**
     * Configurar click listeners
     */
    setupClickListeners() {
        // Animación de botones
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.createButtonRipple(e);
            });
        });
        
        // Click en tarjetas para efectos adicionales
        document.querySelectorAll('.year-card, .feature-card').forEach(card => {
            card.addEventListener('click', () => {
                this.highlightCard(card);
            });
        });
    }
    
    /**
     * Configurar keyboard listeners
     */
    setupKeyboardListeners() {
        document.addEventListener('keydown', (e) => {
            // Navegación con teclado
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-navigation');
            }
            
            // Atajos de teclado
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.scrollToSection('#programa');
                        break;
                    case '2':
                        e.preventDefault();
                        this.scrollToSection('.features-section');
                        break;
                }
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-navigation');
        });
    }
    
    /**
     * Crear efecto ripple en botones
     */
    createButtonRipple(e) {
        const button = e.currentTarget;
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            pointer-events: none;
            transform: scale(0);
            animation: button-ripple 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: 20px;
            height: 20px;
            margin-left: -10px;
            margin-top: -10px;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Agregar keyframes si no existen
        if (!document.querySelector('#button-ripple-keyframes')) {
            const style = document.createElement('style');
            style.id = 'button-ripple-keyframes';
            style.textContent = `
                @keyframes button-ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Resaltar tarjeta
     */
    highlightCard(card) {
        card.classList.add('highlighted');
        
        setTimeout(() => {
            card.classList.remove('highlighted');
        }, 2000);
        
        // Agregar estilos para highlight si no existen
        if (!document.querySelector('#highlight-styles')) {
            const style = document.createElement('style');
            style.id = 'highlight-styles';
            style.textContent = `
                .highlighted {
                    transform: scale(1.02) !important;
                    box-shadow: 0 0 30px rgba(0, 212, 255, 0.4) !important;
                    z-index: 10;
                    transition: all 0.3s ease !important;
                }
            `;
            document.head.appendChild(style);
        }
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
     * Iniciar animaciones de fondo
     */
    startBackgroundAnimations() {
        // Animación de elementos flotantes
        this.animateFloatingElements();
        
        // Animación de gradientes
        this.animateGradients();
        
        // Efectos de energía
        this.startEnergyEffects();
    }
    
    /**
     * Animar elementos flotantes
     */
    animateFloatingElements() {
        const elements = document.querySelectorAll('.floating-element');
        
        elements.forEach((element, index) => {
            // Animación base ya definida en CSS
            // Agregar variaciones dinámicas
            element.style.animationDelay = `${-index * 3}s`;
            element.style.animationDuration = `${20 + (index * 2)}s`;
        });
    }
    
    /**
     * Animar gradientes
     */
    animateGradients() {
        const gradientElements = document.querySelectorAll('[class*="gradient"]');
        
        gradientElements.forEach(element => {
            element.style.backgroundSize = '200% 200%';
            element.style.animation = 'gradientShift 4s ease-in-out infinite';
        });
        
        // Agregar keyframes si no existen
        if (!document.querySelector('#gradient-keyframes')) {
            const style = document.createElement('style');
            style.id = 'gradient-keyframes';
            style.textContent = `
                @keyframes gradientShift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Iniciar efectos de energía
     */
    startEnergyEffects() {
        // Crear pulsos de energía periódicos
        setInterval(() => {
            this.createEnergyPulse();
        }, 5000);
    }
    
    /**
     * Crear pulso de energía
     */
    createEnergyPulse() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const pulse = document.createElement('div');
        pulse.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 10px;
            height: 10px;
            background: radial-gradient(circle, #00d4ff 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            transform: translate(-50%, -50%) scale(0);
            opacity: 0.8;
            animation: energyPulse 3s ease-out forwards;
            z-index: 1;
        `;
        
        heroSection.appendChild(pulse);
        
        setTimeout(() => {
            if (pulse.parentNode) {
                pulse.parentNode.removeChild(pulse);
            }
        }, 3000);
        
        // Agregar keyframes si no existen
        if (!document.querySelector('#energy-pulse-keyframes')) {
            const style = document.createElement('style');
            style.id = 'energy-pulse-keyframes';
            style.textContent = `
                @keyframes energyPulse {
                    0% {
                        transform: translate(-50%, -50%) scale(0);
                        opacity: 0.8;
                    }
                    50% {
                        opacity: 0.4;
                    }
                    100% {
                        transform: translate(-50%, -50%) scale(100);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    /**
     * Actualizar elementos flotantes
     */
    updateFloatingElements() {
        const elements = document.querySelectorAll('.floating-element');
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        
        elements.forEach((element, index) => {
            // Reposicionar elementos basado en el tamaño de pantalla
            const positions = this.calculateFloatingPositions(windowWidth, windowHeight);
            if (positions[index]) {
                element.style.top = positions[index].top;
                element.style.left = positions[index].left;
            }
        });
    }
    
    /**
     * Calcular posiciones de elementos flotantes
     */
    calculateFloatingPositions(width, height) {
        const positions = [
            { top: '10%', left: '10%' },
            { top: '20%', left: '85%' },
            { top: '40%', left: '5%' },
            { top: '60%', left: '90%' },
            { top: '80%', left: '20%' },
            { top: '70%', left: '75%' }
        ];
        
        // Ajustar para pantallas pequeñas
        if (width < 768) {
            return positions.map(pos => ({
                top: pos.top,
                left: Math.random() > 0.5 ? '10%' : '80%'
            }));
        }
        
        return positions;
    }
    
    /**
     * Optimizar para móvil
     */
    optimizeForMobile() {
        // Reducir animaciones en móviles
        document.body.classList.add('mobile-optimized');
        
        // Pausar animaciones costosas
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach(el => {
            el.style.animationDuration = '40s'; // Más lento
        });
    }
    
    /**
     * Optimizar para escritorio
     */
    optimizeForDesktop() {
        document.body.classList.remove('mobile-optimized');
        
        // Restaurar animaciones normales
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((el, index) => {
            el.style.animationDuration = `${20 + (index * 2)}s`;
        });
    }
    
    /**
     * Throttle function para optimización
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
    }
    
    /**
     * Debounce function para optimización
     */
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    /**
     * Limpiar recursos al destruir
     */
    destroy() {
        // Cancelar animationFrame pendientes
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Limpiar timeouts
        if (this.resizeTimeoutId) {
            clearTimeout(this.resizeTimeoutId);
        }
        
        // Desconectar observers
        this.observers.forEach(observer => observer.disconnect());
        this.observers.clear();
        
        // Remover event listeners
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('scroll', this.handleScroll);
        
        this.initialized = false;
    }
}

// Inicializar las animaciones cuando se carga la página
const electricVehicleAnimations = new ElectricVehicleAnimations();

// Exponer para uso externo si es necesario
window.ElectricVehicleAnimations = ElectricVehicleAnimations;

// Event listener para limpieza antes de salir de la página
window.addEventListener('beforeunload', () => {
    if (electricVehicleAnimations) {
        electricVehicleAnimations.destroy();
    }
});