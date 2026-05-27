/**
 * Recursos Humanos - Funcionalidades JavaScript
 * Manejo de animaciones, interacciones y efectos visuales
 */

class RecursosHumanosManager {
    constructor() {
        this.animationObserver = null;
        this.celebrationActive = false;
        this.floatingIcons = [];
        this.resizeTimeout = null;
        this.hrParticles = [];
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        this.setupIntersectionObserver();
        this.setupFloatingIcons();
        this.setupCompetenciaCards();
        this.setupTramoCards();
        this.setupScrollAnimations();
        this.setupEventListeners();
        this.setupHRParticles();
        
        console.log('✅ Recursos Humanos Manager iniciado');
    }

    /**
     * Configurar observer para animaciones al hacer scroll
     */
    setupIntersectionObserver() {
        const options = {
            threshold: [0.1, 0.3, 0.6],
            rootMargin: '0px 0px -50px 0px'
        };

        this.animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.handleElementAnimation(entry.target, entry.intersectionRatio);
                }
            });
        }, options);

        // Observar elementos animables
        this.observeAnimatableElements();
    }

    /**
     * Observar elementos que necesitan animación
     */
    observeAnimatableElements() {
        const elementsToObserve = [
            '.competencia-card',
            '.tramo-card',
            '.floating-icon',
            '.cta-content',
            '.hero-text'
        ];

        elementsToObserve.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                this.animationObserver.observe(element);
            });
        });
    }

    /**
     * Manejar animaciones de elementos
     */
    handleElementAnimation(element, ratio) {
        if (element.classList.contains('competencia-card')) {
            this.animateCompetenciaCard(element, ratio);
        } else if (element.classList.contains('tramo-card')) {
            this.animateTramoCard(element, ratio);
        } else if (element.classList.contains('floating-icon')) {
            this.animateFloatingIcon(element, ratio);
        } else if (element.classList.contains('cta-content')) {
            this.animateCTASection(element);
        }
    }

    /**
     * Animar icono flotante cuando entra en viewport
     */
    animateFloatingIcon(icon, ratio) {
        if (ratio > 0.3) {
            icon.style.opacity = '1';
            icon.style.transform = 'scale(1)';
            
            // Agregar un brillo específico de RRHH cuando está completamente visible
            if (ratio > 0.7) {
                const iconType = icon.dataset.icon;
                let shadowColor = 'rgba(30, 58, 138, 0.3)';
                
                switch(iconType) {
                    case '👥': shadowColor = 'rgba(30, 58, 138, 0.3)'; break;
                    case '🎯': shadowColor = 'rgba(234, 88, 12, 0.3)'; break;
                    case '📋': shadowColor = 'rgba(5, 150, 105, 0.3)'; break;
                    case '🤝': shadowColor = 'rgba(139, 92, 246, 0.3)'; break;
                    case '📊': shadowColor = 'rgba(16, 185, 129, 0.3)'; break;
                    case '💼': shadowColor = 'rgba(30, 58, 138, 0.3)'; break;
                }
                
                icon.style.boxShadow = `0 8px 32px ${shadowColor}`;
            }
        }
    }

    /**
     * Configurar iconos flotantes de RRHH
     */
    setupFloatingIcons() {
        const icons = document.querySelectorAll('.floating-icon');
        
        icons.forEach((icon, index) => {
            // Configuración inicial del icono
            icon.style.opacity = '0';
            icon.style.transform = 'scale(0.8)';
            icon.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.3s ease';
            
            const iconData = {
                element: icon,
                originalX: 0,
                originalY: 0,
                amplitude: 25 + (index * 3),
                frequency: 0.015 + (index * 0.008),
                phase: index * Math.PI / 3,
                type: icon.dataset.icon
            };

            // Obtener posición inicial
            const rect = icon.getBoundingClientRect();
            iconData.originalX = rect.left;
            iconData.originalY = rect.top;

            this.floatingIcons.push(iconData);

            // Agregar interacciones específicas de RRHH
            icon.addEventListener('mouseenter', () => this.onIconHover(icon));
            icon.addEventListener('mouseleave', () => this.onIconLeave(icon));
            icon.addEventListener('click', () => this.onIconClick(icon));
        });

        // Iniciar animación flotante
        this.startFloatingAnimation();
    }

    /**
     * Animar iconos flotantes con patrón de RRHH
     */
    startFloatingAnimation() {
        let startTime = Date.now();

        const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;

            this.floatingIcons.forEach(iconData => {
                const { element, amplitude, frequency, phase } = iconData;
                
                const offsetY = Math.sin((elapsed * frequency) + phase) * amplitude;
                const offsetX = Math.cos((elapsed * frequency * 0.4) + phase) * (amplitude * 0.2);
                
                element.style.transform += ` translate(${offsetX}px, ${offsetY}px)`;
            });

            requestAnimationFrame(animate);
        };

        animate();
    }

    /**
     * Efecto hover en iconos - Temática RRHH
     */
    onIconHover(icon) {
        icon.style.transform += ' scale(1.2) rotate(8deg)';
        icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        // Crear partículas de talento humano
        this.createTalentParticles(icon);
    }

    /**
     * Efecto al salir del hover
     */
    onIconLeave(icon) {
        icon.style.transition = 'transform 0.5s ease-out';
        // La animación flotante retomará el control
    }

    /**
     * Efecto al hacer click en icono - Celebración de RRHH
     */
    onIconClick(icon) {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear celebración de recursos humanos
        this.createHRCelebration(icon);
        
        setTimeout(() => {
            this.celebrationActive = false;
        }, 2500);
    }

    /**
     * Crear partículas de talento humano
     */
    createTalentParticles(sourceElement) {
        const rect = sourceElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'talent-particle';
            
            // Colores específicos de RRHH
            const colors = ['#1e3a8a', '#8b5cf6', '#059669', '#ea580c'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            
            particle.style.cssText = `
                position: fixed;
                width: 8px;
                height: 8px;
                background: radial-gradient(circle, ${color}, ${color}dd);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                opacity: 1;
            `;

            document.body.appendChild(particle);

            // Animar partícula
            const angle = (i / 10) * Math.PI * 2;
            const distance = 90 + Math.random() * 50;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;

            particle.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                { 
                    transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`,
                    opacity: 0
                }
            ], {
                duration: 1200 + Math.random() * 800,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).addEventListener('finish', () => {
                particle.remove();
            });
        }
    }

    /**
     * Celebración de recursos humanos
     */
    createHRCelebration(sourceElement) {
        const hrEmojis = ['👥', '🎯', '📋', '🤝', '📊', '💼', '🌟', '💡', '🚀', '⭐'];
        const rect = sourceElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 20; i++) {
            const celebration = document.createElement('div');
            celebration.textContent = hrEmojis[Math.floor(Math.random() * hrEmojis.length)];
            
            celebration.style.cssText = `
                position: fixed;
                font-size: ${18 + Math.random() * 12}px;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                opacity: 1;
                user-select: none;
            `;

            document.body.appendChild(celebration);

            // Animación de celebración tipo "explosión de talento"
            const angle = Math.random() * Math.PI * 2;
            const distance = 120 + Math.random() * 180;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance - 120;

            celebration.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.3) rotate(540deg)`,
                    opacity: 0
                }
            ], {
                duration: 1800 + Math.random() * 1200,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).addEventListener('finish', () => {
                celebration.remove();
            });
        }
    }

    /**
     * Configurar tarjetas de competencias
     */
    setupCompetenciaCards() {
        document.querySelectorAll('.competencia-card').forEach((card, index) => {
            // Animación de entrada escalonada
            card.style.animationDelay = `${index * 0.15}s`;
            
            // Interacciones
            card.addEventListener('mouseenter', () => this.onCompetenciaCardHover(card));
            card.addEventListener('mouseleave', () => this.onCompetenciaCardLeave(card));
            card.addEventListener('click', () => this.onCompetenciaCardClick(card));
        });
    }

    /**
     * Animar tarjeta de competencia
     */
    animateCompetenciaCard(card, ratio) {
        if (ratio > 0.3) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            
            // Efecto de brillo progresivo
            if (ratio > 0.6) {
                card.style.boxShadow = '0 20px 40px rgba(30, 58, 138, 0.15)';
            }
        }
    }

    /**
     * Hover en tarjeta de competencia
     */
    onCompetenciaCardHover(card) {
        const icon = card.querySelector('.competencia-icon');
        if (icon) {
            icon.style.transform = 'scale(1.3) rotate(10deg)';
            icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }
        
        // Efecto de ondas profesionales
        this.createProfessionalRipple(card);
    }

    /**
     * Salir del hover en tarjeta
     */
    onCompetenciaCardLeave(card) {
        const icon = card.querySelector('.competencia-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    /**
     * Click en tarjeta de competencia
     */
    onCompetenciaCardClick(card) {
        // Animación de pulso profesional
        card.style.animation = 'hrCompetenciaPulse 0.8s ease-out';
        
        setTimeout(() => {
            card.style.animation = '';
        }, 800);
        
        // Crear efecto de desarrollo de competencia
        this.showCompetenceDevelopment(card);
    }

    /**
     * Efecto de ondas profesionales
     */
    createProfessionalRipple(element) {
        const ripple = document.createElement('div');
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(30, 58, 138, 0.08);
            transform: scale(0);
            animation: professionalRipple 0.8s linear;
            left: 50%;
            top: 50%;
            width: 30px;
            height: 30px;
            margin-left: -15px;
            margin-top: -15px;
            pointer-events: none;
        `;

        element.style.position = 'relative';
        element.style.overflow = 'hidden';
        element.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 800);
    }

    /**
     * Mostrar desarrollo de competencia
     */
    showCompetenceDevelopment(card) {
        const competenceName = card.querySelector('h3').textContent;
        const development = document.createElement('div');
        
        development.textContent = `+1 ${competenceName}`;
        development.style.cssText = `
            position: absolute;
            top: -25px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #8b5cf6, #7c3aed);
            color: white;
            padding: 0.6rem 1.2rem;
            border-radius: 25px;
            font-weight: 600;
            font-size: 0.9rem;
            pointer-events: none;
            z-index: 100;
            opacity: 0;
            animation: competenceFloat 2s ease-out forwards;
            box-shadow: 0 4px 20px rgba(139, 92, 246, 0.4);
        `;

        card.style.position = 'relative';
        card.appendChild(development);

        setTimeout(() => {
            development.remove();
        }, 2000);
    }

    /**
     * Configurar tarjetas de tramos
     */
    setupTramoCards() {
        document.querySelectorAll('.tramo-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.25}s`;
            
            card.addEventListener('mouseenter', () => this.onTramoCardHover(card));
            card.addEventListener('click', () => this.onTramoCardClick(card));
        });
    }

    /**
     * Animar tarjeta de tramo
     */
    animateTramoCard(card, ratio) {
        if (ratio > 0.2) {
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }
    }

    /**
     * Hover en tarjeta de tramo
     */
    onTramoCardHover(card) {
        const badge = card.querySelector('.tramo-badge');
        if (badge) {
            badge.style.transform = 'scale(1.1) rotate(2deg)';
            badge.style.background = 'rgba(255, 255, 255, 0.3)';
        }
        
        // Crear efecto de progreso curricular
        this.showCurricularProgress(card);
    }

    /**
     * Click en tarjeta de tramo
     */
    onTramoCardClick(card) {
        const content = card.querySelector('.tramo-content');
        const isExpanded = card.dataset.expanded === 'true';
        
        if (!isExpanded) {
            content.style.maxHeight = content.scrollHeight + 'px';
            card.dataset.expanded = 'true';
            
            // Crear efecto de logro académico
            this.showAcademicAchievement(card);
        }
    }

    /**
     * Mostrar progreso curricular
     */
    showCurricularProgress(card) {
        const existing = card.querySelector('.progress-indicator');
        if (existing) return;
        
        const progressIndicator = document.createElement('div');
        progressIndicator.className = 'progress-indicator';
        progressIndicator.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: linear-gradient(135deg, #10b981, #059669);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 12px;
            font-weight: bold;
            opacity: 0;
            animation: progressAppear 0.5s ease forwards;
            z-index: 10;
        `;
        progressIndicator.textContent = '✓';

        card.style.position = 'relative';
        card.appendChild(progressIndicator);

        setTimeout(() => {
            if (progressIndicator.parentNode) {
                progressIndicator.remove();
            }
        }, 3000);
    }

    /**
     * Mostrar logro académico
     */
    showAcademicAchievement(card) {
        const achievementBar = document.createElement('div');
        achievementBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, #8b5cf6, #7c3aed);
            transition: width 2.5s ease-out;
            z-index: 10;
        `;

        card.style.position = 'relative';
        card.appendChild(achievementBar);

        setTimeout(() => {
            achievementBar.style.width = '100%';
        }, 100);

        setTimeout(() => {
            achievementBar.remove();
        }, 3000);
    }

    /**
     * Configurar partículas de RRHH de fondo
     */
    setupHRParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'hr-particles';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;

        document.body.appendChild(particleContainer);

        // Crear partículas de RRHH flotantes
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createHRParticle(particleContainer);
            }, i * 300);
        }

        // Regenerar partículas periódicamente
        setInterval(() => {
            if (particleContainer.children.length < 12) {
                this.createHRParticle(particleContainer);
            }
        }, 4000);
    }

    /**
     * Crear partícula de RRHH
     */
    createHRParticle(container) {
        const hrSymbols = ['👥', '📋', '🎯', '🤝', '💼', '📊', '🌟'];
        const particle = document.createElement('div');
        
        particle.textContent = hrSymbols[Math.floor(Math.random() * hrSymbols.length)];
        particle.style.cssText = `
            position: absolute;
            font-size: ${10 + Math.random() * 6}px;
            opacity: ${0.08 + Math.random() * 0.15};
            left: ${Math.random() * 100}%;
            top: 100%;
            pointer-events: none;
            user-select: none;
            animation: hrParticleFloat ${12 + Math.random() * 8}s linear infinite;
        `;

        container.appendChild(particle);

        // Remover después de la animación
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 20000);
    }

    /**
     * Configurar animaciones de scroll
     */
    setupScrollAnimations() {
        let ticking = false;

        const updateScrollAnimations = () => {
            const scrollY = window.scrollY;
            
            // Paralax para iconos flotantes
            this.floatingIcons.forEach((iconData, index) => {
                const { element } = iconData;
                const speed = 0.08 + (index * 0.04);
                const yPos = -(scrollY * speed);
                element.style.transform += ` translateY(${yPos}px)`;
            });

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateScrollAnimations);
                ticking = true;
            }
        });
    }

    /**
     * Animar sección CTA
     */
    animateCTASection(element) {
        const buttons = element.querySelectorAll('.btn-primary, .btn-outline');
        buttons.forEach((button, index) => {
            setTimeout(() => {
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Redimensionamiento de ventana
        window.addEventListener('resize', () => {
            if (this.resizeTimeout) {
                clearTimeout(this.resizeTimeout);
            }
            
            this.resizeTimeout = setTimeout(() => {
                this.handleWindowResize();
            }, 250);
        });

        // Navegación suave
        window.scrollToSection = (sectionId) => {
            const section = document.getElementById(sectionId);
            if (section) {
                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        };

        // Atajos de teclado para RRHH
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
        });

        // Detectar cambios de tema
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                    this.handleThemeChange();
                }
            });
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-bs-theme']
        });
    }

    /**
     * Manejar cambio de tema
     */
    handleThemeChange() {
        const isDark = document.documentElement.getAttribute('data-bs-theme') === 'oscuro';
        
        // Ajustar partículas según el tema
        this.adjustParticlesForTheme(isDark);
        
        console.log(`🎨 Tema cambiado a: ${isDark ? 'oscuro' : 'claro'}`);
    }

    /**
     * Ajustar partículas según el tema
     */
    adjustParticlesForTheme(isDark) {
        const particles = document.querySelectorAll('.hr-particles div');
        particles.forEach(particle => {
            particle.style.opacity = isDark ? '0.12' : '0.08';
        });
    }

    /**
     * Manejar redimensionamiento de ventana
     */
    handleWindowResize() {
        // Reajustar posiciones de iconos flotantes
        this.floatingIcons.forEach(iconData => {
            const rect = iconData.element.getBoundingClientRect();
            iconData.originalX = rect.left;
            iconData.originalY = rect.top;
        });

        // Reajustar partículas si es necesario
        const isMobile = window.innerWidth < 768;
        const particleContainer = document.querySelector('.hr-particles');
        
        if (particleContainer) {
            const particles = particleContainer.children;
            Array.from(particles).forEach((particle, index) => {
                if (isMobile && index > 8) {
                    particle.style.display = 'none';
                } else {
                    particle.style.display = 'block';
                }
            });
        }

        console.log('📱 Ventana redimensionada - elementos reajustados');
    }

    /**
     * Manejar atajos de teclado
     */
    handleKeyboardShortcuts(e) {
        // Ctrl + H: Ir al inicio
        if (e.ctrlKey && e.key === 'h') {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        
        // Ctrl + C: Ir a competencias
        if (e.ctrlKey && e.key === 'c') {
            e.preventDefault();
            window.scrollToSection('competencias');
        }
        
        // Ctrl + P: Ir a planes de estudio
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            window.scrollToSection('planes-estudio');
        }
        
        // Ctrl + T: Activar modo talento (Easter egg)
        if (e.ctrlKey && e.key === 't') {
            e.preventDefault();
            this.activateTalentMode();
        }
    }

    /**
     * Modo talento (Easter egg)
     */
    activateTalentMode() {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear explosión de talento en toda la pantalla
        const talentExplosion = document.createElement('div');
        talentExplosion.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(talentExplosion);
        
        // Crear múltiples celebraciones
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                
                const fakeIcon = {
                    getBoundingClientRect: () => ({
                        left: x,
                        top: y,
                        width: 0,
                        height: 0
                    })
                };
                
                this.createHRCelebration(fakeIcon);
            }, i * 100);
        }
        
        setTimeout(() => {
            talentExplosion.remove();
            this.celebrationActive = false;
        }, 8000);
        
        console.log('🌟 ¡Modo Talento Activado!');
    }

    /**
     * Crear efecto de conexión entre elementos
     */
    createConnectionEffect() {
        const cards = document.querySelectorAll('.competencia-card, .tramo-card');
        const connections = document.createElement('div');
        connections.className = 'hr-connections';
        connections.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
        `;
        
        document.body.appendChild(connections);
        
        // Crear líneas de conexión entre elementos
        for (let i = 0; i < cards.length - 1; i++) {
            const card1 = cards[i];
            const card2 = cards[i + 1];
            
            const rect1 = card1.getBoundingClientRect();
            const rect2 = card2.getBoundingClientRect();
            
            const line = document.createElement('div');
            line.style.cssText = `
                position: absolute;
                width: 2px;
                background: linear-gradient(to bottom, rgba(139, 92, 246, 0.3), rgba(30, 58, 138, 0.3));
                opacity: 0;
                transition: opacity 1s ease;
            `;
            
            const x1 = rect1.left + rect1.width / 2;
            const y1 = rect1.bottom;
            const x2 = rect2.left + rect2.width / 2;
            const y2 = rect2.top;
            
            const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
            const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI + 90;
            
            line.style.height = `${length}px`;
            line.style.left = `${x1}px`;
            line.style.top = `${y1}px`;
            line.style.transformOrigin = 'top center';
            line.style.transform = `rotate(${angle}deg)`;
            
            connections.appendChild(line);
            
            setTimeout(() => {
                line.style.opacity = '1';
            }, i * 200);
        }
        
        // Remover conexiones después de un tiempo
        setTimeout(() => {
            connections.remove();
        }, 5000);
    }

    /**
     * Monitorear rendimiento de animaciones
     */
    monitorPerformance() {
        let frameCount = 0;
        let lastTime = performance.now();
        
        const checkFPS = () => {
            frameCount++;
            const currentTime = performance.now();
            
            if (currentTime >= lastTime + 1000) {
                const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                
                // Si el FPS es muy bajo, reducir animaciones
                if (fps < 30) {
                    this.optimizeAnimations();
                }
                
                frameCount = 0;
                lastTime = currentTime;
            }
            
            requestAnimationFrame(checkFPS);
        };
        
        requestAnimationFrame(checkFPS);
    }

    /**
     * Optimizar animaciones para mejor rendimiento
     */
    optimizeAnimations() {
        // Reducir partículas
        const particleContainer = document.querySelector('.hr-particles');
        if (particleContainer) {
            const particles = Array.from(particleContainer.children);
            particles.slice(8).forEach(particle => particle.remove());
        }
        
        // Simplificar animaciones de iconos flotantes
        this.floatingIcons.forEach(iconData => {
            iconData.frequency *= 0.5;
            iconData.amplitude *= 0.7;
        });
        
        console.log('⚡ Animaciones optimizadas para mejor rendimiento');
    }

    /**
     * Limpieza de recursos
     */
    cleanup() {
        if (this.animationObserver) {
            this.animationObserver.disconnect();
        }
        
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        // Limpiar partículas
        document.querySelectorAll('.hr-particles').forEach(container => {
            container.remove();
        });
        
        // Limpiar conexiones
        document.querySelectorAll('.hr-connections').forEach(connections => {
            connections.remove();
        });
        
        // Limpiar eventos
        window.removeEventListener('scroll', this.updateScrollAnimations);
        window.removeEventListener('resize', this.handleWindowResize);
        
        console.log('🧹 Recursos de Recursos Humanos limpiados');
    }

    /**
     * Estado de debug para desarrollo
     */
    debug() {
        return {
            floatingIcons: this.floatingIcons.length,
            observedElements: document.querySelectorAll('[data-observed]').length,
            activeParticles: document.querySelectorAll('.hr-particles div').length,
            celebrationActive: this.celebrationActive,
            theme: document.documentElement.getAttribute('data-bs-theme') || 'claro'
        };
    }
}

// Agregar estilos CSS dinámicos para animaciones específicas
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes professionalRipple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes hrCompetenciaPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.06); }
        100% { transform: scale(1); }
    }
    
    @keyframes competenceFloat {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(0px) scale(0.8);
        }
        30% {
            opacity: 1;
            transform: translateX(-50%) translateY(-25px) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-50px) scale(0.9);
        }
    }
    
    @keyframes progressAppear {
        0% {
            opacity: 0;
            transform: scale(0) rotate(-180deg);
        }
        50% {
            transform: scale(1.2) rotate(0deg);
        }
        100% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }
    }
    
    @keyframes hrParticleFloat {
        0% {
            transform: translateY(0) rotate(0deg) scale(0.8);
            opacity: 0.05;
        }
        10% {
            opacity: 0.15;
            transform: scale(1);
        }
        90% {
            opacity: 0.08;
            transform: scale(0.9);
        }
        100% {
            transform: translateY(-100vh) rotate(360deg) scale(0.6);
            opacity: 0;
        }
    }
    
    /* Animaciones específicas para modo talento */
    .talent-mode-active .floating-icon {
        animation-duration: 4s !important;
        filter: hue-rotate(180deg) saturate(1.5);
    }
    
    .talent-mode-active .competencia-card {
        animation: talentGlow 2s ease-in-out infinite alternate;
    }
    
    @keyframes talentGlow {
        0% {
            box-shadow: 0 4px 20px rgba(139, 92, 246, 0.2);
        }
        100% {
            box-shadow: 0 8px 40px rgba(139, 92, 246, 0.4);
        }
    }
`;
document.head.appendChild(dynamicStyles);

// Inicialización cuando el DOM esté listo
let recursosHumanosManager = null;

document.addEventListener('DOMContentLoaded', () => {
    recursosHumanosManager = new RecursosHumanosManager();
    
    // Iniciar monitoreo de rendimiento en entorno de desarrollo
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        recursosHumanosManager.monitorPerformance();
    }
});

// Limpieza al descargar la página
window.addEventListener('beforeunload', () => {
    if (recursosHumanosManager) {
        recursosHumanosManager.cleanup();
    }
});

// Funciones globales para depuración
window.debugRRHH = () => {
    if (recursosHumanosManager) {
        console.log('🔍 Estado de RRHH Manager:', recursosHumanosManager.debug());
    }
};

window.activateTalentMode = () => {
    if (recursosHumanosManager) {
        recursosHumanosManager.activateTalentMode();
    }
};

window.createConnections = () => {
    if (recursosHumanosManager) {
        recursosHumanosManager.createConnectionEffect();
    }
};

// Exportar para uso externo si es necesario
window.RecursosHumanosManager = RecursosHumanosManager;