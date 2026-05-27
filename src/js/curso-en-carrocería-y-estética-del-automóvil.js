/**
 * Bachillerato Técnico Profesional en Carrocería y Estética del Automóvil - UTU
 * JavaScript para animaciones y interactividad
 */

class CarroceriaAnimations {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.animationFrameId = null;
        this.isScrolling = false;
        this.scrollTimer = null;
    }

    /**
     * Inicialización principal
     */
    init() {
        this.createIntersectionObserver();
        this.initScrollAnimations();
        this.initCardInteractions();
        this.initFloatingElements();
        this.initCelebrationEffects();
    }

    /**
     * Configuración de event listeners
     */
    setupEventListeners() {
        // Scroll optimizado
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16), { passive: true });
        
        // Redimensionamiento de ventana
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        
        // Eventos de teclado para accesibilidad
        document.addEventListener('keydown', this.handleKeyboard.bind(this));
        
        // Cleanup al salir de la página
        window.addEventListener('beforeunload', this.cleanup.bind(this));
    }

    /**
     * Intersection Observer para animaciones al hacer scroll
     */
    createIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '-10% 0px -10% 0px',
            threshold: [0.1, 0.5, 0.8]
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                    
                    // Animaciones especiales para tarjetas de años
                    if (entry.target.classList.contains('year-card')) {
                        this.animateYearCard(entry.target);
                    }
                    
                    // Efectos especiales para herramientas
                    if (entry.target.classList.contains('tool-card')) {
                        this.animateToolCard(entry.target);
                    }
                }
            });
        }, options);
    }

    /**
     * Inicializar animaciones de scroll
     */
    initScrollAnimations() {
        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }

    /**
     * Animar elemento al entrar en viewport
     */
    animateElement(element) {
        element.classList.add('animate');
        
        // Agregar delay escalonado para elementos hermanos
        const siblings = Array.from(element.parentElement.children);
        const index = siblings.indexOf(element);
        element.style.transitionDelay = `${index * 0.1}s`;
    }

    /**
     * Animación especial para tarjetas de años
     */
    animateYearCard(card) {
        setTimeout(() => {
            const yearNumber = card.querySelector('.year-number');
            const icon = card.querySelector('.year-icon i');
            
            if (yearNumber) {
                yearNumber.style.animation = 'countUp 0.8s ease-out forwards';
            }
            
            if (icon) {
                icon.style.animation = 'rotateIn 0.6s ease-out 0.3s forwards';
            }
            
            // Efecto de brillo en el borde
            card.style.boxShadow = '0 8px 25px rgba(26, 35, 126, 0.2), 0 0 0 1px rgba(26, 35, 126, 0.1)';
        }, 200);
    }

    /**
     * Animación especial para tarjetas de herramientas
     */
    animateToolCard(card) {
        setTimeout(() => {
            const icon = card.querySelector('.tool-icon');
            if (icon) {
                icon.style.animation = 'pulse 0.8s ease-out forwards';
            }
        }, 150);
    }

    /**
     * Inicializar interacciones de tarjetas
     */
    initCardInteractions() {
        const yearCards = document.querySelectorAll('.year-card');
        const toolCards = document.querySelectorAll('.tool-card');

        // Interacciones para tarjetas de años
        yearCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => this.handleCardHover(card, 'year'));
            card.addEventListener('mouseleave', () => this.handleCardLeave(card, 'year'));
            card.addEventListener('click', () => this.handleCardClick(card, index + 1));
        });

        // Interacciones para tarjetas de herramientas
        toolCards.forEach(card => {
            card.addEventListener('mouseenter', () => this.handleCardHover(card, 'tool'));
            card.addEventListener('mouseleave', () => this.handleCardLeave(card, 'tool'));
            card.addEventListener('click', () => this.triggerToolCelebration(card));
        });
    }

    /**
     * Manejar hover en tarjetas
     */
    handleCardHover(card, type) {
        if (type === 'year') {
            const icon = card.querySelector('.year-icon i');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        } else if (type === 'tool') {
            const toolIcon = card.querySelector('.tool-icon');
            if (toolIcon) {
                toolIcon.style.transform = 'scale(1.05)';
                toolIcon.style.transition = 'transform 0.3s ease';
            }
        }
    }

    /**
     * Manejar leave en tarjetas
     */
    handleCardLeave(card, type) {
        if (type === 'year') {
            const icon = card.querySelector('.year-icon i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        } else if (type === 'tool') {
            const toolIcon = card.querySelector('.tool-icon');
            if (toolIcon) {
                toolIcon.style.transform = 'scale(1)';
            }
        }
    }

    /**
     * Manejar click en tarjetas de año
     */
    handleCardClick(card, yearNumber) {
        // Crear efecto de ondas
        this.createRippleEffect(card, event);
        
        // Animación de éxito
        this.triggerSuccessAnimation(card);
        
        console.log(`Información del año ${yearNumber} seleccionada`);
    }

    /**
     * Inicializar elementos flotantes
     */
    initFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((element, index) => {
            // Animación base con variaciones
            const duration = 4 + (index * 0.5);
            const delay = index * 0.3;
            
            element.style.animationDuration = `${duration}s`;
            element.style.animationDelay = `${delay}s`;
            
            // Agregar movimiento parallax sutil
            this.addParallaxEffect(element, index);
        });
    }

    /**
     * Agregar efecto parallax a elementos flotantes
     */
    addParallaxEffect(element, index) {
        const speed = 0.5 + (index * 0.1);
        
        const updateParallax = () => {
            if (!this.isScrolling) return;
            
            const scrolled = window.pageYOffset;
            const yPos = -(scrolled * speed);
            element.style.transform += ` translateY(${yPos}px)`;
        };

        this.animationFrameId = requestAnimationFrame(updateParallax);
    }

    /**
     * Efectos de celebración
     */
    initCelebrationEffects() {
        this.createCelebrationStyles();
    }

    /**
     * Crear estilos para efectos de celebración
     */
    createCelebrationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes countUp {
                from { transform: scale(0.5); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
            
            @keyframes rotateIn {
                from { transform: rotate(-180deg) scale(0.5); opacity: 0; }
                to { transform: rotate(0deg) scale(1); opacity: 1; }
            }
            
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            @keyframes ripple {
                to { transform: scale(2); opacity: 0; }
            }
            
            .ripple-effect {
                position: absolute;
                border-radius: 50%;
                background: rgba(26, 35, 126, 0.3);
                animation: ripple 0.6s linear;
                pointer-events: none;
            }
            
            .success-glow {
                animation: successGlow 1s ease-out forwards;
            }
            
            @keyframes successGlow {
                0% { box-shadow: 0 0 0 rgba(26, 35, 126, 0.5); }
                50% { box-shadow: 0 0 20px rgba(26, 35, 126, 0.8); }
                100% { box-shadow: 0 8px 25px rgba(26, 35, 126, 0.2); }
            }
            
            .celebration-particle {
                position: absolute;
                width: 6px;
                height: 6px;
                background: var(--accent-color);
                border-radius: 50%;
                pointer-events: none;
                animation: celebrate 1s ease-out forwards;
            }
            
            @keyframes celebrate {
                0% { transform: scale(0) rotate(0deg); opacity: 1; }
                100% { transform: scale(1) rotate(360deg) translateY(-50px); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Crear efecto de ondas (ripple)
     */
    createRippleEffect(element, event) {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.classList.add('ripple-effect');
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        ripple.style.width = ripple.style.height = '20px';
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    /**
     * Trigger animación de éxito
     */
    triggerSuccessAnimation(element) {
        element.classList.add('success-glow');
        
        setTimeout(() => {
            element.classList.remove('success-glow');
        }, 1000);
    }

    /**
     * Trigger celebración para herramientas
     */
    triggerToolCelebration(card) {
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Crear partículas de celebración
        for (let i = 0; i < 8; i++) {
            this.createCelebrationParticle(centerX, centerY, i);
        }
        
        // Efecto de éxito en la tarjeta
        this.triggerSuccessAnimation(card);
    }

    /**
     * Crear partícula de celebración
     */
    createCelebrationParticle(x, y, index) {
        const particle = document.createElement('div');
        particle.classList.add('celebration-particle');
        
        const angle = (360 / 8) * index;
        const velocity = 100;
        const vx = Math.cos(angle * Math.PI / 180) * velocity;
        const vy = Math.sin(angle * Math.PI / 180) * velocity;
        
        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.setProperty('--vx', `${vx}px`);
        particle.style.setProperty('--vy', `${vy}px`);
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }

    /**
     * Manejar scroll
     */
    handleScroll() {
        this.isScrolling = true;
        
        // Limpiar timer previo
        clearTimeout(this.scrollTimer);
        
        // Establecer que el scroll ha terminado
        this.scrollTimer = setTimeout(() => {
            this.isScrolling = false;
        }, 150);
    }

    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        // Recalcular animaciones y posiciones
        this.cleanup();
        this.init();
    }

    /**
     * Manejar eventos de teclado
     */
    handleKeyboard(event) {
        // Navegación con teclado para tarjetas
        if (event.key === 'Enter' || event.key === ' ') {
            const focusedCard = document.activeElement;
            if (focusedCard.classList.contains('year-card') || focusedCard.classList.contains('tool-card')) {
                event.preventDefault();
                focusedCard.click();
            }
        }
    }

    /**
     * Optimización: Throttle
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
     * Optimización: Debounce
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
     * Optimización del viewport
     */
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    /**
     * Limpieza de recursos
     */
    cleanup() {
        // Cancelar animation frames
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Limpiar timers
        if (this.scrollTimer) {
            clearTimeout(this.scrollTimer);
        }
        
        // Desconectar observer
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Remover event listeners adicionales si es necesario
        const particles = document.querySelectorAll('.celebration-particle');
        particles.forEach(particle => particle.remove());
        
        const ripples = document.querySelectorAll('.ripple-effect');
        ripples.forEach(ripple => ripple.remove());
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Verificar que los elementos necesarios existan
    if (document.querySelector('.animate-on-scroll')) {
        window.carroceriaAnimations = new CarroceriaAnimations();
        
        // Debug mode (solo en desarrollo)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            console.log('Carrocería y Estética del Automóvil - Animaciones inicializadas');
            window.carroceriaDebug = window.carroceriaAnimations;
        }
    }
});

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarroceriaAnimations;
}