/**
 * JavaScript para el curso de Reparación de Vehículos y Mantenimiento de Motores Híbridos
 * Maneja animaciones, interacciones y efectos visuales especializados
 */

class VehicleHybridCourse {
    constructor() {
        this.isInitialized = false;
        this.animationObserver = null;
        this.sparkleInterval = null;
        this.floatingElements = [];
        this.celebrationActive = false;
        
        // Configuración de animaciones
        this.config = {
            observerThreshold: 0.1,
            sparkleInterval: 150,
            celebrationDuration: 3000,
            floatingSpeed: 0.5
        };
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        try {
            this.setupEventListeners();
            this.initScrollAnimations();
            this.initFloatingElements();
            this.initInteractiveCards();
            this.initElectricEffects();
            this.startSparkleAnimation();
            
            this.isInitialized = true;
            console.log('Curso de Vehículos Híbridos inicializado correctamente');
        } catch (error) {
            console.error('Error al inicializar el curso:', error);
        }
    }

    /**
     * Configuración de event listeners
     */
    setupEventListeners() {
        // Resize handler con debounce
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => this.handleResize(), 250);
        });

        // Scroll handler optimizado
        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(() => {
                    this.handleScroll();
                    scrollTimeout = null;
                }, 16); // ~60fps
            }
        });

        // Event listeners para botones
        this.initButtonEvents();
    }

    /**
     * Inicialización de botones interactivos
     */
    initButtonEvents() {
        // Botones principales
        const primaryButtons = document.querySelectorAll('.btn-primary, .btn-cta-primary');
        primaryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handlePrimaryAction(e));
            btn.addEventListener('mouseenter', (e) => this.createElectricEffect(e.target));
        });

        // Botones secundarios
        const secondaryButtons = document.querySelectorAll('.btn-secondary, .btn-cta-secondary');
        secondaryButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSecondaryAction(e));
            btn.addEventListener('mouseenter', (e) => this.createHoverGlow(e.target));
        });

        // Tarjetas de año
        const yearCards = document.querySelectorAll('.year-card');
        yearCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.animateYearCard(e.target, 'enter'));
            card.addEventListener('mouseleave', (e) => this.animateYearCard(e.target, 'leave'));
            card.addEventListener('click', (e) => this.expandYearCard(e.target));
        });

        // Tarjetas de tecnología
        const techCards = document.querySelectorAll('.tech-card');
        techCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => this.animateTechCard(e.target, 'enter'));
            card.addEventListener('mouseleave', (e) => this.animateTechCard(e.target, 'leave'));
        });
    }

    /**
     * Inicialización de animaciones de scroll
     */
    initScrollAnimations() {
        const observerOptions = {
            threshold: this.config.observerThreshold,
            rootMargin: '50px 0px -50px 0px'
        };

        this.animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, observerOptions);

        // Elementos a animar
        const animatedElements = document.querySelectorAll(`
            .year-card,
            .tech-card,
            .stat-item,
            .section-title,
            .section-subtitle,
            .hero-badge,
            .cta-badge
        `);

        animatedElements.forEach(el => {
            el.classList.add('fade-in');
            this.animationObserver.observe(el);
        });
    }

    /**
     * Animación de elementos al entrar en viewport
     */
    animateElement(element) {
        element.classList.add('visible');
        
        // Animaciones específicas según el tipo de elemento
        if (element.classList.contains('year-card')) {
            this.animateYearCardEntry(element);
        } else if (element.classList.contains('tech-card')) {
            this.animateTechCardEntry(element);
        } else if (element.classList.contains('stat-item')) {
            this.animateStatItem(element);
        }
    }

    /**
     * Animación de entrada para tarjetas de año
     */
    animateYearCardEntry(card) {
        const yearNumber = card.dataset.year;
        const delay = parseInt(yearNumber) * 200;
        
        setTimeout(() => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.opacity = '1';
            
            // Efecto de brillo para el número del año
            const numberEl = card.querySelector('.year-number');
            if (numberEl) {
                this.createNumberGlow(numberEl);
            }
        }, delay);
    }

    /**
     * Animación de entrada para tarjetas de tecnología
     */
    animateTechCardEntry(card) {
        const cards = Array.from(document.querySelectorAll('.tech-card'));
        const index = cards.indexOf(card);
        const delay = index * 150;
        
        setTimeout(() => {
            card.style.transform = 'translateY(0) rotateY(0)';
            card.style.opacity = '1';
            
            // Efecto eléctrico en el ícono
            const icon = card.querySelector('.tech-icon');
            if (icon) {
                this.createIconElectricEffect(icon);
            }
        }, delay);
    }

    /**
     * Animación para elementos de estadística
     */
    animateStatItem(item) {
        const number = item.querySelector('.stat-number');
        if (number && number.textContent !== '∞') {
            this.animateNumber(number);
        }
    }

    /**
     * Animación de números contadores
     */
    animateNumber(element) {
        const target = parseInt(element.textContent) || 100;
        let current = 0;
        const increment = target / 50;
        const duration = 1500;
        const stepTime = duration / 50;

        const counter = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(counter);
            }
            element.textContent = Math.floor(current) + (element.textContent.includes('%') ? '%' : '');
        }, stepTime);
    }

    /**
     * Inicialización de elementos flotantes del fondo
     */
    initFloatingElements() {
        const background = document.querySelector('.animated-background');
        if (!background) return;

        // Crear elementos flotantes adicionales dinámicamente
        this.createDynamicFloatingElements(background);
        
        // Animar elementos existentes
        this.animateFloatingElements();
    }

    /**
     * Crear elementos flotantes dinámicos
     */
    createDynamicFloatingElements(container) {
        const elementTypes = [
            { class: 'electric-particle', symbol: '⚡' },
            { class: 'eco-leaf', symbol: '🌿' },
            { class: 'gear-small', symbol: '⚙️' },
            { class: 'battery-small', symbol: '🔋' },
            { class: 'bolt-small', symbol: '⚡' }
        ];

        for (let i = 0; i < 15; i++) {
            const type = elementTypes[Math.floor(Math.random() * elementTypes.length)];
            const element = document.createElement('div');
            
            element.className = `floating-element ${type.class}`;
            element.textContent = type.symbol;
            element.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 10}px;
                opacity: ${Math.random() * 0.1 + 0.05};
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation-duration: ${Math.random() * 30 + 20}s;
                animation-delay: ${Math.random() * 20}s;
            `;
            
            container.appendChild(element);
            this.floatingElements.push(element);
        }
    }

    /**
     * Animación de elementos flotantes
     */
    animateFloatingElements() {
        this.floatingElements.forEach((element, index) => {
            const startDelay = index * 200;
            setTimeout(() => {
                this.startFloatingAnimation(element);
            }, startDelay);
        });
    }

    /**
     * Iniciar animación flotante para un elemento específico
     */
    startFloatingAnimation(element) {
        let position = {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * this.config.floatingSpeed,
            vy: (Math.random() - 0.5) * this.config.floatingSpeed,
            rotation: 0,
            rotationSpeed: (Math.random() - 0.5) * 2
        };

        const animate = () => {
            position.x += position.vx;
            position.y += position.vy;
            position.rotation += position.rotationSpeed;

            // Rebote en los bordes
            if (position.x <= 0 || position.x >= window.innerWidth) {
                position.vx *= -1;
            }
            if (position.y <= 0 || position.y >= window.innerHeight) {
                position.vy *= -1;
            }

            // Aplicar transformación
            element.style.transform = `
                translate(${position.x}px, ${position.y}px) 
                rotate(${position.rotation}deg)
            `;

            if (element.isConnected) {
                requestAnimationFrame(animate);
            }
        };

        animate();
    }

    /**
     * Inicialización de tarjetas interactivas
     */
    initInteractiveCards() {
        const cards = document.querySelectorAll('.year-card, .tech-card');
        
        cards.forEach(card => {
            // Efecto de seguimiento del mouse
            card.addEventListener('mousemove', (e) => this.handleCardMouseMove(e));
            card.addEventListener('mouseleave', (e) => this.handleCardMouseLeave(e));
        });
    }

    /**
     * Manejo del movimiento del mouse en tarjetas
     */
    handleCardMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;
        
        const rotateX = (mouseY / rect.height) * 10;
        const rotateY = (mouseX / rect.width) * -10;
        
        card.style.transform = `
            perspective(1000px) 
            rotateX(${rotateX}deg) 
            rotateY(${rotateY}deg) 
            translateZ(20px)
        `;
    }

    /**
     * Restablecer transformación al salir del mouse
     */
    handleCardMouseLeave(e) {
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    }

    /**
     * Inicialización de efectos eléctricos
     */
    initElectricEffects() {
        // Efecto en el auto eléctrico del hero
        const electricCar = document.querySelector('.electric-car-display');
        if (electricCar) {
            setInterval(() => {
                this.createElectricSpark(electricCar);
            }, 2000);
        }

        // Efectos en elementos con voltaje
        const voltageElements = document.querySelectorAll('.voltage-warning, .electric-bolt');
        voltageElements.forEach(el => {
            setInterval(() => {
                this.createVoltageFlash(el);
            }, 3000 + Math.random() * 2000);
        });
    }

    /**
     * Crear chispa eléctrica
     */
    createElectricSpark(container) {
        const spark = document.createElement('div');
        spark.className = 'electric-spark';
        spark.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: var(--primary-color);
            border-radius: 50%;
            box-shadow: 0 0 10px var(--primary-color);
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
            animation: sparkFade 1s ease-out forwards;
        `;

        container.appendChild(spark);
        
        setTimeout(() => {
            if (spark.parentNode) {
                spark.parentNode.removeChild(spark);
            }
        }, 1000);
    }

    /**
     * Crear flash de voltaje
     */
    createVoltageFlash(element) {
        element.style.animation = 'none';
        element.offsetHeight; // Forzar reflow
        element.style.animation = 'voltageFlash 0.3s ease-in-out';
    }

    /**
     * Iniciar animación de destellos
     */
    startSparkleAnimation() {
        this.sparkleInterval = setInterval(() => {
            this.createRandomSparkle();
        }, this.config.sparkleInterval);
    }

    /**
     * Crear destello aleatorio
     */
    createRandomSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'random-sparkle';
        sparkle.style.cssText = `
            position: fixed;
            width: 3px;
            height: 3px;
            background: var(--warning-color);
            border-radius: 50%;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            pointer-events: none;
            z-index: 1000;
            animation: sparkleTwinkle 2s ease-in-out forwards;
        `;

        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.parentNode.removeChild(sparkle);
            }
        }, 2000);
    }

    /**
     * Manejo de acciones primarias (inscripción, etc.)
     */
    handlePrimaryAction(e) {
        e.preventDefault();
        this.createCelebrationEffect(e.target);
        
        // Aquí se puede agregar lógica de navegación o formulario
        console.log('Acción primaria activada');
    }

    /**
     * Manejo de acciones secundarias (información, etc.)
     */
    handleSecondaryAction(e) {
        e.preventDefault();
        this.createInfoEffect(e.target);
        
        // Aquí se puede agregar lógica de información
        console.log('Acción secundaria activada');
    }

    /**
     * Crear efecto de celebración
     */
    createCelebrationEffect(button) {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear partículas de celebración
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createCelebrationParticle(button);
            }, i * 50);
        }
        
        setTimeout(() => {
            this.celebrationActive = false;
        }, this.config.celebrationDuration);
    }

    /**
     * Crear partícula de celebración
     */
    createCelebrationParticle(origin) {
        const rect = origin.getBoundingClientRect();
        const particle = document.createElement('div');
        
        particle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: var(--secondary-color);
            border-radius: 50%;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2}px;
            pointer-events: none;
            z-index: 1000;
            animation: celebrationBurst 1.5s ease-out forwards;
        `;
        
        // Dirección aleatoria
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 100;
        const deltaX = Math.cos(angle) * velocity;
        const deltaY = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--deltaX', deltaX + 'px');
        particle.style.setProperty('--deltaY', deltaY + 'px');
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, 1500);
    }

    /**
     * Crear efecto de información
     */
    createInfoEffect(button) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 212, 255, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            left: 50%;
            top: 50%;
            width: 100px;
            height: 100px;
            margin-left: -50px;
            margin-top: -50px;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    /**
     * Animación de tarjeta de año al hover
     */
    animateYearCard(card, action) {
        const icon = card.querySelector('.year-icon');
        const number = card.querySelector('.year-number');
        
        if (action === 'enter') {
            card.style.transform = 'translateY(-10px) scale(1.02)';
            if (icon) {
                icon.style.transform = 'rotate(360deg) scale(1.2)';
                icon.style.color = 'var(--primary-color)';
            }
            if (number) {
                number.style.textShadow = '0 0 20px var(--primary-color)';
            }
            
            this.createHoverSparkles(card);
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            if (icon) {
                icon.style.transform = 'rotate(0deg) scale(1)';
                icon.style.color = 'var(--secondary-color)';
            }
            if (number) {
                number.style.textShadow = 'var(--glow-electric)';
            }
        }
    }

    /**
     * Expandir tarjeta de año al hacer click
     */
    expandYearCard(card) {
        const content = card.querySelector('.year-content');
        if (!content) return;
        
        const isExpanded = card.classList.contains('expanded');
        
        if (!isExpanded) {
            card.classList.add('expanded');
            content.style.maxHeight = content.scrollHeight + 'px';
            this.createExpandEffect(card);
        } else {
            card.classList.remove('expanded');
            content.style.maxHeight = '';
        }
    }

    /**
     * Crear efecto de expansión
     */
    createExpandEffect(card) {
        const topics = card.querySelectorAll('.topic-item');
        topics.forEach((topic, index) => {
            setTimeout(() => {
                topic.style.transform = 'translateX(0) scale(1)';
                topic.style.opacity = '1';
            }, index * 100);
        });
    }

    /**
     * Animación de tarjeta de tecnología
     */
    animateTechCard(card, action) {
        const icon = card.querySelector('.tech-icon');
        
        if (action === 'enter') {
            card.style.transform = 'translateY(-15px) rotateY(5deg)';
            if (icon) {
                icon.style.transform = 'scale(1.3) rotateZ(360deg)';
                this.createIconElectricEffect(icon);
            }
        } else {
            card.style.transform = 'translateY(0) rotateY(0)';
            if (icon) {
                icon.style.transform = 'scale(1) rotateZ(0deg)';
            }
        }
    }

    /**
     * Crear efecto eléctrico en ícono
     */
    createIconElectricEffect(icon) {
        const originalColor = icon.style.color;
        
        // Secuencia de colores eléctricos
        const colors = ['var(--primary-color)', 'var(--secondary-color)', 'var(--warning-color)'];
        let colorIndex = 0;
        
        const colorInterval = setInterval(() => {
            icon.style.color = colors[colorIndex];
            icon.style.textShadow = `0 0 15px ${colors[colorIndex]}`;
            colorIndex = (colorIndex + 1) % colors.length;
        }, 150);
        
        setTimeout(() => {
            clearInterval(colorInterval);
            icon.style.color = originalColor;
            icon.style.textShadow = 'var(--glow-green)';
        }, 1000);
    }

    /**
     * Crear chispas en hover
     */
    createHoverSparkles(element) {
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    width: 4px;
                    height: 4px;
                    background: var(--warning-color);
                    border-radius: 50%;
                    left: ${rect.left + Math.random() * rect.width}px;
                    top: ${rect.top + Math.random() * rect.height}px;
                    pointer-events: none;
                    z-index: 1000;
                    animation: sparkleRise 1s ease-out forwards;
                `;
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.parentNode.removeChild(sparkle);
                    }
                }, 1000);
            }, i * 100);
        }
    }

    /**
     * Crear efecto eléctrico en elemento
     */
    createElectricEffect(element) {
        const rect = element.getBoundingClientRect();
        
        // Crear rayo eléctrico
        const lightning = document.createElement('div');
        lightning.style.cssText = `
            position: fixed;
            width: 2px;
            height: ${rect.height}px;
            background: linear-gradient(to bottom, 
                transparent, 
                var(--primary-color), 
                var(--secondary-color), 
                transparent
            );
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top}px;
            pointer-events: none;
            z-index: 1000;
            animation: lightningStrike 0.3s ease-out;
            box-shadow: 0 0 10px var(--primary-color);
        `;
        
        document.body.appendChild(lightning);
        
        setTimeout(() => {
            if (lightning.parentNode) {
                lightning.parentNode.removeChild(lightning);
            }
        }, 300);
    }

    /**
     * Crear brillo en hover
     */
    createHoverGlow(element) {
        element.style.boxShadow = `
            0 0 20px rgba(0, 212, 255, 0.5),
            0 5px 15px rgba(0, 0, 0, 0.3)
        `;
        
        setTimeout(() => {
            element.style.boxShadow = '';
        }, 2000);
    }

    /**
     * Crear brillo en número de año
     */
    createNumberGlow(numberEl) {
        let glowIntensity = 0;
        const maxGlow = 30;
        const glowStep = 2;
        
        const glowInterval = setInterval(() => {
            glowIntensity += glowStep;
            numberEl.style.textShadow = `0 0 ${glowIntensity}px var(--primary-color)`;
            
            if (glowIntensity >= maxGlow) {
                clearInterval(glowInterval);
                
                // Fade out
                setTimeout(() => {
                    let fadeGlow = maxGlow;
                    const fadeInterval = setInterval(() => {
                        fadeGlow -= glowStep;
                        numberEl.style.textShadow = `0 0 ${fadeGlow}px var(--primary-color)`;
                        
                        if (fadeGlow <= 0) {
                            clearInterval(fadeInterval);
                            numberEl.style.textShadow = 'var(--glow-electric)';
                        }
                    }, 50);
                }, 1000);
            }
        }, 50);
    }

    /**
     * Manejo del scroll
     */
    handleScroll() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax para elementos flotantes
        this.floatingElements.forEach(element => {
            if (element.style.transform) {
                const currentTransform = element.style.transform;
                element.style.transform = currentTransform + ` translateY(${rate * 0.1}px)`;
            }
        });
        
        // Efecto de scroll en hero
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.transform = `translateY(${rate}px)`;
            hero.style.opacity = Math.max(0, 1 - scrolled / window.innerHeight);
        }
    }

    /**
     * Manejo del redimensionamiento
     */
    handleResize() {
        // Recalcular posiciones de elementos flotantes
        this.floatingElements.forEach(element => {
            element.style.left = Math.random() * 100 + '%';
            element.style.top = Math.random() * 100 + '%';
        });
        
        // Ajustar animaciones según el tamaño de pantalla
        if (window.innerWidth < 768) {
            this.config.floatingSpeed *= 0.5;
            this.config.sparkleInterval *= 2;
        } else {
            this.config.floatingSpeed = 0.5;
            this.config.sparkleInterval = 150;
        }
    }

    /**
     * Limpieza de recursos
     */
    cleanup() {
        if (this.animationObserver) {
            this.animationObserver.disconnect();
        }
        
        if (this.sparkleInterval) {
            clearInterval(this.sparkleInterval);
        }
        
        // Limpiar elementos dinámicos
        const dynamicElements = document.querySelectorAll(`
            .electric-spark,
            .random-sparkle,
            .celebration-particle,
            .hover-sparkle
        `);
        
        dynamicElements.forEach(el => {
            if (el.parentNode) {
                el.parentNode.removeChild(el);
            }
        });
        
        console.log('Recursos del curso limpiados');
    }

    /**
     * Método para reiniciar animaciones
     */
    restartAnimations() {
        this.cleanup();
        this.isInitialized = false;
        setTimeout(() => this.init(), 100);
    }
}

// CSS dinámico para animaciones
const dynamicCSS = `
@keyframes sparkFade {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
}

@keyframes voltageFlash {
    0%, 100% { background: var(--warning-color); }
    50% { background: #ffffff; box-shadow: 0 0 15px #ffffff; }
}

@keyframes sparkleTwinkle {
    0%, 100% { opacity: 0; transform: scale(0); }
    50% { opacity: 1; transform: scale(1); }
}

@keyframes celebrationBurst {
    0% { 
        opacity: 1; 
        transform: translate(0, 0) scale(1); 
    }
    100% { 
        opacity: 0; 
        transform: translate(var(--deltaX), var(--deltaY)) scale(0); 
    }
}

@keyframes rippleEffect {
    0% { transform: scale(0); opacity: 1; }
    100% { transform: scale(4); opacity: 0; }
}

@keyframes sparkleRise {
    0% { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
    }
    100% { 
        opacity: 0; 
        transform: translateY(-50px) scale(0); 
    }
}

@keyframes lightningStrike {
    0% { opacity: 0; transform: scaleY(0); }
    50% { opacity: 1; transform: scaleY(1); }
    100% { opacity: 0; transform: scaleY(1); }
}

.year-card {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.year-card.expanded .year-content {
    transition: max-height 0.5s ease-in-out;
}

.topic-item {
    transition: all 0.3s ease;
    transform: translateX(-20px);
    opacity: 0;
}

.year-card.expanded .topic-item {
    transform: translateX(0);
    opacity: 1;
}

.tech-card {
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.year-icon {
    transition: all 0.3s ease;
}

.year-number {
    transition: all 0.3s ease;
}

.tech-icon {
    transition: all 0.4s ease;
}

.floating-element {
    transition: all 0.1s ease;
}
`;

// Inyectar CSS dinámico
function injectDynamicStyles() {
    const styleSheet = document.createElement('style');
    styleSheet.textContent = dynamicCSS;
    document.head.appendChild(styleSheet);
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    injectDynamicStyles();
    window.vehicleHybridCourse = new VehicleHybridCourse();
});

// Limpieza al descargar la página
window.addEventListener('beforeunload', () => {
    if (window.vehicleHybridCourse) {
        window.vehicleHybridCourse.cleanup();
    }
});

// Reiniciar animaciones en cambio de visibilidad
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && window.vehicleHybridCourse) {
        window.vehicleHybridCourse.restartAnimations();
    }
});