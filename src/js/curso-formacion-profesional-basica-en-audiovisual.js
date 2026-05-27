/**
 * Curso Formación Profesional Básica en Audiovisual - JavaScript
 * Manejo de animaciones e interacciones específicas para la página de audiovisual
 */

class AudiovisualPageController {
    constructor() {
        this.animationElements = [];
        this.isInitialized = false;
        this.resizeObserver = null;
        this.intersectionObserver = null;
        this.celebrationActive = false;
        this.animatedElements = new Set(); // Para evitar re-animaciones
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        try {
            this.setupIntersectionObserver();
            this.setupEventListeners();
            this.initializeAnimations();
            this.setupResizeObserver();
            this.createFloatingElements();
            
            this.isInitialized = true;
            console.log('AudiovisualPageController initialized successfully');
        } catch (error) {
            console.error('Error initializing AudiovisualPageController:', error);
        }
    }

    /**
     * Configurar Intersection Observer para animaciones al hacer scroll
     */
    setupIntersectionObserver() {
        const options = {
            threshold: [0.1, 0.3, 0.5],
            rootMargin: '-50px 0px -50px 0px'
        };

        this.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                    this.animateElement(entry.target);
                    this.animatedElements.add(entry.target); // Marcar como animado
                }
            });
        }, options);

        // Observar elementos animables
        const animatableElements = document.querySelectorAll(
            '.process-step, .year-card, .equipment-item, .hero-content, .cta-content'
        );
        
        animatableElements.forEach(el => {
            this.intersectionObserver.observe(el);
        });
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Botones del hero
        const explorarBtn = document.getElementById('explorar-curso');
        const portfolioBtn = document.getElementById('ver-portfolio');
        
        if (explorarBtn) {
            explorarBtn.addEventListener('click', () => this.handleExplorarCurso());
        }
        
        if (portfolioBtn) {
            portfolioBtn.addEventListener('click', () => this.handleVerPortfolio());
        }

        // Botones CTA
        const inscribirBtn = document.getElementById('inscribirme');
        const infoBtn = document.getElementById('mas-info');
        
        if (inscribirBtn) {
            inscribirBtn.addEventListener('click', () => this.handleInscripcion());
        }
        
        if (infoBtn) {
            infoBtn.addEventListener('click', () => this.handleMasInfo());
        }

        // Eventos de hover para tarjetas
        this.setupCardHoverEffects();

        // Eventos de teclado para accesibilidad
        this.setupKeyboardNavigation();
    }

    /**
     * Animar elemento cuando entra en el viewport
     */
    animateElement(element) {
        const animationType = this.getAnimationType(element);
        
        element.classList.add('visible');
        
        // Aplicar animación específica según el tipo
        switch (animationType) {
            case 'hero':
                this.animateHero(element);
                break;
            case 'process':
                this.animateProcess(element);
                break;
            case 'year-card':
                this.animateYearCard(element);
                break;
            case 'equipment':
                this.animateEquipment(element);
                break;
            case 'cta':
                this.animateCTA(element);
                break;
        }
    }

    /**
     * Determinar tipo de animación según el elemento
     */
    getAnimationType(element) {
        if (element.classList.contains('hero-content')) return 'hero';
        if (element.classList.contains('process-step')) return 'process';
        if (element.classList.contains('year-card')) return 'year-card';
        if (element.classList.contains('equipment-item')) return 'equipment';
        if (element.classList.contains('cta-content')) return 'cta';
        return 'default';
    }

    /**
     * Animación específica para el hero
     */
    animateHero(element) {
        const title = element.querySelector('.hero-title');
        const description = element.querySelector('.hero-description');
        const actions = element.querySelector('.hero-actions');
        
        if (title) {
            title.style.animation = 'fadeInUp 1s ease 0.2s both';
            // Solo ejecutar typewriter si no se ha ejecutado antes
            if (!title.dataset.typewriterExecuted) {
                this.typewriterEffect(title);
                title.dataset.typewriterExecuted = 'true';
            }
        }
        if (description) {
            description.style.animation = 'fadeInUp 1s ease 0.4s both';
        }
        if (actions) {
            actions.style.animation = 'fadeInUp 1s ease 0.6s both';
        }
    }

    /**
     * Animación para los pasos del proceso
     */
    animateProcess(element) {
        const stepNumber = element.dataset.step;
        const delay = parseInt(stepNumber) * 0.2;
        
        element.style.animation = `scaleIn 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${delay}s both`;
        
        // Efecto de pulso en el icono
        setTimeout(() => {
            const icon = element.querySelector('.step-icon');
            if (icon) {
                icon.style.animation = 'pulse 2s ease-in-out infinite';
            }
        }, (delay + 0.8) * 1000);
    }

    /**
     * Animación para las tarjetas de años
     */
    animateYearCard(element) {
        const yearNumber = element.dataset.year;
        const isEven = parseInt(yearNumber) % 2 === 0;
        const animationClass = isEven ? 'fadeInRight' : 'fadeInLeft';
        
        element.classList.add(animationClass);
        
        // Animar contenido interno con retraso
        setTimeout(() => {
            const subjects = element.querySelectorAll('.subject-category li');
            subjects.forEach((subject, index) => {
                setTimeout(() => {
                    subject.style.animation = 'fadeInUp 0.3s ease both';
                }, index * 50);
            });
        }, 500);
    }

    /**
     * Animación para equipamiento
     */
    animateEquipment(element) {
        element.classList.add('scaleIn');
        
        // Efecto especial basado en el tipo de equipo
        const equipmentType = element.dataset.equipment;
        const icon = element.querySelector('.equipment-icon');
        
        if (icon && equipmentType) {
            setTimeout(() => {
                this.addEquipmentSpecialEffect(icon, equipmentType);
            }, 800);
        }
    }

    /**
     * Animación para CTA
     */
    animateCTA(element) {
        element.classList.add('fadeInUp');
        
        // Animación especial para el countdown
        const countdown = document.querySelector('.film-countdown');
        if (countdown && !countdown.dataset.countdownAnimated) {
            setTimeout(() => {
                this.animateCountdown(countdown);
                countdown.dataset.countdownAnimated = 'true';
            }, 1000);
        }
    }

    /**
     * Efectos especiales para iconos de equipamiento
     */
    addEquipmentSpecialEffect(icon, type) {
        switch (type) {
            case 'cameras':
                icon.style.cursor = 'pointer';
                if (!icon.dataset.clickHandlerAdded) {
                    icon.addEventListener('click', () => this.cameraFlashEffect(icon));
                    icon.dataset.clickHandlerAdded = 'true';
                }
                break;
            case 'audio':
                if (!icon.dataset.soundWaveAdded) {
                    this.addSoundWaveEffect(icon);
                    icon.dataset.soundWaveAdded = 'true';
                }
                break;
            case 'lighting':
                if (!icon.dataset.lightingAdded) {
                    this.addLightingEffect(icon);
                    icon.dataset.lightingAdded = 'true';
                }
                break;
            case 'editing':
                if (!icon.dataset.editingAdded) {
                    this.addEditingEffect(icon);
                    icon.dataset.editingAdded = 'true';
                }
                break;
        }
    }

    /**
     * Efecto de flash de cámara
     */
    cameraFlashEffect(icon) {
        const flash = document.createElement('div');
        flash.className = 'camera-flash';
        flash.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 100px;
            height: 100px;
            background: white;
            border-radius: 50%;
            transform: translate(-50%, -50%) scale(0);
            pointer-events: none;
            z-index: 10;
        `;
        
        icon.parentElement.style.position = 'relative';
        icon.parentElement.appendChild(flash);
        
        flash.style.animation = 'flashEffect 0.3s ease-out';
        
        setTimeout(() => {
            flash.remove();
        }, 300);
    }

    /**
     * Efecto de ondas sonoras
     */
    addSoundWaveEffect(icon) {
        for (let i = 0; i < 3; i++) {
            const wave = document.createElement('div');
            wave.className = 'sound-wave';
            wave.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                width: 20px;
                height: 20px;
                border: 2px solid var(--primary-color);
                border-radius: 50%;
                transform: translate(-50%, -50%);
                pointer-events: none;
                animation: soundWave 2s ease-out infinite ${i * 0.3}s;
            `;
            
            icon.parentElement.style.position = 'relative';
            icon.parentElement.appendChild(wave);
        }
    }

    /**
     * Efecto de iluminación
     */
    addLightingEffect(icon) {
        const glow = document.createElement('div');
        glow.className = 'lighting-glow';
        glow.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 80px;
            height: 80px;
            background: radial-gradient(circle, var(--highlight-color) 0%, transparent 70%);
            transform: translate(-50%, -50%);
            pointer-events: none;
            animation: lightingPulse 3s ease-in-out infinite;
        `;
        
        icon.parentElement.style.position = 'relative';
        icon.parentElement.appendChild(glow);
    }

    /**
     * Efecto de edición
     */
    addEditingEffect(icon) {
        const timeline = document.createElement('div');
        timeline.className = 'editing-timeline';
        timeline.style.cssText = `
            position: absolute;
            bottom: 10px;
            left: 10%;
            width: 80%;
            height: 4px;
            background: var(--bg-light-alt);
            border-radius: 2px;
            overflow: hidden;
        `;
        
        const progress = document.createElement('div');
        progress.style.cssText = `
            width: 0%;
            height: 100%;
            background: var(--gradient-primary);
            animation: editingProgress 3s ease-in-out infinite;
        `;
        
        timeline.appendChild(progress);
        icon.parentElement.style.position = 'relative';
        icon.parentElement.appendChild(timeline);
    }

    /**
     * Configurar efectos hover para tarjetas
     */
    setupCardHoverEffects() {
        const cards = document.querySelectorAll('.process-step, .year-card, .equipment-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                this.createCelebrationParticles(card);
            });
        });
    }

    /**
     * Crear partículas de celebración
     */
    createCelebrationParticles(element) {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.className = 'celebration-particle';
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: var(--accent-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
            `;
            
            document.body.appendChild(particle);
            
            // Animación de partícula
            const angle = (i * 60) * Math.PI / 180;
            const distance = 50 + Math.random() * 30;
            const duration = 0.8 + Math.random() * 0.4;
            
            particle.animate([
                {
                    transform: 'translate(0, 0) scale(0)',
                    opacity: 1
                },
                {
                    transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(1)`,
                    opacity: 0
                }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).addEventListener('finish', () => {
                particle.remove();
            });
        }
        
        setTimeout(() => {
            this.celebrationActive = false;
        }, 1000);
    }

    /**
     * Efecto typewriter mejorado para títulos (solo se ejecuta una vez)
     */
    typewriterEffect(element) {
        if (!element) return;
        
        const spans = element.querySelectorAll('span');
        if (spans.length === 0) return;
        
        // Guardar el texto original de cada span
        const originalTexts = Array.from(spans).map(span => span.textContent);
        
        // Limpiar el contenido de los spans
        spans.forEach(span => {
            span.textContent = '';
            span.style.opacity = '1'; // Asegurar visibilidad
        });
        
        // Animar cada span secuencialmente
        spans.forEach((span, spanIndex) => {
            const text = originalTexts[spanIndex];
            const baseDelay = spanIndex * 800; // Retraso entre spans
            
            [...text].forEach((char, charIndex) => {
                setTimeout(() => {
                    span.textContent += char;
                }, baseDelay + (charIndex * 80));
            });
        });
    }

    /**
     * Animación del countdown (solo se ejecuta una vez)
     */
    animateCountdown(countdown) {
        const circles = countdown.querySelectorAll('.countdown-circle');
        const action = countdown.querySelector('.countdown-action');
        
        circles.forEach((circle, index) => {
            setTimeout(() => {
                circle.style.animation = 'countdownPop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }, index * 300);
        });
        
        setTimeout(() => {
            if (action) {
                action.style.animation = 'actionAppear 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        }, circles.length * 300 + 200);
    }

    /**
     * Crear elementos flotantes adicionales
     */
    createFloatingElements() {
        const existingElements = document.querySelectorAll('.floating-element').length;
        if (existingElements < 10) {
            for (let i = 0; i < 4; i++) {
                setTimeout(() => {
                    this.createFloatingElement();
                }, i * 2000);
            }
        }
    }

    /**
     * Crear un elemento flotante individual
     */
    createFloatingElement() {
        const container = document.querySelector('.background-animation');
        if (!container) return;
        
        const element = document.createElement('div');
        element.className = 'floating-element dynamic';
        
        const shapes = ['circle', 'square', 'triangle'];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        
        const size = 20 + Math.random() * 40;
        const left = Math.random() * 100;
        const animationDuration = 15 + Math.random() * 10;
        const delay = Math.random() * 5;
        
        element.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}%;
            top: 100%;
            background: var(--primary-color);
            opacity: 0.02;
            animation: float ${animationDuration}s infinite linear ${delay}s;
        `;
        
        if (shape === 'circle') {
            element.style.borderRadius = '50%';
        } else if (shape === 'triangle') {
            element.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)';
        }
        
        container.appendChild(element);
        
        // Remover elemento después de la animación
        setTimeout(() => {
            if (element.parentNode) {
                element.remove();
            }
        }, (animationDuration + delay) * 1000);
    }

    /**
     * Configurar navegación por teclado
     */
    setupKeyboardNavigation() {
        const interactiveElements = document.querySelectorAll(
            '.hero-btn, .cta-btn, .process-step, .equipment-item'
        );
        
        interactiveElements.forEach(element => {
            element.setAttribute('tabindex', '0');
            
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    element.click();
                }
            });
        });
    }

    /**
     * Configurar ResizeObserver para optimización
     */
    setupResizeObserver() {
        if (!window.ResizeObserver) return;
        
        this.resizeObserver = new ResizeObserver(entries => {
            // Optimizar animaciones en resize
            this.debounce(() => {
                this.handleResize();
            }, 250)();
        });
        
        this.resizeObserver.observe(document.body);
    }

    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        // Reposicionar elementos flotantes si es necesario
        const floatingElements = document.querySelectorAll('.floating-element.dynamic');
        floatingElements.forEach(el => {
            const left = Math.random() * 100;
            el.style.left = `${left}%`;
        });
    }

    /**
     * Inicializar todas las animaciones
     */
    initializeAnimations() {
        // Añadir clases CSS para animaciones
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeInUp {
                from {
                    opacity: 0;
                    transform: translateY(30px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes scaleIn {
                from {
                    opacity: 0;
                    transform: scale(0.8);
                }
                to {
                    opacity: 1;
                    transform: scale(1);
                }
            }
            
            @keyframes pulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            
            @keyframes flashEffect {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                50% { transform: translate(-50%, -50%) scale(1); opacity: 0.8; }
                100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
            }
            
            @keyframes soundWave {
                0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
                100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
            }
            
            @keyframes lightingPulse {
                0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
                50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.2); }
            }
            
            @keyframes editingProgress {
                0% { width: 0%; }
                70% { width: 100%; }
                100% { width: 100%; }
            }
            
            @keyframes countdownPop {
                0% { transform: scale(1); }
                50% { transform: scale(1.3); }
                100% { transform: scale(1); }
            }
            
            @keyframes actionAppear {
                0% { opacity: 0; transform: scale(0.5); }
                100% { opacity: 1; transform: scale(1); }
            }
            
            .fadeInLeft {
                animation: fadeInLeft 0.8s ease both;
            }
            
            .fadeInRight {
                animation: fadeInRight 0.8s ease both;
            }
            
            @keyframes fadeInLeft {
                from {
                    opacity: 0;
                    transform: translateX(-50px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes fadeInRight {
                from {
                    opacity: 0;
                    transform: translateX(50px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Handlers para botones del hero
     */
    handleExplorarCurso() {
        // Scroll suave a la sección del programa
        const programSection = document.querySelector('.academic-program');
        if (programSection) {
            programSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
            
            // Añadir efecto de destaque
            setTimeout(() => {
                if (!programSection.dataset.highlighted) {
                    programSection.style.animation = 'highlight 2s ease-in-out';
                    programSection.dataset.highlighted = 'true';
                }
            }, 500);
        }
        
        // Analytics tracking (si está disponible)
        this.trackEvent('explorar_curso_clicked');
    }

    handleVerPortfolio() {
        // Simular apertura de modal de portfolio
        this.createPortfolioModal();
        this.trackEvent('ver_portfolio_clicked');
    }

    /**
     * Handlers para botones CTA
     */
    handleInscripcion() {
        // Crear formulario de inscripción dinámico
        this.createInscriptionModal();
        this.trackEvent('inscripcion_clicked');
    }

    handleMasInfo() {
        // Crear modal de información adicional
        this.createInfoModal();
        this.trackEvent('mas_info_clicked');
    }

    /**
     * Crear modal de portfolio
     */
    createPortfolioModal() {
        const modal = document.createElement('div');
        modal.className = 'portfolio-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()">
                <div class="modal-content" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h3>🎬 Portfolio de Estudiantes</h3>
                        <button class="modal-close" onclick="this.closest('.portfolio-modal').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="portfolio-grid">
                            <div class="portfolio-item">
                                <div class="video-placeholder">
                                    <div class="play-button">▶</div>
                                    <p>Cortometraje "Luces de la Ciudad"</p>
                                    <span>Por María González - 2° Año</span>
                                </div>
                            </div>
                            <div class="portfolio-item">
                                <div class="video-placeholder">
                                    <div class="play-button">▶</div>
                                    <p>Documental "Artesanos del Barrio"</p>
                                    <span>Por Carlos Rodríguez - 2° Año</span>
                                </div>
                            </div>
                            <div class="portfolio-item">
                                <div class="video-placeholder">
                                    <div class="play-button">▶</div>
                                    <p>Video Musical "Ritmos Urbanos"</p>
                                    <span>Por Ana Martínez - 1° Año</span>
                                </div>
                            </div>
                        </div>
                        <p class="portfolio-note">
                            Estos son algunos ejemplos de los proyectos realizados por nuestros estudiantes. 
                            Cada trabajo representa horas de aprendizaje, creatividad y pasión por el audiovisual.
                        </p>
                    </div>
                </div>
            </div>
        `;
        
        this.styleModal(modal, 'portfolio');
        document.body.appendChild(modal);
        
        // Animación de entrada
        setTimeout(() => modal.classList.add('show'), 10);
    }

    /**
     * Crear modal de inscripción
     */
    createInscriptionModal() {
        const modal = document.createElement('div');
        modal.className = 'inscription-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()">
                <div class="modal-content" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h3>🚀 Inscripción al Curso</h3>
                        <button class="modal-close" onclick="this.closest('.inscription-modal').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <form class="inscription-form">
                            <div class="form-group">
                                <label>Nombre completo</label>
                                <input type="text" required placeholder="Tu nombre completo">
                            </div>
                            <div class="form-group">
                                <label>Email</label>
                                <input type="email" required placeholder="tu@email.com">
                            </div>
                            <div class="form-group">
                                <label>Teléfono</label>
                                <input type="tel" required placeholder="099 123 456">
                            </div>
                            <div class="form-group">
                                <label>¿Por qué te interesa el audiovisual?</label>
                                <textarea placeholder="Cuéntanos tu motivación..."></textarea>
                            </div>
                            <div class="form-group">
                                <label>
                                    <input type="checkbox" required>
                                    Acepto los términos y condiciones
                                </label>
                            </div>
                            <button type="submit" class="btn-primary">Enviar Inscripción</button>
                        </form>
                    </div>
                </div>
            </div>
        `;
        
        this.styleModal(modal, 'inscription');
        document.body.appendChild(modal);
        
        // Configurar formulario
        this.setupInscriptionForm(modal);
        
        setTimeout(() => modal.classList.add('show'), 10);
    }

    /**
     * Crear modal de información
     */
    createInfoModal() {
        const modal = document.createElement('div');
        modal.className = 'info-modal';
        modal.innerHTML = `
            <div class="modal-overlay" onclick="this.parentElement.remove()">
                <div class="modal-content" onclick="event.stopPropagation()">
                    <div class="modal-header">
                        <h3>📋 Información Adicional</h3>
                        <button class="modal-close" onclick="this.closest('.info-modal').remove()">×</button>
                    </div>
                    <div class="modal-body">
                        <div class="info-section">
                            <h4>📅 Horarios</h4>
                            <p>Lunes a Viernes: 8:00 - 17:00<br>
                               Modalidad presencial con prácticas intensivas</p>
                        </div>
                        <div class="info-section">
                            <h4>📍 Ubicación</h4>
                            <p>Escuela Técnica UTU<br>
                               Centro de Montevideo<br>
                               Aulas especializadas con equipamiento profesional</p>
                        </div>
                        <div class="info-section">
                            <h4>🎓 Certificación</h4>
                            <p>Título oficial de Formación Profesional Básica en Audiovisual<br>
                               Reconocido por el Ministerio de Educación</p>
                        </div>
                        <div class="info-section">
                            <h4>💼 Salida Laboral</h4>
                            <p>• Operador de cámara<br>
                               • Técnico de sonido<br>
                               • Editor de video<br>
                               • Asistente de producción</p>
                        </div>
                        <div class="info-section">
                            <h4>📞 Contacto</h4>
                            <p>Teléfono: 2900 2000<br>
                               Email: audiovisual@utu.edu.uy<br>
                               WhatsApp: 099 123 456</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        this.styleModal(modal, 'info');
        document.body.appendChild(modal);
        
        setTimeout(() => modal.classList.add('show'), 10);
    }

    /**
     * Aplicar estilos a modales
     */
    styleModal(modal, type) {
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // Agregar estilos CSS dinámicamente si no existen
        if (!document.getElementById('modal-styles')) {
            const modalStyles = document.createElement('style');
            modalStyles.id = 'modal-styles';
            modalStyles.textContent = `
                .modal-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    backdrop-filter: blur(5px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                }
                
                .modal-content {
                    background: var(--bg-light-card);
                    border-radius: 20px;
                    max-width: 600px;
                    width: 100%;
                    max-height: 80vh;
                    overflow-y: auto;
                    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
                    border: 1px solid var(--border-light);
                    transform: scale(0.8);
                    transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
                }
                
                .modal-header {
                    padding: 2rem 2rem 1rem;
                    border-bottom: 1px solid var(--border-light);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }
                
                .modal-header h3 {
                    margin: 0;
                    color: var(--primary-color);
                    font-size: 1.5rem;
                }
                
                .modal-close {
                    background: none;
                    border: none;
                    font-size: 2rem;
                    color: var(--text-medium);
                    cursor: pointer;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                
                .modal-close:hover {
                    background: var(--hover-light);
                    color: var(--accent-color);
                }
                
                .modal-body {
                    padding: 2rem;
                }
                
                .portfolio-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                    gap: 1.5rem;
                    margin-bottom: 2rem;
                }
                
                .portfolio-item {
                    background: var(--bg-light-alt);
                    border-radius: 15px;
                    overflow: hidden;
                    transition: transform 0.3s ease;
                }
                
                .portfolio-item:hover {
                    transform: translateY(-5px);
                }
                
                .video-placeholder {
                    aspect-ratio: 16/9;
                    background: var(--gradient-primary);
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    color: white;
                    text-align: center;
                    padding: 1rem;
                    position: relative;
                }
                
                .play-button {
                    width: 60px;
                    height: 60px;
                    background: rgba(255, 255, 255, 0.2);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 1.5rem;
                    margin-bottom: 1rem;
                    cursor: pointer;
                    transition: transform 0.3s ease;
                }
                
                .play-button:hover {
                    transform: scale(1.1);
                }
                
                .portfolio-note {
                    background: var(--bg-light-alt);
                    padding: 1.5rem;
                    border-radius: 10px;
                    color: var(--text-medium);
                    font-style: italic;
                    text-align: center;
                }
                
                .inscription-form .form-group {
                    margin-bottom: 1.5rem;
                }
                
                .inscription-form label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 500;
                    color: var(--text-dark);
                }
                
                .inscription-form input,
                .inscription-form textarea {
                    width: 100%;
                    padding: 0.75rem;
                    border: 2px solid var(--border-light);
                    border-radius: 10px;
                    background: var(--bg-light);
                    color: var(--text-dark);
                    font-size: 1rem;
                    transition: border-color 0.3s ease;
                    box-sizing: border-box;
                }
                
                .inscription-form input:focus,
                .inscription-form textarea:focus {
                    outline: none;
                    border-color: var(--primary-color);
                }
                
                .inscription-form textarea {
                    min-height: 100px;
                    resize: vertical;
                }
                
                .inscription-form input[type="checkbox"] {
                    width: auto;
                    margin-right: 0.5rem;
                }
                
                .inscription-form .btn-primary {
                    width: 100%;
                    padding: 1rem;
                    font-size: 1.1rem;
                    margin-top: 1rem;
                    background: var(--gradient-primary);
                    color: white;
                    border: none;
                    border-radius: 50px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .inscription-form .btn-primary:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 10px 25px rgba(30, 107, 140, 0.3);
                }
                
                .info-section {
                    margin-bottom: 2rem;
                    padding: 1.5rem;
                    background: var(--bg-light-alt);
                    border-radius: 15px;
                    border-left: 4px solid var(--primary-color);
                }
                
                .info-section h4 {
                    margin-bottom: 0.75rem;
                    color: var(--primary-color);
                    font-size: 1.2rem;
                }
                
                .info-section p {
                    color: var(--text-medium);
                    line-height: 1.6;
                    margin: 0;
                }
                
                .portfolio-modal.show,
                .inscription-modal.show,
                .info-modal.show {
                    opacity: 1;
                }
                
                .portfolio-modal.show .modal-content,
                .inscription-modal.show .modal-content,
                .info-modal.show .modal-content {
                    transform: scale(1);
                }
                
                @media (max-width: 768px) {
                    .modal-overlay {
                        padding: 1rem;
                    }
                    
                    .modal-header {
                        padding: 1.5rem 1.5rem 1rem;
                    }
                    
                    .modal-body {
                        padding: 1.5rem;
                    }
                    
                    .portfolio-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `;
            document.head.appendChild(modalStyles);
        }
        
        // Aplicar estilos específicos según el tipo
        if (type === 'portfolio') {
            this.addPortfolioStyles(modal);
        } else if (type === 'inscription') {
            this.addInscriptionStyles(modal);
        } else if (type === 'info') {
            this.addInfoStyles(modal);
        }
        
        // Hacer que el modal sea visible cuando tenga la clase 'show'
        setTimeout(() => {
            modal.style.opacity = '1';
            modal.querySelector('.modal-content').style.transform = 'scale(1)';
        }, 100);
    }

    /**
     * Estilos específicos para modal de portfolio
     */
    addPortfolioStyles(modal) {
        // Los estilos ya están incluidos en el CSS principal del modal
        // Aquí se pueden añadir estilos adicionales específicos si es necesario
    }

    /**
     * Estilos específicos para modal de inscripción
     */
    addInscriptionStyles(modal) {
        // Los estilos ya están incluidos en el CSS principal del modal
        // Aquí se pueden añadir estilos adicionales específicos si es necesario
    }

    /**
     * Estilos específicos para modal de información
     */
    addInfoStyles(modal) {
        // Los estilos ya están incluidos en el CSS principal del modal
        // Aquí se pueden añadir estilos adicionales específicos si es necesario
    }

    /**
     * Configurar formulario de inscripción
     */
    setupInscriptionForm(modal) {
        const form = modal.querySelector('.inscription-form');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validar campos requeridos
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
                    isValid = false;
                    field.style.borderColor = 'var(--accent-color)';
                    
                    // Remover el estilo de error después de un tiempo
                    setTimeout(() => {
                        field.style.borderColor = '';
                    }, 3000);
                }
            });
            
            if (!isValid) {
                this.showErrorMessage('Por favor completa todos los campos requeridos');
                return;
            }
            
            // Simular envío del formulario
            const submitBtn = form.querySelector('.btn-primary');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = '✓ Enviado';
                submitBtn.style.background = 'var(--secondary-color)';
                
                // Mostrar mensaje de éxito
                setTimeout(() => {
                    this.showSuccessMessage();
                    modal.remove();
                }, 1000);
            }, 2000);
        });
    }

    /**
     * Mostrar mensaje de éxito
     */
    showSuccessMessage() {
        const message = document.createElement('div');
        message.className = 'success-message';
        message.innerHTML = `
            <div class="success-content">
                <div class="success-icon">🎉</div>
                <h3>¡Inscripción Enviada!</h3>
                <p>Te contactaremos pronto con más información.</p>
            </div>
        `;
        
        message.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: var(--secondary-color);
            color: white;
            padding: 1.5rem;
            border-radius: 15px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            max-width: 300px;
        `;
        
        const successStyles = `
            .success-content {
                text-align: center;
            }
            
            .success-icon {
                font-size: 2rem;
                margin-bottom: 0.5rem;
            }
            
            .success-content h3 {
                margin: 0 0 0.5rem 0;
                font-size: 1.2rem;
            }
            
            .success-content p {
                margin: 0;
                opacity: 0.9;
            }
        `;
        
        if (!document.getElementById('success-styles')) {
            const successStyleElement = document.createElement('style');
            successStyleElement.id = 'success-styles';
            successStyleElement.textContent = successStyles;
            document.head.appendChild(successStyleElement);
        }
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            message.style.transform = 'translateX(100%)';
            setTimeout(() => message.remove(), 300);
        }, 4000);
    }

    /**
     * Mostrar mensaje de error
     */
    showErrorMessage(text) {
        const message = document.createElement('div');
        message.className = 'error-message';
        message.innerHTML = `
            <div class="error-content">
                <div class="error-icon">⚠️</div>
                <p>${text}</p>
            </div>
        `;
        
        message.style.cssText = `
            position: fixed;
            top: 2rem;
            right: 2rem;
            background: var(--accent-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            z-index: 10001;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            message.style.transform = 'translateX(100%)';
            setTimeout(() => message.remove(), 300);
        }, 3000);
    }

    /**
     * Función de tracking de eventos
     */
    trackEvent(eventName, data = {}) {
        // Integración con Google Analytics o similar
        if (typeof gtag !== 'undefined') {
            gtag('event', eventName, {
                'custom_parameter': data,
                'page_title': document.title
            });
        }
        
        console.log(`Event tracked: ${eventName}`, data);
    }

    /**
     * Función debounce para optimización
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
     * Limpieza de recursos
     */
    destroy() {
        if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
        }
        
        if (this.resizeObserver) {
            this.resizeObserver.disconnect();
        }
        
        // Remover event listeners
        const buttons = document.querySelectorAll('.hero-btn, .cta-btn');
        buttons.forEach(btn => {
            const newBtn = btn.cloneNode(true);
            btn.parentNode.replaceChild(newBtn, btn);
        });
        
        // Limpiar elementos flotantes dinámicos
        document.querySelectorAll('.floating-element.dynamic').forEach(el => {
            el.remove();
        });
        
        // Limpiar modales abiertos
        document.querySelectorAll('.portfolio-modal, .inscription-modal, .info-modal').forEach(modal => {
            modal.remove();
        });
        
        // Limpiar mensajes
        document.querySelectorAll('.success-message, .error-message').forEach(msg => {
            msg.remove();
        });
        
        this.animatedElements.clear();
        this.isInitialized = false;
        console.log('AudiovisualPageController destroyed');
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.audiovisualController = new AudiovisualPageController();
});

// Limpieza al descargar la página
window.addEventListener('beforeunload', () => {
    if (window.audiovisualController) {
        window.audiovisualController.destroy();
    }
});

// Manejo de errores global para esta página
window.addEventListener('error', (e) => {
    console.error('AudiovisualPage Error:', e.error);
    
    // Intentar recuperación básica
    if (!window.audiovisualController || !window.audiovisualController.isInitialized) {
        setTimeout(() => {
            window.audiovisualController = new AudiovisualPageController();
        }, 1000);
    }
});

// Exportar para uso en otros scripts si es necesario
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudiovisualPageController;
}