// DEPORTE Y RECREACIÓN - FUNCIONALIDADES MEJORADAS

/**
 * Objeto principal para la gestión de la página de Deporte y Recreación
 * Incluye efectos visuales específicos para la temática deportiva
 */
const DeporteRecreacionPage = {
    // Configuración mejorada
    config: {
        animationDelay: 150,
        parallaxSpeed: 0.05,
        observerThreshold: 0.15,
        observerRootMargin: '0px 0px -30px 0px',
        sportIconRotationSpeed: 0.3,
        energyPulseInterval: 3000,
        cardHoverDelay: 100
    },

    // Estado de la aplicación
    state: {
        cardsAnimated: false,
        parallaxEnabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        isVisible: false,
        sportAnimationsActive: true,
        energyModeActive: false
    },

    // Elementos deportivos dinámicos
    sportElements: {
        decorativeIcons: [],
        energyParticles: [],
        motivationalPhrases: [
            "¡Muévete hacia tu futuro! 🏃‍♂️",
            "El deporte es vida 💪",
            "Entrena tu pasión ⚽",
            "Aventúrate en la naturaleza 🌲",
            "Nada hacia tus sueños 🏊‍♀️"
        ]
    },

    /**
     * Inicialización principal mejorada
     */
    init() {
        console.log('🏃‍♂️ Iniciando página de Deporte y Recreación...');

        this.setupEventListeners();
        this.animateCards();
        this.setupIntersectionObserver();
        this.initParallax();
        this.setupAccessibility();
        this.initEnergyEffects();
        this.setupSportInteractions();

        console.log('✅ Página de Deporte y Recreación iniciada correctamente');
    },

    /**
     * Configurar event listeners mejorados
     */
    setupEventListeners() {
        // Event listener para cambios de tema
        document.addEventListener('themeChanged', (e) => {
            this.handleThemeChange(e.detail.theme);
        });

        // Event listener para scroll con throttling
        if (this.state.parallaxEnabled) {
            window.addEventListener('scroll', throttle(() => {
                this.handleScroll();
            }, 16));
        }

        // Event listeners para interactividad deportiva
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowUp') this.triggerEnergyBoost();
        });

        // Listeners para tarjetas deportivas
        const cards = document.querySelectorAll('.curso-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.handleCardHover(e.target);
            });

            card.addEventListener('mouseleave', (e) => {
                this.handleCardLeave(e.target);
            });
        });
    },

    /**
     * Animar tarjetas con efectos deportivos
     */
    animateCards() {
        const cards = document.querySelectorAll('.curso-card');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const card = entry.target;

                    // Animación escalonada con efecto deportivo
                    setTimeout(() => {
                        card.classList.add('fade-in');
                        this.addSportCardEffects(card, index);
                    }, index * this.config.cardHoverDelay);

                    observer.unobserve(card);
                }
            });
        }, {
            threshold: this.config.observerThreshold,
            rootMargin: this.config.observerRootMargin
        });

        cards.forEach(card => observer.observe(card));
    },

    /**
     * Agregar efectos específicos a cada tarjeta deportiva
     */
    addSportCardEffects(card, index) {
        const illustration = card.querySelector('.card-illustration');

        if (illustration) {
            // Efectos específicos por tipo de curso
            switch (index) {
                case 0: // Deporte y Educación Física
                    this.addFieldSportEffects(illustration);
                    break;
                case 1: // Deportes Náuticos
                    this.addWaterSportEffects(illustration);
                    break;
                case 2: // Recreación
                    this.addRecreationEffects(illustration);
                    break;
            }
        }
    },

    /**
     * Efectos para deportes de campo
     */
    addFieldSportEffects(element) {
        element.style.boxShadow = '0 15px 40px rgba(34, 197, 94, 0.4)';
        element.addEventListener('click', () => {
            this.showMotivationalMessage('¡Corre hacia tus metas! ⚽🏃‍♂️');
        });
    },

    /**
     * Efectos para deportes náuticos
     */
    addWaterSportEffects(element) {
        element.style.boxShadow = '0 15px 40px rgba(14, 165, 233, 0.4)';
        element.addEventListener('click', () => {
            this.showMotivationalMessage('¡Navega hacia el éxito! 🌊🚣‍♀️');
        });
    },

    /**
     * Efectos para recreación
     */
    addRecreationEffects(element) {
        element.style.boxShadow = '0 15px 40px rgba(249, 115, 22, 0.4)';
        element.addEventListener('click', () => {
            this.showMotivationalMessage('¡Recrea tu futuro! 🎭🌲');
        });
    },

    /**
     * Mostrar mensaje motivacional
     */
    showMotivationalMessage(message) {
        // Crear elemento temporal para mensaje
        const messageElement = document.createElement('div');
        messageElement.textContent = message;
        messageElement.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #00d4aa, #1e40af);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            font-weight: bold;
            z-index: 1000;
            animation: slideInRight 0.5s ease, slideOutRight 0.5s ease 2.5s;
            box-shadow: 0 10px 25px rgba(0, 212, 170, 0.3);
        `;

        document.body.appendChild(messageElement);

        // Remover después de 3 segundos
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 3000);
    },

    /**
     * Manejar hover de tarjetas deportivas
     */
    handleCardHover(card) {
        // Efectos de energía al hacer hover
        card.style.transform = 'translateY(-20px) scale(1.03)';

        const illustration = card.querySelector('.card-illustration');
        if (illustration) {
            illustration.style.transform = 'scale(1.15) rotate(5deg)';
        }
    },

    /**
     * Manejar salida del hover
     */
    handleCardLeave(card) {
        card.style.transform = '';

        const illustration = card.querySelector('.card-illustration');
        if (illustration) {
            illustration.style.transform = '';
        }
    },

    /**
     * Configurar Intersection Observer mejorado
     */
    setupIntersectionObserver() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');

                    // Efectos específicos para diferentes elementos
                    if (entry.target.classList.contains('hero-section')) {
                        this.triggerHeroEffects();
                    } else if (entry.target.classList.contains('benefits-section')) {
                        this.animateBenefitCards();
                    }
                }
            });
        }, {
            threshold: 0.3,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observar elementos principales
        const elementsToObserve = document.querySelectorAll('.hero-section, .benefits-section, .section-title');
        elementsToObserve.forEach(element => observer.observe(element));
    },

    /**
     * Efectos para la sección hero
     */
    triggerHeroEffects() {
        const heroIllustration = document.querySelector('.hero-illustration');
        if (heroIllustration) {
            heroIllustration.style.animation = 'hero-pulse 4s ease-in-out infinite';
        }

        // Agregar efecto de ondas de energía
        this.createEnergyWaves();
    },

    /**
     * Crear ondas de energía
     */
    createEnergyWaves() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        for (let i = 0; i < 3; i++) {
            const wave = document.createElement('div');
            wave.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 20px;
                height: 20px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                animation: energyWave 3s ease-out infinite;
                animation-delay: ${i * 0.5}s;
                pointer-events: none;
            `;

            heroSection.appendChild(wave);

            // Remover después de la animación
            setTimeout(() => {
                if (wave.parentNode) {
                    wave.parentNode.removeChild(wave);
                }
            }, 6000);
        }
    },

    /**
     * Animar tarjetas de beneficios
     */
    animateBenefitCards() {
        const benefitCards = document.querySelectorAll('.benefit-card');
        benefitCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';

                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            }, index * 200);
        });
    },

    /**
     * Inicializar efectos de parallax deportivo
     */
    initParallax() {
        if (!this.state.parallaxEnabled) {
            console.log('Parallax deshabilitado por preferencia de usuario.');
            return;
        }

        console.log('🌟 Parallax deportivo habilitado.');
    },

    /**
     * Manejar el evento de scroll con efectos deportivos
     */
    handleScroll() {
        const scrollPosition = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercentage = scrollPosition / maxScroll;

        // Actualizar elementos deportivos basados en el scroll
        this.updateSportDecorations(scrollPercentage);

        // Efecto parallax en elementos específicos
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrollPosition * this.config.parallaxSpeed}px)`;
        }
    },

    /**
     * Actualizar decoraciones deportivas
     */
    updateSportDecorations(scrollPercentage = 0) {
        this.sportElements.decorativeIcons.forEach((icon, index) => {
            const speed = 0.5 + (index * 0.1);
            const rotation = scrollPercentage * 360 * speed;

            if (icon.style.transform.includes('rotate')) {
                icon.style.transform = icon.style.transform.replace(/rotate\([^)]*\)/, `rotate(${rotation}deg)`);
            } else {
                icon.style.transform += ` rotate(${rotation}deg)`;
            }
        });
    },

    /**
     * Inicializar efectos de energía
     */
    initEnergyEffects() {
        // Pulso energético periódico
        setInterval(() => {
            if (this.state.energyModeActive) {
                this.triggerEnergyPulse();
            }
        }, this.config.energyPulseInterval);
    },

    /**
     * Activar pulso de energía
     */
    triggerEnergyPulse() {
        const cards = document.querySelectorAll('.curso-card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.boxShadow = '0 0 30px rgba(0, 212, 170, 0.5)';
                setTimeout(() => {
                    card.style.boxShadow = '';
                }, 300);
            }, index * 100);
        });
    },

    /**
     * Activar modo energía
     */
    triggerEnergyBoost() {
        this.state.energyModeActive = !this.state.energyModeActive;

        if (this.state.energyModeActive) {
            document.body.style.filter = 'saturate(1.2) brightness(1.1)';
            this.showMotivationalMessage('🔥 ¡MODO ENERGÍA ACTIVADO! 🔥');
        } else {
            document.body.style.filter = '';
            this.showMotivationalMessage('😌 Modo normal restaurado');
        }
    },

    /**
     * Configurar interacciones deportivas específicas
     */
    setupSportInteractions() {
        // Easter egg: Secuencia de teclas deportivas
        let keySequence = [];
        const targetSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown'];

        document.addEventListener('keydown', (e) => {
            keySequence.push(e.key);
            if (keySequence.length > targetSequence.length) {
                keySequence.shift();
            }

            if (JSON.stringify(keySequence) === JSON.stringify(targetSequence)) {
                this.activateSportMode();
                keySequence = [];
            }
        });

        // Interacción con elementos deportivos
        const sportDecorations = document.querySelectorAll('.sport-decoration');
        sportDecorations.forEach(decoration => {
            decoration.addEventListener('click', (e) => {
                e.target.style.animation = 'none';
                setTimeout(() => {
                    e.target.style.animation = '';
                }, 10);
            });
        });
    },

    /**
     * Activar modo deportivo especial
     */
    activateSportMode() {
        this.showMotivationalMessage('🏆 ¡MODO CAMPEÓN ACTIVADO! 🏆');

        // Efectos visuales especiales
        document.body.style.transition = 'all 0.5s ease';
        document.body.style.transform = 'scale(1.02)';

        setTimeout(() => {
            document.body.style.transform = '';
        }, 1000);

        // Crear confeti deportivo
        this.createSportConfetti();
    },

    /**
     * Crear confeti deportivo
     */
    createSportConfetti() {
        const emojis = ['🏆', '⭐', '🎯', '💪', '🏃‍♂️', '🏃‍♀️'];

        for (let i = 0; i < 20; i++) {
            const confetti = document.createElement('div');
            confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            confetti.style.cssText = `
                position: fixed;
                font-size: 24px;
                left: ${Math.random() * 100}vw;
                top: -50px;
                z-index: 1000;
                pointer-events: none;
                animation: confettiFall 3s linear forwards;
                animation-delay: ${Math.random() * 2}s;
            `;

            document.body.appendChild(confetti);

            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 5000);
        }
    },

    /**
     * Manejar el cambio de tema
     */
    handleThemeChange(theme) {
        console.log(`🎨 Tema cambiado a: ${theme}. Adaptando elementos deportivos...`);

        // Actualizar colores de elementos deportivos según el tema
        const sportElements = document.querySelectorAll('.sport-decoration-svg');
        sportElements.forEach(element => {
            if (theme === 'oscuro') {
                element.style.color = '#00f5d4';
            } else {
                element.style.color = '#00d4aa';
            }
        });
    },

    /**
     * Configuración de accesibilidad mejorada
     */
    setupAccessibility() {
        // Manejo del salto de enlace
        const skipLink = document.querySelector('.skip-link');
        const mainContent = document.getElementById('main-content');

        if (skipLink && mainContent) {
            skipLink.addEventListener('click', (e) => {
                e.preventDefault();
                mainContent.focus();
                this.showMotivationalMessage('🎯 ¡Directo al contenido!');
            });
        }

        // Navegación por teclado mejorada
        const cards = document.querySelectorAll('.curso-card');
        cards.forEach((card, index) => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'article');
            card.setAttribute('aria-label', `Curso ${index + 1} de deportes`);

            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleCardActivation(card);
                }
            });
        });
    },

    /**
     * Manejar activación de tarjeta por teclado
     */
    handleCardActivation(card) {
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        this.showMotivationalMessage('💯 ¡Excelente elección deportiva!');
    },

    /**
     * Cleanup y destructor
     */
    destroy() {
        // Limpiar event listeners y elementos creados dinámicamente
        window.removeEventListener('scroll', this.handleScroll);

        console.log('🧹 Página de Deporte y Recreación limpiada correctamente');
    }
};

/**
 * Utilidades deportivas específicas
 */
window.DeporteRecreacionUtils = {
    /**
     * Validar email con mensaje deportivo
     */
    validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = re.test(email);

        if (isValid) {
            console.log('📧 ¡Email válido! Listo para la acción deportiva.');
        }

        return isValid;
    },

    /**
     * Formatear números con estilo deportivo
     */
    formatearNumero(numero, decimales = 0, suffix = '') {
        const formatted = new Intl.NumberFormat('es-UY', {
            minimumFractionDigits: decimales,
            maximumFractionDigits: decimales
        }).format(numero);

        return `${formatted}${suffix}`;
    },

    /**
     * Detectar dispositivo móvil para optimización deportiva
     */
    esMobil() {
        const isMobile = window.innerWidth <= 768;
        if (isMobile) {
            console.log('📱 Optimizando experiencia deportiva para móvil');
        }
        return isMobile;
    },

    /**
     * Generar mensaje motivacional aleatorio
     */
    getMensajeMotivacional() {
        const mensajes = [
            "¡Tu futuro deportivo empieza hoy! 🚀",
            "Cada paso cuenta hacia la meta 🎯",
            "El deporte es tu pasión, hazlo profesión 💼",
            "Supera tus límites cada día 💪",
            "La aventura te está esperando 🌲",
            "Nada es imposible con determinación 🏊‍♀️"
        ];

        return mensajes[Math.floor(Math.random() * mensajes.length)];
    },

    /**
     * Obtener color temático según el curso
     */
    getColorTematico(cursoIndex) {
        const colores = [
            '#22c55e', // Verde campo deportivo
            '#0ea5e9', // Azul náutico
            '#f97316'  // Naranja recreación
        ];

        return colores[cursoIndex] || '#00d4aa';
    }
};

/**
 * Animaciones CSS dinámicas agregadas por JavaScript
 */
const addSportAnimations = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% { opacity: 1; transform: translateY(0) scale(1); }
            100% { opacity: 0; transform: translateY(-100px) scale(0.3); }
        }
        
        @keyframes energyWave {
            0% { width: 20px; height: 20px; opacity: 1; }
            100% { width: 200px; height: 200px; opacity: 0; }
        }
        
        @keyframes floatSport {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-30px) rotate(180deg); }
        }
        
        @keyframes confettiFall {
            0% { transform: translateY(-50px) rotate(0deg); }
            100% { transform: translateY(100vh) rotate(720deg); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
};

/**
 * Inicialización cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function () {
    console.log('🏃‍♂️ DOM cargado - Verificando página de deportes...');

    // Inicializa efectos centralizados de decoraciones y partículas deportivas
    if (window.ParticulasCursorUTU) {
        ParticulasCursorUTU.init('deporte');
    }

    // Verificar que estamos en la página correcta
    if (document.querySelector('.cursos-seccion')) {
        addSportAnimations();
        DeporteRecreacionPage.init();

        // Mensaje de bienvenida deportivo
        setTimeout(() => {
            console.log('🏆 ' + window.DeporteRecreacionUtils.getMensajeMotivacional());
        }, 1000);
    } else {
        console.log('ℹ️ No es la página de deportes y recreación');
    }
});

/**
 * Manejo de errores específicos para deportes
 */
window.addEventListener('error', function (e) {
    console.error('🚨 Error en página de Deporte y Recreación:', e.error);

    if (e.error.message.includes('DeporteRecreacionPage')) {
        console.warn('⚠️ Error detectado en funcionalidad deportiva. Aplicando modo seguro...');

        // Mostrar mensaje de error amigable
        const errorMessage = document.createElement('div');
        errorMessage.innerHTML = `
            <div style="
                position: fixed; top: 20px; left: 20px; 
                background: linear-gradient(135deg, #ef4444, #dc2626);
                color: white; padding: 1rem; border-radius: 8px;
                z-index: 1000; max-width: 300px;
                box-shadow: 0 10px 25px rgba(239, 68, 68, 0.3);
            ">
                🏃‍♂️ Algunas funciones deportivas están temporalmente fuera de juego. 
                ¡Pero el contenido principal sigue disponible!
            </div>
        `;

        document.body.appendChild(errorMessage);

        setTimeout(() => {
            if (errorMessage.parentNode) {
                errorMessage.parentNode.removeChild(errorMessage);
            }
        }, 5000);
    }
});

/**
 * Limpieza al salir de la página
 */
window.addEventListener('beforeunload', function () {
    if (typeof DeporteRecreacionPage !== 'undefined' && DeporteRecreacionPage.destroy) {
        DeporteRecreacionPage.destroy();
    }
});