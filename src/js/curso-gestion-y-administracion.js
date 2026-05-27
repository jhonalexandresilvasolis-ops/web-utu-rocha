/**
 * Gestión y Administración - Funcionalidades JavaScript
 * Manejo de animaciones, interacciones y efectos visuales
 */

class GestionAdministracionManager {
    constructor() {
        this.animationObserver = null;
        this.celebrationActive = false;
        this.floatingIcons = [];
        this.resizeTimeout = null;
        
        this.init();
    }

    /**
     * Inicialización principal
     */
    init() {
        this.setupIntersectionObserver();
        this.setupFloatingIcons();
        this.setupSkillCards();
        this.setupYearCards();
        this.setupScrollAnimations();
        this.setupEventListeners();
        this.setupBusinessParticles();
        
        console.log('✅ Gestión y Administración Manager iniciado');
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
            '.skill-card',
            '.year-card',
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
        if (element.classList.contains('skill-card')) {
            this.animateSkillCard(element, ratio);
        } else if (element.classList.contains('year-card')) {
            this.animateYearCard(element, ratio);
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
            
            // Agregar un brillo sutil cuando está completamente visible
            if (ratio > 0.7) {
                icon.style.boxShadow = '0 8px 32px rgba(37, 99, 235, 0.3)';
            }
        }
    }

    /**
     * Configurar iconos flotantes empresariales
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
                amplitude: 20 + (index * 5),
                frequency: 0.02 + (index * 0.01),
                phase: index * Math.PI / 3
            };

            // Obtener posición inicial
            const rect = icon.getBoundingClientRect();
            iconData.originalX = rect.left;
            iconData.originalY = rect.top;

            this.floatingIcons.push(iconData);

            // Agregar interacciones
            icon.addEventListener('mouseenter', () => this.onIconHover(icon));
            icon.addEventListener('mouseleave', () => this.onIconLeave(icon));
            icon.addEventListener('click', () => this.onIconClick(icon));
        });

        // Iniciar animación flotante
        this.startFloatingAnimation();
    }

    /**
     * Animar iconos flotantes
     */
    startFloatingAnimation() {
        let startTime = Date.now();

        const animate = () => {
            const currentTime = Date.now();
            const elapsed = currentTime - startTime;

            this.floatingIcons.forEach(iconData => {
                const { element, amplitude, frequency, phase } = iconData;
                
                const offsetY = Math.sin((elapsed * frequency) + phase) * amplitude;
                const offsetX = Math.cos((elapsed * frequency * 0.5) + phase) * (amplitude * 0.3);
                
                element.style.transform += ` translate(${offsetX}px, ${offsetY}px)`;
            });

            requestAnimationFrame(animate);
        };

        animate();
    }

    /**
     * Efecto hover en iconos
     */
    onIconHover(icon) {
        icon.style.transform += ' scale(1.15) rotate(10deg)';
        icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        // Crear partículas de energía
        this.createEnergyParticles(icon);
    }

    /**
     * Efecto al salir del hover
     */
    onIconLeave(icon) {
        icon.style.transition = 'transform 0.5s ease-out';
        // La animación flotante retomará el control
    }

    /**
     * Efecto al hacer click en icono
     */
    onIconClick(icon) {
        if (this.celebrationActive) return;
        
        this.celebrationActive = true;
        
        // Crear celebración empresarial
        this.createBusinessCelebration(icon);
        
        setTimeout(() => {
            this.celebrationActive = false;
        }, 2000);
    }

    /**
     * Crear partículas de energía empresarial
     */
    createEnergyParticles(sourceElement) {
        const rect = sourceElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.className = 'energy-particle';
            
            particle.style.cssText = `
                position: fixed;
                width: 6px;
                height: 6px;
                background: radial-gradient(circle, #f59e0b, #d97706);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                opacity: 1;
            `;

            document.body.appendChild(particle);

            // Animar partícula
            const angle = (i / 8) * Math.PI * 2;
            const distance = 80 + Math.random() * 40;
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
                duration: 1000 + Math.random() * 500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).addEventListener('finish', () => {
                particle.remove();
            });
        }
    }

    /**
     * Celebración empresarial
     */
    createBusinessCelebration(sourceElement) {
        const businessEmojis = ['💼', '📈', '💰', '🎯', '💡', '🤝', '📊', '🏆'];
        const rect = sourceElement.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 15; i++) {
            const celebration = document.createElement('div');
            celebration.textContent = businessEmojis[Math.floor(Math.random() * businessEmojis.length)];
            
            celebration.style.cssText = `
                position: fixed;
                font-size: ${20 + Math.random() * 15}px;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                opacity: 1;
                user-select: none;
            `;

            document.body.appendChild(celebration);

            // Animación de celebración
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 150;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance - 100;

            celebration.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                    opacity: 1
                },
                { 
                    transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(1.2) rotate(720deg)`,
                    opacity: 0
                }
            ], {
                duration: 1500 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).addEventListener('finish', () => {
                celebration.remove();
            });
        }
    }

    /**
     * Configurar tarjetas de habilidades
     */
    setupSkillCards() {
        document.querySelectorAll('.skill-card').forEach((card, index) => {
            // Animación de entrada escalonada
            card.style.animationDelay = `${index * 0.1}s`;
            
            // Interacciones
            card.addEventListener('mouseenter', () => this.onSkillCardHover(card));
            card.addEventListener('mouseleave', () => this.onSkillCardLeave(card));
            card.addEventListener('click', () => this.onSkillCardClick(card));
        });
    }

    /**
     * Animar tarjeta de habilidad
     */
    animateSkillCard(card, ratio) {
        if (ratio > 0.3) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            
            // Efecto de brillo
            if (ratio > 0.6) {
                card.style.boxShadow = '0 20px 40px rgba(37, 99, 235, 0.15)';
            }
        }
    }

    /**
     * Hover en tarjeta de habilidad
     */
    onSkillCardHover(card) {
        const icon = card.querySelector('.skill-icon');
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        }
        
        // Efecto de ondas - usa función global de visual-effects.js
        if (typeof createRippleEffect === 'function') {
            const fakeEvent = { clientX: card.offsetLeft + card.offsetWidth / 2, clientY: card.offsetTop + card.offsetHeight / 2 };
            createRippleEffect(fakeEvent, card);
        }
    }

    /**
     * Salir del hover en tarjeta
     */
    onSkillCardLeave(card) {
        const icon = card.querySelector('.skill-icon');
        if (icon) {
            icon.style.transform = 'scale(1) rotate(0deg)';
        }
    }

    /**
     * Click en tarjeta de habilidad
     */
    onSkillCardClick(card) {
        // Animación de pulso
        card.style.animation = 'skillPulse 0.6s ease-out';
        
        setTimeout(() => {
            card.style.animation = '';
        }, 600);
        
        // Crear efecto de expertise
        this.showExpertiseEffect(card);
    }

    /**
     * Mostrar efecto de expertise
     */
    showExpertiseEffect(card) {
        const skillName = card.querySelector('h3').textContent;
        const expertise = document.createElement('div');
        
        expertise.textContent = `+1 ${skillName}`;
        expertise.style.cssText = `
            position: absolute;
            top: -20px;
            left: 50%;
            transform: translateX(-50%);
            background: linear-gradient(135deg, #10b981, #059669);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: 600;
            font-size: 0.9rem;
            pointer-events: none;
            z-index: 100;
            opacity: 0;
            animation: expertiseFloat 1.5s ease-out forwards;
        `;

        card.style.position = 'relative';
        card.appendChild(expertise);

        setTimeout(() => {
            expertise.remove();
        }, 1500);
    }

    /**
     * Configurar tarjetas de años
     */
    setupYearCards() {
        document.querySelectorAll('.year-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            
            card.addEventListener('mouseenter', () => this.onYearCardHover(card));
            card.addEventListener('click', () => this.onYearCardClick(card));
        });
    }

    /**
     * Animar tarjeta de año
     */
    animateYearCard(card, ratio) {
        if (ratio > 0.2) {
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }
    }

    /**
     * Hover en tarjeta de año
     */
    onYearCardHover(card) {
        const badge = card.querySelector('.year-badge');
        if (badge) {
            badge.style.transform = 'scale(1.1)';
            badge.style.background = 'rgba(255, 255, 255, 0.3)';
        }
    }

    /**
     * Click en tarjeta de año
     */
    onYearCardClick(card) {
        const content = card.querySelector('.year-content');
        const isExpanded = card.dataset.expanded === 'true';
        
        if (!isExpanded) {
            content.style.maxHeight = content.scrollHeight + 'px';
            card.dataset.expanded = 'true';
            
            // Crear efecto de progreso académico
            this.showAcademicProgress(card);
        }
    }

    /**
     * Mostrar progreso académico
     */
    showAcademicProgress(card) {
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            width: 0%;
            height: 4px;
            background: linear-gradient(90deg, #f59e0b, #d97706);
            transition: width 2s ease-out;
            z-index: 10;
        `;

        card.style.position = 'relative';
        card.appendChild(progressBar);

        setTimeout(() => {
            progressBar.style.width = '100%';
        }, 100);

        setTimeout(() => {
            progressBar.remove();
        }, 2500);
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
                const speed = 0.1 + (index * 0.05);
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
     * Configurar partículas empresariales de fondo
     */
    setupBusinessParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'business-particles';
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

        // Crear partículas empresariales flotantes
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                this.createBusinessParticle(particleContainer);
            }, i * 200);
        }

        // Regenerar partículas periódicamente
        setInterval(() => {
            if (particleContainer.children.length < 15) {
                this.createBusinessParticle(particleContainer);
            }
        }, 3000);
    }

    /**
     * Crear partícula empresarial
     */
    createBusinessParticle(container) {
        const businessSymbols = ['💼', '📊', '📈', '💡', '🎯', '💰'];
        const particle = document.createElement('div');
        
        particle.textContent = businessSymbols[Math.floor(Math.random() * businessSymbols.length)];
        particle.style.cssText = `
            position: absolute;
            font-size: ${12 + Math.random() * 8}px;
            opacity: ${0.1 + Math.random() * 0.2};
            left: ${Math.random() * 100}%;
            top: 100%;
            pointer-events: none;
            user-select: none;
            animation: businessParticleFloat ${10 + Math.random() * 10}s linear infinite;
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
     * Animar sección CTA
     */
    animateCTASection(element) {
        const buttons = element.querySelectorAll('.btn-primary, .btn-outline');
        buttons.forEach((button, index) => {
            setTimeout(() => {
                button.style.opacity = '1';
                button.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Redimensionamiento de ventana con throttle de core-utils.js
        const handleResize = () => {
            this.handleWindowResize();
        };
        
        const throttledResize = typeof throttle === 'function' 
            ? throttle(handleResize, 250)
            : handleResize;
        
        window.addEventListener('resize', throttledResize);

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

        // Atajos de teclado
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e);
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

        console.log('🔄 Ventana redimensionada - elementos reajustados');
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
        
        // Ctrl + S: Ir a habilidades
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            window.scrollToSection('habilidades');
        }
        
        // Ctrl + P: Ir a planes de estudio
        if (e.ctrlKey && e.key === 'p') {
            e.preventDefault();
            window.scrollToSection('planes-estudio');
        }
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
        document.querySelectorAll('.business-particles').forEach(container => {
            container.remove();
        });
        
        console.log('🧹 Recursos de Gestión y Administración limpiados');
    }
}

// Agregar estilos CSS dinámicos para animaciones
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes skillPulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes expertiseFloat {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(0px);
        }
        50% {
            opacity: 1;
            transform: translateX(-50%) translateY(-30px);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-60px);
        }
    }
    
    @keyframes businessParticleFloat {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.1;
        }
        10% {
            opacity: 0.3;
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
document.head.appendChild(dynamicStyles);

// Inicialización cuando el DOM esté listo
let gestionManager = null;

document.addEventListener('DOMContentLoaded', () => {
    gestionManager = new GestionAdministracionManager();
});

// Limpieza al descargar la página
window.addEventListener('beforeunload', () => {
    if (gestionManager) {
        gestionManager.cleanup();
    }
});

// Exportar para uso externo si es necesario
window.GestionAdministracionManager = GestionAdministracionManager;