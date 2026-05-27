// Educación Básica Integrada (EBI) - UTU JavaScript
class EBIAnimations {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.observeElements();
    }

    // Función de inicialización
    init() {
        console.log('EBI Animations initialized');
        this.createFloatingElements();
        this.initializeCounters();
        this.setupScrollAnimations();
    }

    // Crear elementos flotantes educativos
    createFloatingElements() {
        const educationalIcons = ['📚', '🍎', '✏️', '🌍', '💡', '⚛️', '🧮', '🎵', '🤖', '🎨'];
        const container = document.querySelector('.hero-bg');
        
        if (!container) return;

        educationalIcons.forEach((icon, index) => {
            const element = document.createElement('div');
            element.className = 'floating-icon';
            element.textContent = icon;
            element.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 1.5 + 1}rem;
                opacity: 0.1;
                animation: floatIcon ${15 + Math.random() * 10}s linear infinite;
                animation-delay: ${index * 2}s;
                left: ${Math.random() * 100}%;
                top: 100%;
                pointer-events: none;
            `;
            container.appendChild(element);
        });

        // Agregar estilos de animación para iconos flotantes
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatIcon {
                0% {
                    transform: translateY(100vh) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 0.1;
                }
                90% {
                    opacity: 0.1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Configurar event listeners
    setupEventListeners() {
        window.addEventListener('scroll', this.throttle(this.handleScroll.bind(this), 16));
        window.addEventListener('resize', this.debounce(this.handleResize.bind(this), 250));
        
        // Event listeners para botones interactivos
        this.setupButtonAnimations();
        this.setupCardInteractions();
    }

    // Configurar animaciones de botones
    setupButtonAnimations() {
        const buttons = document.querySelectorAll('.cta-button, .btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', this.createRippleEffect.bind(this));
            button.addEventListener('click', this.celebrateClick.bind(this));
        });
    }

    // Configurar interacciones de tarjetas
    setupCardInteractions() {
        const cards = document.querySelectorAll('.grade-card, .feature-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', this.enhanceCard.bind(this));
            card.addEventListener('mouseleave', this.resetCard.bind(this));
        });
    }

    // Crear efecto ripple en botones
    createRippleEffect(e) {
        const button = e.currentTarget;
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
        
        // Agregar estilo de animación ripple si no existe
        if (!document.querySelector('#ripple-style')) {
            const style = document.createElement('style');
            style.id = 'ripple-style';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Efecto de celebración al hacer clic
    celebrateClick(e) {
        const button = e.currentTarget;
        const colors = ['#3498DB', '#E74C3C', '#F1C40F', '#2ECC71', '#9B59B6'];
        
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                const color = colors[Math.floor(Math.random() * colors.length)];
                const rect = button.getBoundingClientRect();
                
                confetti.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${color};
                    left: ${rect.left + rect.width / 2}px;
                    top: ${rect.top + rect.height / 2}px;
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1000;
                    animation: confetti 1s ease-out forwards;
                `;
                
                document.body.appendChild(confetti);
                setTimeout(() => confetti.remove(), 1000);
            }, i * 50);
        }
        
        // Agregar estilo de animación confetti si no existe
        if (!document.querySelector('#confetti-style')) {
            const style = document.createElement('style');
            style.id = 'confetti-style';
            style.textContent = `
                @keyframes confetti {
                    0% {
                        transform: translate(0, 0) rotate(0deg) scale(1);
                        opacity: 1;
                    }
                    100% {
                        transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 + 100}px) 
                                   rotate(${Math.random() * 360}deg) scale(0);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Mejorar tarjetas al pasar el mouse
    enhanceCard(e) {
        const card = e.currentTarget;
        const icon = card.querySelector('i');
        
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(10deg)';
            icon.style.transition = 'all 0.3s ease';
        }
        
        // Efecto de partículas
        this.createCardParticles(card);
    }

    // Restablecer tarjetas
    resetCard(e) {
        const card = e.currentTarget;
        const icon = card.querySelector('i');
        
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    // Crear partículas en las tarjetas
    createCardParticles(card) {
        const particles = ['✨', '⭐', '💫'];
        
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                const emoji = particles[Math.floor(Math.random() * particles.length)];
                const rect = card.getBoundingClientRect();
                
                particle.style.cssText = `
                    position: fixed;
                    left: ${rect.left + Math.random() * rect.width}px;
                    top: ${rect.top + Math.random() * rect.height}px;
                    font-size: 1.2rem;
                    pointer-events: none;
                    z-index: 999;
                    animation: sparkle 2s ease-out forwards;
                `;
                particle.textContent = emoji;
                
                document.body.appendChild(particle);
                setTimeout(() => particle.remove(), 2000);
            }, i * 200);
        }
        
        // Agregar estilo de animación sparkle si no existe
        if (!document.querySelector('#sparkle-style')) {
            const style = document.createElement('style');
            style.id = 'sparkle-style';
            style.textContent = `
                @keyframes sparkle {
                    0% {
                        opacity: 1;
                        transform: translateY(0) scale(0.5);
                    }
                    50% {
                        opacity: 1;
                        transform: translateY(-20px) scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: translateY(-40px) scale(0.5);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Observar elementos para animaciones de scroll
    observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Animar elementos hijos con retraso
                    const children = entry.target.querySelectorAll('.feature-item, .stat-item');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.animation = `slideInFromLeft 0.6s ease-out forwards`;
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);

        // Observar elementos animables
        const animatableElements = document.querySelectorAll('.grade-card, .feature-card, .section-title');
        animatableElements.forEach(el => this.observer.observe(el));
    }

    // Inicializar contadores animados
    initializeCounters() {
        const counterElements = document.querySelectorAll('[data-count]');
        
        counterElements.forEach(element => {
            const target = parseInt(element.dataset.count);
            this.animateCounter(element, target);
        });
    }

    // Animar contador
    animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }

    // Configurar animaciones de scroll
    setupScrollAnimations() {
        const parallaxElements = document.querySelectorAll('.hero-bg');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }

    // Manejar scroll
    handleScroll() {
        const scrollProgress = window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight);
        
        // Actualizar barra de progreso si existe
        const progressBar = document.querySelector('.scroll-progress');
        if (progressBar) {
            progressBar.style.width = `${scrollProgress * 100}%`;
        }
        
        // Efectos de parallax adicionales
        this.updateParallaxEffects();
    }

    // Actualizar efectos de parallax
    updateParallaxEffects() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.parallax-element');
        
        parallaxElements.forEach((element, index) => {
            const speed = (index + 1) * 0.3;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    // Manejar redimensionamiento
    handleResize() {
        // Recalcular posiciones y tamaños
        this.updateElementPositions();
        
        // Reinicializar animaciones si es necesario
        if (window.innerWidth <= 768) {
            this.setupMobileAnimations();
        } else {
            this.setupDesktopAnimations();
        }
    }

    // Configurar animaciones móviles
    setupMobileAnimations() {
        const cards = document.querySelectorAll('.grade-card, .feature-card');
        cards.forEach(card => {
            card.style.transform = 'none';
        });
    }

    // Configurar animaciones de escritorio
    setupDesktopAnimations() {
        // Restaurar animaciones de hover para desktop
        const cards = document.querySelectorAll('.grade-card, .feature-card');
        cards.forEach(card => {
            card.style.transform = '';
        });
    }

    // Actualizar posiciones de elementos
    updateElementPositions() {
        // Lógica para recalcular posiciones en redimensionamiento
        const floatingElements = document.querySelectorAll('.floating-icon');
        floatingElements.forEach(element => {
            element.style.left = `${Math.random() * 100}%`;
        });
    }

    // Función throttle para optimizar performance
    throttle(func, delay) {
        let timeoutId;
        let lastExecTime = 0;
        
        return function (...args) {
            const currentTime = Date.now();
            
            if (currentTime - lastExecTime > delay) {
                func.apply(this, args);
                lastExecTime = currentTime;
            } else {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    func.apply(this, args);
                    lastExecTime = Date.now();
                }, delay - (currentTime - lastExecTime));
            }
        };
    }

    // Función debounce para eventos de resize
    debounce(func, delay) {
        let timeoutId;
        
        return function (...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }

    // Limpieza de recursos
    cleanup() {
        // Remover event listeners
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        
        // Desconectar observer
        if (this.observer) {
            this.observer.disconnect();
        }
        
        // Limpiar elementos creados dinámicamente
        const dynamicElements = document.querySelectorAll('.floating-icon, .ripple, .confetti');
        dynamicElements.forEach(element => element.remove());
    }
}

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    const ebiAnimations = new EBIAnimations();
    
    // Agregar estilos adicionales para animaciones
    const additionalStyles = document.createElement('style');
    additionalStyles.textContent = `
        @keyframes slideInFromLeft {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        .scroll-progress {
            position: fixed;
            top: 0;
            left: 0;
            width: 0;
            height: 3px;
            background: linear-gradient(90deg, #3498DB, #E74C3C);
            z-index: 9999;
            transition: width 0.3s ease;
        }
    `;
    document.head.appendChild(additionalStyles);
    
    // Crear barra de progreso de scroll
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
});

// Limpiar recursos cuando se descarga la página
window.addEventListener('beforeunload', () => {
    if (window.ebiAnimations) {
        window.ebiAnimations.cleanup();
    }
});