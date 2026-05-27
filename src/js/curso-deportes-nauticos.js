/**
 * DEPORTES NÁUTICOS - CONTROLADOR PRINCIPAL
 * Maneja las animaciones y interacciones de la página
 * Temática: Deportes Náuticos UTU
 */

class DeportesNauticosController {
    constructor() {
        this.isInitialized = false;
        this.animationObserver = null;
        this.celebrationActive = false;
        this.resizeTimeout = null;
        
        // Elementos náuticos para animaciones
        this.nauticElements = ['⛵', '🛶', '🌊', '🧭', '⚓', '🏄‍♂️', '🚤', '🏊‍♀️'];
        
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
            this.setupCardAnimations();
            this.setupSpecialtyInteractions();
            this.setupHeroAnimations();
            this.optimizeAnimations();
            
            this.isInitialized = true;
            console.log('🌊 Deportes Náuticos Controller inicializado correctamente');
        } catch (error) {
            console.error('❌ Error inicializando Deportes Náuticos:', error);
        }
    }

    /**
     * Configura el observador de intersección para animaciones
     */
    setupIntersectionObserver() {
        const options = {
            threshold: [0.1, 0.3, 0.5],
            rootMargin: '50px 0px -50px 0px'
        };

        this.animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.handleElementInView(entry.target, entry.intersectionRatio);
                }
            });
        }, options);

        // Observar elementos animables
        this.observeAnimatableElements();
    }

    /**
     * Observa elementos que deben animarse
     */
    observeAnimatableElements() {
        // Tarjetas de semestre
        const semesterCards = document.querySelectorAll('.semester-card');
        semesterCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.2}s`;
            this.animationObserver.observe(card);
        });

        // Tarjetas de especialidades
        const specialtyCards = document.querySelectorAll('.specialty-card');
        specialtyCards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            this.animationObserver.observe(card);
        });

        // Sección CTA
        const ctaSection = document.querySelector('.cta-content');
        if (ctaSection) {
            this.animationObserver.observe(ctaSection);
        }
    }

    /**
     * Maneja elementos que entran en vista
     */
    handleElementInView(element, ratio) {
        if (ratio > 0.3) {
            if (element.classList.contains('semester-card')) {
                this.animateSemesterCard(element);
            } else if (element.classList.contains('specialty-card')) {
                this.animateSpecialtyCard(element);
            } else if (element.classList.contains('cta-content')) {
                this.animateCTAContent(element);
            }
        }
    }

    /**
     * Anima tarjeta de semestre
     */
    animateSemesterCard(card) {
        if (card.classList.contains('animate-in')) return;
        
        card.classList.add('animate-in');
        
        // Efecto de ondas en el ícono
        const icon = card.querySelector('.semester-icon');
        if (icon) {
            setTimeout(() => {
                this.addWaveEffect(icon);
            }, 300);
        }
    }

    /**
     * Anima tarjeta de especialidad
     */
    animateSpecialtyCard(card) {
        if (card.classList.contains('animate-in')) return;
        
        card.classList.add('animate-in');
        
        // Efecto flotante en el ícono
        const icon = card.querySelector('.specialty-icon');
        if (icon) {
            setTimeout(() => {
                this.addFloatEffect(icon);
            }, 200);
        }
    }

    /**
     * Anima contenido CTA
     */
    animateCTAContent(content) {
        if (content.classList.contains('animate-in')) return;
        
        content.style.animation = 'fadeInUp 0.8s ease forwards';
        content.classList.add('animate-in');
    }

    /**
     * Configura event listeners
     */
    setupEventListeners() {
        // Botones de detalles
        const detailButtons = document.querySelectorAll('.btn-details');
        detailButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleDetailsClick(e));
        });

        // Botones principales del hero
        const heroButtons = document.querySelectorAll('.hero-actions .btn-nautico');
        heroButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleHeroButtonClick(e));
        });

        // Botones CTA
        const ctaButtons = document.querySelectorAll('.cta-actions .btn-nautico');
        ctaButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCTAButtonClick(e));
        });

        // Tarjetas de semestre - hover effects
        const semesterCards = document.querySelectorAll('.semester-card');
        semesterCards.forEach(card => {
            card.addEventListener('mouseenter', () => this.enhanceCardHover(card));
            card.addEventListener('mouseleave', () => this.resetCardHover(card));
        });

        // Redimensionamiento de ventana usando debounce global
        window.addEventListener('resize', debounce(() => {
            this.handleResize();
        }, 250));
        
        // Eventos de teclado para accesibilidad
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
    }

    /**
     * Maneja clicks en botones de detalles
     */
    handleDetailsClick(event) {
        event.preventDefault();
        const button = event.currentTarget;
        const card = button.closest('.semester-card');
        const semester = card?.dataset.semester;

        // Animación del botón
        this.animateButtonClick(button);

        // Crear celebración náutica
        this.createNauticCelebration(button);

        // Simular navegación (aquí iría la lógica real)
        setTimeout(() => {
            console.log(`🧭 Navegando a detalles del semestre ${semester}`);
            // window.location.href = `semestre-${semester}.html`;
        }, 300);
    }

    /**
     * Maneja clicks en botones del hero
     */
    handleHeroButtonClick(event) {
        const button = event.currentTarget;
        this.animateButtonClick(button);
        
        if (button.textContent.includes('Navegar')) {
            this.createWaveRipple(button);
            this.scrollToSection('.plan-estudios');
        } else if (button.textContent.includes('Plan')) {
            this.createCompassSpin(button);
            this.scrollToSection('.plan-estudios');
        }
    }

    /**
     * Maneja clicks en botones CTA
     */
    handleCTAButtonClick(event) {
        const button = event.currentTarget;
        this.animateButtonClick(button);
        
        if (button.textContent.includes('Inscribirse')) {
            this.createMegaCelebration(button);
            console.log('🎯 Iniciando proceso de inscripción...');
        } else if (button.textContent.includes('Contactar')) {
            this.createContactAnimation(button);
            console.log('📞 Abriendo formulario de contacto...');
        }
    }

    /**
     * Configura animaciones de tarjetas
     */
    setupCardAnimations() {
        const cards = document.querySelectorAll('.semester-card, .specialty-card');
        
        cards.forEach(card => {
            // Efecto parallax suave
            card.addEventListener('mousemove', (e) => {
                if (!prefersReducedMotion()) {
                    this.addParallaxEffect(card, e);
                }
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /**
     * Configura interacciones de especialidades
     */
    setupSpecialtyInteractions() {
        const specialtyCards = document.querySelectorAll('.specialty-card');
        
        specialtyCards.forEach(card => {
            card.addEventListener('click', () => {
                if (!card.classList.contains('selected')) {
                    // Remover selección anterior
                    specialtyCards.forEach(c => c.classList.remove('selected'));
                    
                    // Agregar selección actual
                    card.classList.add('selected');
                    this.highlightSpecialty(card);
                }
            });
        });
    }

    /**
     * Configura animaciones del hero
     */
    setupHeroAnimations() {
        const floatingElements = document.querySelectorAll('.floating-elements > div');
        
        floatingElements.forEach((element, index) => {
            if (!prefersReducedMotion()) {
                // Animación continua personalizada
                element.style.animationDelay = `${index * -1}s`;
                element.style.animationDuration = `${6 + index}s`;
            }
        });

        // Efecto de escritura en el título
        this.typeWriterEffect();
    }

    /**
     * Optimiza animaciones según el rendimiento
     */
    optimizeAnimations() {
        // Pausar animaciones cuando no son visibles
        document.addEventListener('visibilitychange', () => {
            const animations = document.querySelectorAll('[style*="animation"]');
            
            if (document.hidden) {
                animations.forEach(el => el.style.animationPlayState = 'paused');
            } else {
                animations.forEach(el => el.style.animationPlayState = 'running');
            }
        });

        // Reducir animaciones en dispositivos de bajo rendimiento
        if (navigator.hardwareConcurrency <= 2) {
            this.reduceAnimations();
        }
    }

    /**
     * Crea efecto de ondas
     */
    addWaveEffect(element) {
        const wave = document.createElement('div');
        wave.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, rgba(0,119,190,0.3) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: waveExpand 0.8s ease-out;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(wave);
        
        setTimeout(() => wave.remove(), 800);
    }

    /**
     * Crea efecto flotante
     */
    addFloatEffect(element) {
        if (prefersReducedMotion()) return;
        
        element.style.animation = 'float 3s ease-in-out infinite';
    }

    /**
     * Mejora el efecto hover de tarjetas
     */
    enhanceCardHover(card) {
        const icon = card.querySelector('.semester-icon, .specialty-icon');
        if (icon && !prefersReducedMotion()) {
            icon.style.transform = 'scale(1.1) rotate(5deg)';
            icon.style.transition = 'transform 0.3s ease';
        }
    }

    /**
     * Resetea el efecto hover
     */
    resetCardHover(card) {
        const icon = card.querySelector('.semester-icon, .specialty-icon');
        if (icon) {
            icon.style.transform = '';
        }
    }

    /**
     * Crea celebración náutica
     */
    createNauticCelebration(element) {
        if (this.celebrationActive) return;
        this.celebrationActive = true;

        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                this.createParticle(
                    centerX,
                    centerY,
                    this.nauticElements[Math.floor(Math.random() * this.nauticElements.length)]
                );
            }, i * 50);
        }

        setTimeout(() => {
            this.celebrationActive = false;
        }, 2000);
    }

    /**
     * Crea partícula de celebración
     */
    create/**
     * Crea partícula de celebración
     */
    createParticle(x, y, emoji) {
        const particle = document.createElement('div');
        particle.className = 'celebration-particle';
        particle.textContent = emoji;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            z-index: 9999;
            font-size: 1.5rem;
        `;

        document.body.appendChild(particle);

        // Animación personalizada
        const angle = Math.random() * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const duration = 1500 + Math.random() * 500;

        particle.animate([
            {
                transform: 'translate(0, 0) scale(0) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity - 100}px) scale(1.2) rotate(180deg)`,
                opacity: 1,
                offset: 0.5
            },
            {
                transform: `translate(${Math.cos(angle) * velocity * 1.5}px, ${Math.sin(angle) * velocity * 1.5 - 200}px) scale(0.8) rotate(360deg)`,
                opacity: 0
            }
        ], {
            duration: duration,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => particle.remove();
    }

    /**
     * Crea efecto de ondas expansivas
     */
    createWaveRipple(element) {
        const ripple = document.createElement('div');
        const rect = element.getBoundingClientRect();
        
        ripple.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            width: 10px;
            height: 10px;
            background: radial-gradient(circle, rgba(255,255,255,0.5) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: rippleWave 0.6s ease-out;
            pointer-events: none;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    }

    /**
     * Crea animación de brújula girando
     */
    createCompassSpin(element) {
        const compass = element.querySelector('span');
        if (compass && !prefersReducedMotion()) {
            compass.style.animation = 'spin 0.8s ease-in-out';
            setTimeout(() => {
                compass.style.animation = '';
            }, 800);
        }
    }

    /**
     * Crea mega celebración
     */
    createMegaCelebration(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Explosión de elementos náuticos
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createParticle(
                    centerX + (Math.random() - 0.5) * 100,
                    centerY + (Math.random() - 0.5) * 100,
                    this.nauticElements[Math.floor(Math.random() * this.nauticElements.length)]
                );
            }, i * 30);
        }

        // Efecto de ondas concéntricas
        this.createConcentricWaves(centerX, centerY);
    }

    /**
     * Crea ondas concéntricas
     */
    createConcentricWaves(x, y) {
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const wave = document.createElement('div');
                wave.style.cssText = `
                    position: fixed;
                    left: ${x}px;
                    top: ${y}px;
                    width: 20px;
                    height: 20px;
                    border: 2px solid rgba(0,119,190,0.6);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    animation: expandFade 1.5s ease-out;
                    pointer-events: none;
                    z-index: 9998;
                `;
                document.body.appendChild(wave);
                setTimeout(() => wave.remove(), 1500);
            }, i * 200);
        }
    }

    /**
     * Scroll suave a sección
     */
    scrollToSection(selector) {
        const section = document.querySelector(selector);
        if (section) {
            section.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    /**
     * Efecto parallax en tarjetas
     */
    addParallaxEffect(card, event) {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    }

    /**
     * Destaca especialidad seleccionada
     */
    highlightSpecialty(card) {
        const specialty = card.dataset.specialty;
        console.log(`🎯 Especialidad seleccionada: ${specialty}`);
        
        // Efecto visual
        card.style.background = 'var(--gradient-ocean)';
        card.style.color = 'var(--text-light)';
        
        // Crear indicador visual
        this.createSpecialtyIndicator(card);
        
        // Resetear después de un tiempo
        setTimeout(() => {
            card.style.background = '';
            card.style.color = '';
            card.classList.remove('selected');
        }, 3000);
    }

    /**
     * Crea indicador de especialidad
     */
    createSpecialtyIndicator(card) {
        const indicator = document.createElement('div');
        indicator.textContent = '✓ Seleccionada';
        indicator.style.cssText = `
            position: absolute;
            top: -10px;
            right: -10px;
            background: var(--success-color);
            color: white;
            padding: 0.3rem 0.8rem;
            border-radius: 15px;
            font-size: 0.8rem;
            font-weight: 600;
            animation: bounceIn 0.5s ease;
        `;
        
        card.style.position = 'relative';
        card.appendChild(indicator);
        
        setTimeout(() => indicator.remove(), 2500);
    }

    /**
     * Efecto de máquina de escribir en el título
     */
    typeWriterEffect() {
        const titleMain = document.querySelector('.title-main');
        if (!titleMain || prefersReducedMotion()) return;

        const originalText = titleMain.textContent;
        titleMain.textContent = '';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            if (index < originalText.length) {
                titleMain.textContent += originalText.charAt(index);
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 100);
    }

    /**
     * Animación de click en botón
     */
    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        button.style.transition = 'transform 0.1s ease';
        
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }

    /**
     * Crea animación de contacto
     */
    createContactAnimation(button) {
        const phone = button.querySelector('span');
        if (phone && !prefersReducedMotion()) {
            phone.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                phone.style.animation = '';
            }, 500);
        }
    }

    /**
     * Maneja la navegación por teclado
     */
    handleKeyboardNavigation(event) {
        // Navegación con flechas entre tarjetas
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('semester-card') || 
                focusedElement.classList.contains('specialty-card')) {
                
                const cards = Array.from(document.querySelectorAll('.semester-card, .specialty-card'));
                const currentIndex = cards.indexOf(focusedElement);
                
                let nextIndex;
                if (event.key === 'ArrowRight') {
                    nextIndex = (currentIndex + 1) % cards.length;
                } else {
                    nextIndex = (currentIndex - 1 + cards.length) % cards.length;
                }
                
                cards[nextIndex].focus();
                event.preventDefault();
            }
        }
        
        // Enter para activar elementos
        if (event.key === 'Enter') {
            const focusedElement = document.activeElement;
            if (focusedElement.classList.contains('specialty-card')) {
                focusedElement.click();
            }
        }
    }

    /**
     * Maneja redimensionamiento de ventana
     */
    handleResize() {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            // Recalcular posiciones de elementos flotantes
            this.repositionFloatingElements();
            
            // Ajustar animaciones según el nuevo tamaño
            this.adjustAnimationsForViewport();
        }, 250);
    }

    /**
     * Reposiciona elementos flotantes
     */
    repositionFloatingElements() {
        const floatingElements = document.querySelectorAll('.floating-elements > div');
        const viewportWidth = window.innerWidth;
        
        floatingElements.forEach((element, index) => {
            if (viewportWidth < 768) {
                // En móvil, menos elementos y más pequeños
                if (index > 3) {
                    element.style.display = 'none';
                } else {
                    element.style.display = 'block';
                    element.style.fontSize = '1.5rem';
                }
            } else {
                element.style.display = 'block';
                element.style.fontSize = '2rem';
            }
        });
    }

    /**
     * Ajusta animaciones según el viewport
     */
    adjustAnimationsForViewport() {
        const viewportWidth = window.innerWidth;
        const cards = document.querySelectorAll('.semester-card, .specialty-card');
        
        cards.forEach((card, index) => {
            if (viewportWidth < 768) {
                // En móvil, delays más cortos
                card.style.animationDelay = `${index * 0.1}s`;
            } else {
                // En escritorio, delays normales
                card.style.animationDelay = `${index * 0.2}s`;
            }
        });
    }

    /**
     * Reduce animaciones para bajo rendimiento
     */
    reduceAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            .floating-elements > div {
                animation-duration: 10s !important;
            }
            
            .wave {
                animation-duration: 8s !important;
            }
            
            .cta-wave {
                animation-duration: 10s !important;
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Limpia recursos y event listeners
     */
    cleanup() {
        if (this.animationObserver) {
            this.animationObserver.disconnect();
        }
        
        clearTimeout(this.resizeTimeout);
        
        // Remover event listeners personalizados
        document.removeEventListener('keydown', this.handleKeyboardNavigation);
        window.removeEventListener('resize', this.handleResize);
        
        console.log('🧹 Recursos de Deportes Náuticos limpiados');
    }

    /**
     * Método público para reiniciar animaciones
     */
    restartAnimations() {
        const cards = document.querySelectorAll('.semester-card, .specialty-card');
        cards.forEach(card => {
            card.classList.remove('animate-in');
        });
        
        setTimeout(() => {
            this.observeAnimatableElements();
        }, 100);
    }

    /**
     * Método público para pausar/reanudar animaciones
     */
    toggleAnimations(pause = null) {
        const animations = document.querySelectorAll('[style*="animation"]');
        const state = pause !== null ? (pause ? 'paused' : 'running') : 
                     (animations[0]?.style.animationPlayState === 'paused' ? 'running' : 'paused');
        
        animations.forEach(el => {
            el.style.animationPlayState = state;
        });
        
        console.log(`🎬 Animaciones ${state === 'paused' ? 'pausadas' : 'reanudadas'}`);
    }

    /**
     * Método público para obtener estadísticas
     */
    getStats() {
        return {
            initialized: this.isInitialized,
            celebrationActive: this.celebrationActive,
            observedElements: this.animationObserver ? 
                             document.querySelectorAll('[data-observed]').length : 0,
            reducedMotion: prefersReducedMotion(),
            viewportWidth: window.innerWidth,
            performance: {
                hardwareConcurrency: navigator.hardwareConcurrency,
                deviceMemory: navigator.deviceMemory || 'unknown'
            }
        };
    }
}

/**
 * ESTILOS DINÁMICOS PARA ANIMACIONES
 */
function injectDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes rippleWave {
            0% {
                width: 10px;
                height: 10px;
                opacity: 1;
            }
            100% {
                width: 100px;
                height: 100px;
                opacity: 0;
            }
        }
        
        @keyframes expandFade {
            0% {
                width: 20px;
                height: 20px;
                opacity: 0.8;
            }
            100% {
                width: 200px;
                height: 200px;
                opacity: 0;
            }
        }
        
        @keyframes bounceIn {
            0% {
                transform: scale(0.3);
                opacity: 0;
            }
            50% {
                transform: scale(1.05);
                opacity: 1;
            }
            100% {
                transform: scale(1);
                opacity: 1;
            }
        }
        
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
        
        @keyframes fadeInUp {
            0% {
                opacity: 0;
                transform: translateY(30px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes waveExpand {
            0% {
                width: 20px;
                height: 20px;
                opacity: 0.8;
            }
            100% {
                width: 100px;
                height: 100px;
                opacity: 0;
            }
        }
        
        @keyframes float {
            0%, 100% {
                transform: translateY(0);
            }
            50% {
                transform: translateY(-10px);
            }
        }
        
        /* Estados de focus mejorados */
        .semester-card:focus,
        .specialty-card:focus {
            outline: 3px solid var(--accent-color);
            outline-offset: 5px;
            transform: translateY(-5px);
            box-shadow: var(--shadow-heavy);
        }
        
        /* Indicador de selección */
        .specialty-card.selected {
            border-color: var(--success-color) !important;
            box-shadow: 0 0 20px rgba(46, 204, 113, 0.3) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * INICIALIZACIÓN AUTOMÁTICA
 */
document.addEventListener('DOMContentLoaded', () => {
    // Inyectar estilos dinámicos
    injectDynamicStyles();
    
    // Inicializar controlador
    window.deportesNauticosController = new DeportesNauticosController();
});

/**
 * LIMPIEZA AL CERRAR LA PÁGINA
 */
window.addEventListener('beforeunload', () => {
    if (window.deportesNauticosController) {
        window.deportesNauticosController.cleanup();
    }
});

/**
 * API PÚBLICA PARA CONTROL EXTERNO
 */
window.DeportesNauticosAPI = {
    restart: () => window.deportesNauticosController?.restartAnimations(),
    toggle: (pause) => window.deportesNauticosController?.toggleAnimations(pause),
    stats: () => window.deportesNauticosController?.getStats() || {},
    cleanup: () => window.deportesNauticosController?.cleanup()
};

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DeportesNauticosController;
}