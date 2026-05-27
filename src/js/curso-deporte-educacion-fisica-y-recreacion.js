// Deporte, Educación Física y Recreación - Funcionalidades interactivas
(function() {
    'use strict';

    // Variables globales
    let isInitialized = false;
    let animationFrameId = null;
    let scrollAnimations = [];
    let celebrationElements = [];
    
    // Configuración de animaciones
    const CONFIG = {
        scrollThreshold: 0.15,
        animationDelay: 100,
        celebrationDuration: 600,
        floatingSpeed: 2000,
        progressBarEnabled: true
    };

    // Inicialización principal
    function initSportsPage() {
        if (isInitialized) return;
        
        try {
            setupScrollAnimations();
            setupCelebrationEffects();
            setupFloatingElements();
            setupProgressBar();
            setupInteractiveCards();
            setupSportParticles();
            
            isInitialized = true;
            console.log('✅ Página de Deportes inicializada correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar página de deportes:', error);
        }
    }

    // Sistema de animaciones por scroll
    function setupScrollAnimations() {
        const animatedElements = document.querySelectorAll(`
            .overview-card,
            .year-card,
            .benefit-card,
            .subject,
            .hero-content > *
        `);

        animatedElements.forEach((element, index) => {
            element.classList.add('scroll-animate');
            scrollAnimations.push({
                element: element,
                delay: index * CONFIG.animationDelay,
                animated: false
            });
        });

        // Inicializar Intersection Observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animationData = scrollAnimations.find(
                        item => item.element === entry.target
                    );
                    
                    if (animationData && !animationData.animated) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                            animationData.animated = true;
                        }, animationData.delay);
                    }
                }
            });
        }, {
            threshold: CONFIG.scrollThreshold,
            rootMargin: '50px'
        });

        scrollAnimations.forEach(item => {
            observer.observe(item.element);
        });
    }

    // Efectos de celebración deportiva
    function setupCelebrationEffects() {
        const celebrationTriggers = document.querySelectorAll('.celebration-trigger');
        
        celebrationTriggers.forEach(trigger => {
            trigger.addEventListener('click', createSportsCelebration);
        });

        // Celebración automática en overview cards
        const overviewCards = document.querySelectorAll('.overview-card');
        overviewCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => {
                createCardCelebration(card, index);
            });
        });
    }

    // Crear celebración deportiva
    function createSportsCelebration(event) {
        const button = event.target;
        const rect = button.getBoundingClientRect();
        
        // Animación del botón
        button.classList.add('celebration-active');
        
        // Crear partículas deportivas
        createSportsParticles(rect.left + rect.width / 2, rect.top + rect.height / 2);
        
        // Quitar clase después de la animación
        setTimeout(() => {
            button.classList.remove('celebration-active');
        }, CONFIG.celebrationDuration);
        
        // Agregar efecto de onda
        createRippleEffect(button, event.clientX - rect.left, event.clientY - rect.top);
    }

    // Celebración específica para tarjetas
    function createCardCelebration(card, index) {
        const sportIcons = ['⚽', '🏀', '🏊‍♀️', '🏃‍♂️', '🎯', '🏐'];
        const iconElement = card.querySelector('.card-icon');
        
        if (iconElement) {
            const originalIcon = iconElement.textContent;
            const celebrationIcon = sportIcons[index % sportIcons.length];
            
            iconElement.style.transform = 'scale(1.2) rotate(360deg)';
            iconElement.textContent = celebrationIcon;
            
            setTimeout(() => {
                iconElement.style.transform = '';
                iconElement.textContent = originalIcon;
            }, 800);
        }
    }

    // Crear partículas deportivas
    function createSportsParticles(x, y) {
        const particles = ['⚽', '🏀', '🏐', '🎾', '🏓', '⭐', '💫', '🎉'];
        const particleCount = 12;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.textContent = particles[Math.floor(Math.random() * particles.length)];
            particle.className = 'sport-particle';
            
            // Estilos de partícula
            Object.assign(particle.style, {
                position: 'fixed',
                left: x + 'px',
                top: y + 'px',
                fontSize: '1.5rem',
                pointerEvents: 'none',
                zIndex: '10000',
                transform: 'translate(-50%, -50%)',
                animation: `particleExplosion 1s ease-out forwards`
            });
            
            // Dirección aleatoria
            const angle = (360 / particleCount) * i;
            const velocity = 100 + Math.random() * 50;
            
            particle.style.setProperty('--angle', angle + 'deg');
            particle.style.setProperty('--velocity', velocity + 'px');
            
            document.body.appendChild(particle);
            
            // Remover después de la animación
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1000);
        }
    }

    // Efecto de onda (ripple)
    function createRippleEffect(element, x, y) {
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        
        Object.assign(ripple.style, {
            position: 'absolute',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.6)',
            left: x + 'px',
            top: y + 'px',
            width: '0',
            height: '0',
            transform: 'translate(-50%, -50%)',
            animation: 'ripple 0.6s linear'
        });
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    // Configurar elementos flotantes
    function setupFloatingElements() {
        const floatingElements = document.querySelectorAll('.float-element');
        
        floatingElements.forEach((element, index) => {
            // Configurar animación personalizada
            const baseDelay = index * 1000;
            const animationDuration = 4000 + Math.random() * 2000;
            
            element.style.animationDelay = baseDelay + 'ms';
            element.style.animationDuration = animationDuration + 'ms';
            
            // Agregar interactividad
            element.addEventListener('click', () => {
                createFloatingCelebration(element);
            });
        });
    }

    // Celebración de elementos flotantes
    function createFloatingCelebration(element) {
        const rect = element.getBoundingClientRect();
        createSportsParticles(
            rect.left + rect.width / 2, 
            rect.top + rect.height / 2
        );
        
        element.style.animation = 'none';
        element.style.transform = 'scale(1.5) rotate(720deg)';
        
        setTimeout(() => {
            element.style.animation = '';
            element.style.transform = '';
        }, 1000);
    }

    // Barra de progreso de scroll
    function setupProgressBar() {
        if (!CONFIG.progressBarEnabled) return;
        
        const progressBar = document.createElement('div');
        progressBar.className = 'progress-indicator';
        progressBar.style.width = '0%';
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            progressBar.style.width = Math.min(scrolled, 100) + '%';
        });
    }

    // Interactividad de tarjetas
    function setupInteractiveCards() {
        const cards = document.querySelectorAll('.overview-card, .benefit-card, .year-card');
        
        cards.forEach(card => {
            // Efecto de seguimiento del mouse
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
            
            // Efecto de clic
            card.addEventListener('click', (e) => {
                if (!e.target.closest('button')) {
                    card.style.animation = 'celebration 0.6s ease-in-out';
                    setTimeout(() => {
                        card.style.animation = '';
                    }, 600);
                }
            });
        });
    }

    // Sistema de partículas deportivas
    function setupSportParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        const particleContainer = document.createElement('div');
        particleContainer.className = 'sport-particles-container';
        Object.assign(particleContainer.style, {
            position: 'absolute',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: '1'
        });
        
        heroSection.appendChild(particleContainer);
        
        // Crear partículas periódicamente
        setInterval(() => {
            if (Math.random() > 0.7) {
                createRandomSportParticle(particleContainer);
            }
        }, 3000);
    }

    // Crear partícula deportiva aleatoria
    function createRandomSportParticle(container) {
        const particles = ['⚽', '🏀', '🏐', '🎾', '🏓'];
        const particle = document.createElement('div');
        
        particle.textContent = particles[Math.floor(Math.random() * particles.length)];
        particle.className = 'random-sport-particle';
        
        const startX = Math.random() * window.innerWidth;
        const endX = startX + (Math.random() - 0.5) * 200;
        const duration = 4000 + Math.random() * 2000;
        
        Object.assign(particle.style, {
            position: 'absolute',
            left: startX + 'px',
            top: '100%',
            fontSize: '1.5rem',
            opacity: '0.6',
            animation: `floatUp ${duration}ms linear forwards`
        });
        
        container.appendChild(particle);
        
        // Remover después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, duration);
    }

    // Agregar estilos CSS dinámicos
    function addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleExplosion {
                0% {
                    transform: translate(-50%, -50%) scale(1) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(-50%, -50%) 
                               translate(calc(cos(var(--angle)) * var(--velocity)), 
                                       calc(sin(var(--angle)) * var(--velocity)))
                               scale(0) rotate(360deg);
                    opacity: 0;
                }
            }
            
            @keyframes ripple {
                to {
                    width: 100px;
                    height: 100px;
                    opacity: 0;
                }
            }
            
            @keyframes floatUp {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.6;
                }
                50% {
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
            
            .sport-particle {
                user-select: none;
                pointer-events: none;
            }
            
            .random-sport-particle {
                user-select: none;
                pointer-events: none;
                z-index: 1;
            }
        `;
        document.head.appendChild(style);
    }

    // Optimización del rendimiento
    function optimizePerformance() {
        // Throttle para eventos de scroll
        let scrollTimeout;
        const originalScrollHandler = window.onscroll;
        
        window.onscroll = function() {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                if (originalScrollHandler) originalScrollHandler();
            }, 16); // ~60fps
        };
        
        // Pause animations cuando no están visibles
        document.addEventListener('visibilitychange', () => {
            const particles = document.querySelectorAll('.sport-particle, .random-sport-particle');
            particles.forEach(particle => {
                if (document.hidden) {
                    particle.style.animationPlayState = 'paused';
                } else {
                    particle.style.animationPlayState = 'running';
                }
            });
        });
    }

    // Limpieza de recursos
    function cleanup() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
        }
        
        // Limpiar event listeners
        const elements = document.querySelectorAll('.celebration-trigger, .overview-card, .float-element');
        elements.forEach(element => {
            element.removeEventListener('click', createSportsCelebration);
            element.removeEventListener('mouseenter', createCardCelebration);
        });
        
        scrollAnimations.length = 0;
        celebrationElements.length = 0;
        isInitialized = false;
    }

    // Event listeners principales
    document.addEventListener('DOMContentLoaded', () => {
        addDynamicStyles();
        initSportsPage();
        optimizePerformance();
    });

    // Reinicializar en redimensionamiento
    let resizeTimeout;
    window.addEventListener('resize', () => {
        if (resizeTimeout) clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (isInitialized) {
                console.log('🔄 Reajustando animaciones por redimensionamiento');
                // Reajustar animaciones si es necesario
            }
        }, 300);
    });

    // Limpieza al descargar la página
    window.addEventListener('beforeunload', cleanup);

    // Exponer funciones para debugging (solo en desarrollo)
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.sportsPageDebug = {
            recreateAnimations: initSportsPage,
            triggerCelebration: createSportsCelebration,
            cleanup: cleanup,
            config: CONFIG
        };
    }

})();