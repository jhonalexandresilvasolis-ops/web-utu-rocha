// Curso de Itinerarios Turísticos Sostenibles Culturales - JavaScript
// Funciones para animaciones y interactividad

class ItinerariosTuristicosApp {
    constructor() {
        this.observers = [];
        this.animationElements = [];
        this.isInitialized = false;
        
        this.init();
    }

    init() {
        if (this.isInitialized) return;
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupIntersectionObserver();
            this.setupScrollAnimations();
            this.setupButtonEffects();
            this.setupFloatingElements();
            this.setupCardHoverEffects();
            this.isInitialized = true;
        });

        window.addEventListener('resize', debounce(this.handleResize.bind(this), 250));
        window.addEventListener('beforeunload', this.cleanup.bind(this));
    }

    // Configurar Intersection Observer para animaciones
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos con atributo data-animation
        const animatedElements = document.querySelectorAll('[data-animation]');
        animatedElements.forEach(el => {
            observer.observe(el);
            this.animationElements.push(el);
        });

        this.observers.push(observer);
    }

    // Animar elemento cuando entra en viewport
    animateElement(element) {
        const animationType = element.getAttribute('data-animation');
        
        // Agregar clase de animación
        element.classList.add('animate', animationType);
        
        // Efecto especial para tarjetas de materias
        if (element.classList.contains('feature-card')) {
            this.addCardCelebration(element);
        }
        
        // Efecto especial para bloques de año
        if (element.classList.contains('year-block')) {
            this.animateYearBlock(element);
        }
    }

    // Configurar animaciones de scroll
    setupScrollAnimations() {
        let lastScrollY = window.scrollY;
        let ticking = false;

        const updateScroll = () => {
            const scrollY = window.scrollY;
            const scrollDelta = scrollY - lastScrollY;

            // Parallax para elementos flotantes
            this.updateFloatingElements(scrollY);

            lastScrollY = scrollY;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScroll);
                ticking = true;
            }
        });
    }

    // Actualizar elementos flotantes con parallax
    updateFloatingElements(scrollY) {
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.02);
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px) rotate(${scrollY * 0.05}deg)`;
        });
    }

    // Configurar efectos de botones
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
        
        buttons.forEach(button => {
            // Efecto de ondas al hacer clic
            button.addEventListener('click', (e) => {
                createRippleEffect(e, button);
            });

            // Efecto de hover con partículas
            button.addEventListener('mouseenter', () => {
                this.addButtonParticles(button);
            });

            // Animación de pulsación para botones primarios
            if (button.classList.contains('btn-primary')) {
                this.addPulseAnimation(button);
            }
        });
    }

    // Agregar partículas a botones en hover
    addButtonParticles(button) {
        if (button.querySelector('.particles')) return;

        const particles = document.createElement('div');
        particles.className = 'particles';
        particles.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            pointer-events: none;
            overflow: hidden;
        `;

        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('span');
            particle.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: rgba(255, 255, 255, 0.6);
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particle-float 2s infinite ease-in-out;
                animation-delay: ${i * 0.1}s;
            `;
            particles.appendChild(particle);
        }

        // Agregar keyframes para partículas
        if (!document.querySelector('#particle-keyframes')) {
            const style = document.createElement('style');
            style.id = 'particle-keyframes';
            style.textContent = `
                @keyframes particle-float {
                    0%, 100% { transform: translateY(0px) scale(1); opacity: 0.6; }
                    50% { transform: translateY(-10px) scale(1.2); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        button.appendChild(particles);

        setTimeout(() => {
            particles.remove();
        }, 2000);
    }

    // Agregar animación de pulso a botones primarios
    addPulseAnimation(button) {
        setInterval(() => {
            if (!button.matches(':hover') && document.visibilityState === 'visible') {
                button.style.animation = 'pulse 2s ease-in-out';
                setTimeout(() => {
                    button.style.animation = '';
                }, 2000);
            }
        }, 8000);

        // Agregar keyframes para pulso
        if (!document.querySelector('#pulse-keyframes')) {
            const style = document.createElement('style');
            style.id = 'pulse-keyframes';
            style.textContent = `
                @keyframes pulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                    100% { transform: scale(1); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Configurar elementos flotantes del fondo
    setupFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((element, index) => {
            // Velocidad aleatoria para cada elemento
            const duration = 15 + Math.random() * 10;
            element.style.animationDuration = `${duration}s`;
            
            // Retraso aleatorio
            const delay = Math.random() * -20;
            element.style.animationDelay = `${delay}s`;

            // Tamaño aleatorio
            const scale = 0.8 + Math.random() * 0.4;
            element.style.transform = `scale(${scale})`;
        });
    }

    // Configurar efectos de hover para tarjetas
    setupCardHoverEffects() {
        const cards = document.querySelectorAll('.feature-card, .subject-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.addCardGlow(card);
            });

            card.addEventListener('mouseleave', () => {
                this.removeCardGlow(card);
            });
        });
    }

    // Agregar efecto de celebración a tarjetas
    addCardCelebration(card) {
        const celebration = document.createElement('div');
        celebration.className = 'celebration';
        celebration.style.cssText = `
            position: absolute;
            top: -10px;
            right: -10px;
            font-size: 2rem;
            animation: celebrate 1s ease-out;
            pointer-events: none;
            z-index: 10;
        `;

        const emojis = ['✨', '🌟', '⭐', '💫', '🎉'];
        celebration.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        card.style.position = 'relative';
        card.appendChild(celebration);

        // Agregar keyframes para celebración
        if (!document.querySelector('#celebrate-keyframes')) {
            const style = document.createElement('style');
            style.id = 'celebrate-keyframes';
            style.textContent = `
                @keyframes celebrate {
                    0% { 
                        transform: scale(0) rotate(0deg);
                        opacity: 0;
                    }
                    50% { 
                        transform: scale(1.2) rotate(180deg);
                        opacity: 1;
                    }
                    100% { 
                        transform: scale(0) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            celebration.remove();
        }, 1000);
    }

    // Animar bloque de año
    animateYearBlock(yearBlock) {
        const subjects = yearBlock.querySelectorAll('.subject-card');
        
        subjects.forEach((subject, index) => {
            setTimeout(() => {
                subject.style.animation = 'slideInRight 0.5s ease-out forwards';
                subject.style.animationDelay = `${index * 0.1}s`;
            }, 300);
        });
    }

    // Agregar efecto de brillo a tarjetas
    addCardGlow(card) {
        card.style.boxShadow = `
            0 4px 20px rgba(210, 105, 30, 0.15),
            0 0 30px rgba(210, 105, 30, 0.1)
        `;
        card.style.borderColor = 'rgba(210, 105, 30, 0.4)';
    }

    // Remover efecto de brillo de tarjetas
    removeCardGlow(card) {
        card.style.boxShadow = '';
        card.style.borderColor = '';
    }

    // Manejar redimensionamiento de ventana
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        this.setupFloatingElements();
        
        // Limpiar animaciones si es necesario
        if (window.innerWidth < 768) {
            this.optimizeForMobile();
        } else {
            this.optimizeForDesktop();
        }
    }

    // Optimizar para móvil
    optimizeForMobile() {
        // Reducir elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            if (index > 4) {
                element.style.display = 'none';
            }
        });
    }

    // Optimizar para desktop
    optimizeForDesktop() {
        // Mostrar todos los elementos flotantes
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach(element => {
            element.style.display = 'block';
        });
    }

    // Limpiar recursos al salir
    cleanup() {
        // Limpiar observers
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        
        // Limpiar timers y animaciones
        this.animationElements.forEach(element => {
            element.style.animation = '';
        });
        
        // Remover event listeners dinámicos
        const dynamicStyles = document.querySelectorAll('#particle-keyframes, #pulse-keyframes, #celebrate-keyframes');
        dynamicStyles.forEach(style => {
            style.remove();
        });
    }
}

// Inicializar la aplicación
const itinerariosApp = new ItinerariosTuristicosApp();

// Funciones de utilidad adicionales
const ItinerariosUtils = {
    // Crear efecto de máquina de escribir para títulos
    typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        
        type();
    },

    // Animar contadores
    animateCounter(element, start, end, duration = 2000) {
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * progress);
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        }
        
        requestAnimationFrame(updateCounter);
    },

    // Crear partículas de celebración
    createCelebrationParticles(x, y, count = 10) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 8px;
                height: 8px;
                background: hsl(${Math.random() * 360}, 70%, 60%);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: explode 1s ease-out forwards;
            `;

            document.body.appendChild(particle);

            const angle = (Math.PI * 2 * i) / count;
            const velocity = 100 + Math.random() * 50;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;

            particle.style.setProperty('--vx', `${vx}px`);
            particle.style.setProperty('--vy', `${vy}px`);

            setTimeout(() => particle.remove(), 1000);
        }

        // Agregar keyframes para explosión si no existen
        if (!document.querySelector('#explode-keyframes')) {
            const style = document.createElement('style');
            style.id = 'explode-keyframes';
            style.textContent = `
                @keyframes explode {
                    to {
                        transform: translate(var(--vx), var(--vy));
                        opacity: 0;
                        transform: scale(0);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
};

// Exportar para uso global
window.ItinerariosApp = itinerariosApp;
window.ItinerariosUtils = ItinerariosUtils;