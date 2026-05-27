/* =====================================
   PASANTIA-CURRICULAR.JS - Funcionalidad interactiva para pasantías curriculares
   ===================================== */

(function () {
    'use strict';

    // ============================
    // VARIABLES GLOBALES
    // ============================
    let animationFrameId;
    let isInitialized = false;
    let observerInstances = [];
    let celebrationTimeouts = [];

    // Configuración de animaciones
    const ANIMATION_CONFIG = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
        delayBetweenElements: 150,
        celebrationDelay: 300
    };

    // ============================
    // INICIALIZACIÓN
    // ============================

    /**
     * Inicializa todas las funcionalidades de la página
     */
    function initPasantiaCurricular() {
        if (isInitialized) return;

        try {
            // Esperar a que el DOM esté completamente cargado
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', initPasantiaCurricular);
                return;
            }

            console.log('🚀 Inicializando Pasantía Curricular...');

            // Inicializar componentes
            initScrollAnimations();
            initCelebrationEffects();
            initSmoothScrolling();
            initFloatingBackground();
            initKeyboardNavigation();
            initWindowEvents();
            initAcordeonIntegration();

            isInitialized = true;
            console.log('✅ Pasantía Curricular inicializada correctamente');

        } catch (error) {
            console.error('❌ Error inicializando Pasantía Curricular:', error);
        }
    }

    // ============================
    // ANIMACIONES AL HACER SCROLL
    // ============================

    /**
     * Inicializa las animaciones cuando los elementos entran en el viewport
     */
    function initScrollAnimations() {
        // Usar función global para verificar soporte
        if (!supportsIntersectionObserver()) {
            console.warn('IntersectionObserver no soportado, aplicando animaciones inmediatamente');
            applyFallbackAnimations();
            return;
        }

        const observer = new IntersectionObserver(handleIntersection, ANIMATION_CONFIG);

        // Observar todos los elementos animables
        const animatableElements = document.querySelectorAll('[data-animate]');
        animatableElements.forEach(element => {
            observer.observe(element);
        });

        // Observar elementos específicos
        const specificElements = document.querySelectorAll(
            '.info-card, .proceso-step, .important-note'
        );
        specificElements.forEach(element => {
            if (!element.hasAttribute('data-animate')) {
                element.setAttribute('data-animate', '');
            }
            observer.observe(element);
        });

        observerInstances.push(observer);
    }

    /**
     * Maneja las intersecciones del viewport
     */
    function handleIntersection(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    animateElement(entry.target);
                }, index * ANIMATION_CONFIG.delayBetweenElements);
            }
        });
    }

    /**
     * Anima un elemento específico
     */
    function animateElement(element) {
        if (element.classList.contains('animate-in')) return;

        element.classList.add('animate-in');

        // Aplicar efecto de celebración después de la animación principal
        if (element.classList.contains('info-card')) {
            const celebrationTimeout = setTimeout(() => {
                triggerCelebration(element);
            }, ANIMATION_CONFIG.celebrationDelay);
            celebrationTimeouts.push(celebrationTimeout);
        }
    }

    /**
     * Aplica animaciones como fallback para navegadores antiguos
     */
    function applyFallbackAnimations() {
        const elements = document.querySelectorAll('[data-animate]');
        elements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('animate-in');
            }, index * 100);
        });
    }

    // ============================
    // INTEGRACIÓN CON ACORDEÓN
    // ============================

    /**
     * Inicializa la integración con el sistema de acordeón
     */
    function initAcordeonIntegration() {
        // Verificar que acordeon.js esté cargado
        if (typeof window.muestraOcultaAcordeon !== 'function') {
            console.warn('acordeon.js no está cargado, funcionalidad limitada');
            return;
        }

        // El acordeón ya funciona con onclick="muestraOcultaAcordeon()" en HTML
        // Aquí podemos agregar funcionalidad adicional si es necesaria

        // Ejemplo: scroll automático al expandir acordeón
        const acordeonButtons = document.querySelectorAll('.cronograma-section .titulo-acordeon');
        acordeonButtons.forEach(button => {
            button.addEventListener('click', handleAcordeonClick);
        });

        console.log('🔗 Integración con acordeón inicializada');
    }

    /**
     * Maneja clicks adicionales en botones de acordeón
     */
    function handleAcordeonClick(event) {
        const button = event.currentTarget;

        // Pequeño delay para permitir que la animación del acordeón complete
        setTimeout(() => {
            const isExpanded = button.getAttribute('aria-expanded') === 'true';

            if (isExpanded) {
                // Scroll suave hacia el botón expandido
                button.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest'
                });
            }
        }, 100);
    }

    // ============================
    // EFECTOS DE CELEBRACIÓN
    // ============================

    /**
     * Inicializa los efectos de celebración para las tarjetas
     */
    function initCelebrationEffects() {
        const cards = document.querySelectorAll('.info-card');

        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (card.classList.contains('animate-in')) {
                    triggerCelebration(card);
                }
            });
        });
    }

    /**
     * Ejecuta el efecto de celebración en una tarjeta
     */
    function triggerCelebration(element) {
        // Evitar múltiples celebraciones simultáneas
        if (element.classList.contains('celebrate')) return;

        element.classList.add('celebrate');

        // Usar función global de particle-system.js con colores personalizados
        createCelebrationWithColors(element);

        // Remover la clase después de la animación
        setTimeout(() => {
            element.classList.remove('celebrate');
        }, 600);
    }

    /**
     * Crea celebración con colores personalizados
     */
    function createCelebrationWithColors(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#0F4C81', '#CA8A04', '#166534', '#B91C1C'];

        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                // Usar función global createColoredParticle
                const particle = createColoredParticle(rect, colors[i % colors.length]);
                document.body.appendChild(particle);

                // Remover partícula después de la animación
                setTimeout(() => {
                    if (particle.parentNode) {
                        particle.parentNode.removeChild(particle);
                    }
                }, 1000);
            }, i * 50);
        }
    }

    // ============================
    // NAVEGACIÓN SUAVE
    // ============================

    /**
     * Inicializa la navegación suave
     */
    function initSmoothScrolling() {
        // Función global para scroll suave (accesible desde HTML)
        window.scrollToSection = function (sectionId) {
            const section = document.getElementById(sectionId);
            if (section) {
                const offsetTop = section.offsetTop - 100; // Offset para header

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Enfocar la sección para accesibilidad
                setTimeout(() => {
                    section.focus();
                }, 500);
            }
        };

        window.scrollToTop = function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };
    }

    // ============================
    // FONDO ANIMADO
    // ============================

    /**
     * Inicializa y controla el fondo animado
     */
    function initFloatingBackground() {
        const floatingElements = document.querySelectorAll('.floating-element');

        if (floatingElements.length === 0) return;

        // Posicionamiento inicial aleatorio
        floatingElements.forEach((element, index) => {
            const delay = index * 2000; // Escalonar elementos
            const duration = 20000 + Math.random() * 10000; // Duración variable

            element.style.animationDelay = `${delay}ms`;
            element.style.animationDuration = `${duration}ms`;

            // Posición inicial aleatoria
            element.style.left = Math.random() * 100 + '%';
            element.style.animationName = 'float';
        });

        // Pausar animaciones si el usuario prefiere movimiento reducido - usar función global
        if (prefersReducedMotion()) {
            floatingElements.forEach(element => {
                element.style.animationPlayState = 'paused';
            });
        }
    }

    // ============================
    // NAVEGACIÓN POR TECLADO
    // ============================

    /**
     * Inicializa la navegación por teclado mejorada
     */
    function initKeyboardNavigation() {
        document.addEventListener('keydown', handleGlobalKeydown);

        // Mejorar accesibilidad de elementos interactivos
        const interactiveElements = document.querySelectorAll(
            '.cta-button, .btn-primary, .btn-secondary'
        );

        interactiveElements.forEach(element => {
            if (!element.hasAttribute('tabindex')) {
                element.setAttribute('tabindex', '0');
            }
        });
    }

    /**
     * Maneja eventos de teclado globales
     */
    function handleGlobalKeydown(event) {
        // Atajos de teclado
        if (event.ctrlKey || event.metaKey) {
            switch (event.key) {
                case 'Home':
                    event.preventDefault();
                    window.scrollToTop();
                    break;
                case 'p':
                    if (event.shiftKey) {
                        event.preventDefault();
                        window.print();
                    }
                    break;
            }
        }

        // Navegación rápida
        if (event.altKey) {
            switch (event.key) {
                case '1':
                    event.preventDefault();
                    window.scrollToSection('pasantias-curriculares');
                    break;
                case '2':
                    event.preventDefault();
                    window.scrollToSection('procedimiento');
                    break;
                case '3':
                    event.preventDefault();
                    window.scrollToSection('cronograma');
                    break;
            }
        }
    }

    // ============================
    // EVENTOS DE VENTANA
    // ============================

    /**
     * Inicializa eventos de ventana y optimizaciones de rendimiento
     */
    function initWindowEvents() {
        // Usar función global throttle para resize
        window.addEventListener('resize', throttle(handleWindowResize, 150));

        // Optimizar animaciones en scroll
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleWindowScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Limpiar recursos cuando se sale de la página
        window.addEventListener('beforeunload', cleanup);

        // Pausar animaciones cuando la página no es visible
        document.addEventListener('visibilitychange', handleVisibilityChange);
    }

    /**
     * Maneja el redimensionamiento de ventana
     */
    function handleWindowResize() {
        // Los acordeones se manejan automáticamente por acordeon.js
        // Aquí podemos agregar lógica adicional si es necesaria

        // Recalcular posiciones de elementos flotantes si es necesario
        const floatingCard = document.querySelector('.floating-card');
        if (floatingCard && floatingCard.classList.contains('animate-in')) {
            // Trigger reflow si es necesario
            floatingCard.style.transform = 'none';
            floatingCard.offsetHeight; // Force reflow
            floatingCard.style.transform = '';
        }
    }

    /**
     * Maneja eventos de scroll para efectos adicionales
     */
    function handleWindowScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Mostrar/ocultar botón de "volver arriba" si existe
        const backToTopButton = document.querySelector('.back-to-top');
        if (backToTopButton) {
            if (scrollTop > 500) {
                backToTopButton.style.opacity = '1';
                backToTopButton.style.pointerEvents = 'auto';
            } else {
                backToTopButton.style.opacity = '0';
                backToTopButton.style.pointerEvents = 'none';
            }
        }
    }

    /**
     * Maneja cambios de visibilidad de la página
     */
    function handleVisibilityChange() {
        const floatingElements = document.querySelectorAll('.floating-element');

        if (document.hidden) {
            // Pausar animaciones para ahorrar recursos
            floatingElements.forEach(element => {
                element.style.animationPlayState = 'paused';
            });
        } else {
            // Reanudar animaciones - usar función global
            if (!prefersReducedMotion()) {
                floatingElements.forEach(element => {
                    element.style.animationPlayState = 'running';
                });
            }
        }
    }

    // ============================
    // FUNCIONES GLOBALES ADICIONALES
    // ============================

    /**
     * Función para expandir acordeón específico del cronograma
     */
    window.expandirCronogramaMes = function (mes) {
        const buttonId = mes.toLowerCase();

        // Usar la función del acordeón si está disponible
        if (typeof window.expandirAcordeonPorId === 'function') {
            window.expandirAcordeonPorId(buttonId);
        } else {
            // Fallback manual
            const button = document.querySelector(`[aria-controls="${buttonId}"]`);
            if (button) {
                button.click();
                setTimeout(() => {
                    button.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 300);
            }
        }
    };

    /**
     * Función para obtener estado del cronograma
     */
    window.getCronogramaStatus = function () {
        const sections = document.querySelectorAll('.cronograma-section .acordeon section');
        const status = [];

        sections.forEach((section, index) => {
            const button = section.querySelector('.titulo-acordeon');
            const bloque = section.querySelector('.bloque');

            if (button && bloque) {
                status.push({
                    index: index,
                    month: button.textContent.trim(),
                    isExpanded: button.getAttribute('aria-expanded') === 'true',
                    id: bloque.id
                });
            }
        });

        return status;
    };

    // ============================
    // LIMPIEZA DE RECURSOS
    // ============================

    /**
     * Limpia recursos y event listeners
     */
    function cleanup() {
        // Cancelar animationFrame pendientes
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }

        // Limpiar timeouts de celebración
        celebrationTimeouts.forEach(timeout => clearTimeout(timeout));
        celebrationTimeouts = [];

        // Desconectar observers
        observerInstances.forEach(observer => observer.disconnect());
        observerInstances = [];

        // Remover event listeners globales
        document.removeEventListener('keydown', handleGlobalKeydown);
        window.removeEventListener('beforeunload', cleanup);
        document.removeEventListener('visibilitychange', handleVisibilityChange);

        console.log('🧹 Recursos limpiados');
    }

    // ============================
    // UTILIDADES ESPECÍFICAS DE PÁGINA
    // ============================

    /**
     * Detecta si el dispositivo es táctil - usar función global
     */
    function applyTouchDeviceStyles() {
        if (typeof window.isTouchDevice === 'function' && window.isTouchDevice()) {
            document.body.classList.add('touch-device');
        } else if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
            // Fallback si la función global no está disponible
            document.body.classList.add('touch-device');
        }
    }

    // Aplicar ajustes específicos para dispositivos táctiles SOLO cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyTouchDeviceStyles);
    } else {
        applyTouchDeviceStyles();
    }

    // ============================
    // INICIALIZACIÓN AL CARGAR
    // ============================

    // Inicializar cuando el DOM esté listo
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initPasantiaCurricular);
    } else {
        initPasantiaCurricular();
    }

    // ============================
    // CSS DINÁMICO PARA ANIMACIONES
    // ============================

    // Añadir estilos dinámicos para las partículas de celebración
    const style = document.createElement('style');
    style.textContent = `
        .touch-device .info-card:hover {
            transform: none;
        }

        .touch-device .info-card:active {
            transform: scale(0.98);
        }

        @media (prefers-reduced-motion: reduce) {
            .floating-element {
                animation: none !important;
                opacity: 0.05 !important;
            }
            
            .celebrate {
                animation: none !important;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================
    // MANEJO DE ERRORES
    // ============================

    /**
     * Maneja errores globales de la aplicación
     */
    window.addEventListener('error', function (event) {
        console.error('Error en Pasantía Curricular:', event.error);

        // Intentar recuperación graceful
        if (!isInitialized) {
            setTimeout(initPasantiaCurricular, 1000);
        }
    });

    // Exponer funciones útiles globalmente para debugging
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.pasantiaCurricularDebug = {
            reinitialize: initPasantiaCurricular,
            cleanup: cleanup,
            triggerCelebration: triggerCelebration,
            animateElement: animateElement,
            isInitialized: () => isInitialized,
            observers: observerInstances,
            getCronogramaStatus: window.getCronogramaStatus,
            expandirCronogramaMes: window.expandirCronogramaMes
        };
    }

    console.log('📄 Pasantía Curricular JS cargado');

})();