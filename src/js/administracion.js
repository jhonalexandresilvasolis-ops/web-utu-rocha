// ADMINISTRACIÓN Y COMERCIO - FUNCIONALIDADES JAVASCRIPT

/**
 * Objeto principal para la gestión de la página de Administración y Comercio
 */
const AdministracionPage = {
    // Configuración
    config: {
        animationDelay: 200,
        parallaxSpeed: 0.1,
        observerThreshold: 0.1,
        observerRootMargin: '0px 0px -50px 0px'
    },

    // Estado
    state: {
        cardsAnimated: false,
        parallaxEnabled: !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    },

    /**
     * Inicialización principal
     */
    init() {
        this.setupEventListeners();
        this.animateCards();
        this.setupIntersectionObserver();
        this.initParallax();
        this.setupAccessibility();
        console.log('Página de Administración y Comercio iniciada correctamente');
    },

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Event listener para cambios de tema
        document.addEventListener('themeChanged', (e) => {
            this.handleThemeChange(e.detail.theme);
        });

        // Event listener para scroll (parallax)
        if (this.state.parallaxEnabled) {
            window.addEventListener('scroll', throttle(this.handleScroll.bind(this), 16));
        }

        // Event listener para resize
        window.addEventListener('resize', throttle(this.handleResize.bind(this), 250));

        // Event listeners para interacciones de teclado
        this.setupKeyboardInteractions();
    },

    /**
     * Animar tarjetas de entrada
     */
    animateCards() {
        const cards = document.querySelectorAll('.curso-card');
        
        if (!cards.length) return;

        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('fade-in');
                
                // Agregar evento de finalización de animación
                card.addEventListener('animationend', () => {
                    card.style.transform = 'translateY(0)';
                    card.style.opacity = '1';
                }, { once: true });
                
            }, index * this.config.animationDelay + 300);
        });

        this.state.cardsAnimated = true;
    },

    /**
     * Configurar Intersection Observer para animaciones al hacer scroll
     */
    setupIntersectionObserver() {
        if (!('IntersectionObserver' in window)) return;

        const observerOptions = {
            threshold: this.config.observerThreshold,
            rootMargin: this.config.observerRootMargin
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    // Agregar clase de animación
                    element.classList.add('fade-in');
                    
                    // Ejecutar callback específico si existe
                    if (element.dataset.callback) {
                        this[element.dataset.callback]?.(element);
                    }
                    
                    // Dejar de observar el elemento
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observar elementos que no han sido animados
        const elementsToObserve = document.querySelectorAll('.curso-card:not(.fade-in)');
        elementsToObserve.forEach(element => {
            observer.observe(element);
        });
    },

    /**
     * Inicializar efecto parallax
     */
    initParallax() {
        if (!this.state.parallaxEnabled) return;

        this.parallaxElements = {
            heroIllustration: document.querySelector('.hero-illustration'),
            decorations: document.querySelectorAll('.office-decoration'),
            decorationsSvg: document.querySelectorAll('.office-decoration-svg')
        };
    },

    /**
     * Manejar scroll para efectos parallax
     */
    handleScroll() {
        if (!this.state.parallaxEnabled || !this.parallaxElements) return;

        const scrolled = window.pageYOffset;

        // Parallax para ilustración del hero
        if (this.parallaxElements.heroIllustration) {
            this.parallaxElements.heroIllustration.style.transform = 
                `translateY(${scrolled * this.config.parallaxSpeed}px)`;
        }

        // Parallax para decoraciones emoji
        this.parallaxElements.decorations.forEach((decoration, index) => {
            const speed = (index + 1) * 0.03;
            const direction = index % 2 === 0 ? 1 : -1;
            decoration.style.transform = `translateY(${scrolled * speed * direction}px) rotate(${scrolled * 0.02}deg)`;
        });

        // Parallax para decoraciones SVG
        this.parallaxElements.decorationsSvg.forEach((decoration, index) => {
            const speed = (index + 1) * 0.025;
            const direction = index % 2 === 0 ? -1 : 1;
            decoration.style.transform = `translateY(${scrolled * speed * direction}px) scale(${1 + Math.sin(scrolled * 0.01) * 0.1})`;
        });
    },

    /**
     * Manejar cambio de tema
     */
    handleThemeChange(newTheme) {
        // Actualizar elementos específicos según el tema
        const cards = document.querySelectorAll('.curso-card');
        
        cards.forEach(card => {
            if (newTheme === 'oscuro') {
                card.style.transition = 'all 0.3s ease';
            }
        });

        console.log(`Tema cambiado a: ${newTheme}`);
    },

    /**
     * Configurar interacciones de teclado para accesibilidad
     */
    setupKeyboardInteractions() {
        const cards = document.querySelectorAll('.curso-card');
        
        cards.forEach(card => {
            // Hacer las tarjetas focusables
            card.setAttribute('tabindex', '0');
            
            // Agregar efectos de hover con teclado
            card.addEventListener('focus', () => {
                card.classList.add('keyboard-focus');
            });
            
            card.addEventListener('blur', () => {
                card.classList.remove('keyboard-focus');
            });
            
            // Navegación con Enter/Space
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleCardInteraction(card);
                }
            });
        });
    },

    /**
     * Configurar características de accesibilidad
     */
    setupAccessibility() {
        // Agregar roles ARIA faltantes
        const heroSection = document.querySelector('.hero-section');
        if (heroSection && !heroSection.getAttribute('role')) {
            heroSection.setAttribute('role', 'banner');
        }

        const cursosSection = document.querySelector('.cursos-seccion');
        if (cursosSection && !cursosSection.getAttribute('role')) {
            cursosSection.setAttribute('role', 'main');
        }

        // Mejorar descripción de ilustraciones
        const illustrations = document.querySelectorAll('.card-illustration[aria-hidden="true"]');
        illustrations.forEach((illustration, index) => {
            const card = illustration.closest('.curso-card');
            const title = card?.querySelector('h3')?.textContent;
            if (title) {
                illustration.setAttribute('aria-label', `Ilustración para ${title}`);
            }
        });
    },

    /**
     * Manejar interacción con tarjeta
     */
    handleCardInteraction(card) {
        // Efecto visual de interacción
        card.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            card.style.transform = '';
        }, 150);

        // Aquí se podría agregar lógica adicional como navegación
        console.log('Tarjeta seleccionada:', card.querySelector('h3')?.textContent);
    },

    /**
     * Manejar cambio de tamaño de ventana
     */
    handleResize() {
        // Reconfigurar elementos responsive si es necesario
        const isMobile = window.innerWidth <= 768;
        
        if (isMobile) {
            // Deshabilitar parallax en móvil para mejorar rendimiento
            this.state.parallaxEnabled = false;
        } else {
            this.state.parallaxEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        }
    },

    /**
     * Funciones de utilidad para animaciones
     */
    animations: {
        /**
         * Animar elemento con efecto bounce
         */
        bounceIn(element, delay = 0) {
            setTimeout(() => {
                element.style.animation = 'bounceIn 0.6s ease-out forwards';
            }, delay);
        },

        /**
         * Animar elemento con efecto slide up
         */
        slideUp(element, delay = 0) {
            setTimeout(() => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                element.style.transition = 'all 0.5s ease-out';
                
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 50);
            }, delay);
        },

        /**
         * Animar contador numérico
         */
        countUp(element, start = 0, end = 100, duration = 2000) {
            const range = end - start;
            const increment = range / (duration / 16);
            let current = start;
            
            const timer = setInterval(() => {
                current += increment;
                element.textContent = Math.floor(current);
                
                if (current >= end) {
                    element.textContent = end;
                    clearInterval(timer);
                }
            }, 16);
        }
    },

    /**
     * Funcionalidades específicas para los cursos
     */
    cursos: {
        /**
         * Filtrar cursos por tipo
         */
        filtrarPorTipo(tipo) {
            const cards = document.querySelectorAll('.curso-card');
            
            cards.forEach(card => {
                const cardTipo = card.querySelector('.nivel')?.textContent?.toLowerCase();
                
                if (tipo === 'todos' || cardTipo?.includes(tipo.toLowerCase())) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });
        },

        /**
         * Buscar cursos por texto
         */
        buscar(termino) {
            const cards = document.querySelectorAll('.curso-card');
            const terminoLower = termino.toLowerCase();
            
            cards.forEach(card => {
                const titulo = card.querySelector('h3')?.textContent?.toLowerCase() || '';
                const descripcion = card.querySelector('p')?.textContent?.toLowerCase() || '';
                
                if (titulo.includes(terminoLower) || descripcion.includes(terminoLower)) {
                    card.style.display = 'block';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                    card.classList.remove('fade-in');
                }
            });
        }
    },

    /**
     * Limpieza al destruir la instancia
     */
    destroy() {
        // Remover event listeners
        window.removeEventListener('scroll', this.handleScroll);
        window.removeEventListener('resize', this.handleResize);
        
        console.log('Página de Administración y Comercio destruida');
    }
};

/**
 * Funciones de utilidad globales
 */
window.AdministracionUtils = {
    /**
     * Validar email
     */
    validarEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    /**
     * Formatear números
     */
    formatearNumero(numero, decimales = 0) {
        return new Intl.NumberFormat('es-UY', {
            minimumFractionDigits: decimales,
            maximumFractionDigits: decimales
        }).format(numero);
    },

    /**
     * Detectar dispositivo móvil
     */
    esMobil() {
        return window.innerWidth <= 768;
    }
};

/**
 * Inicialización cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', function() {
    // Verificar que estamos en la página correcta
    if (document.querySelector('.cursos-seccion')) {
        AdministracionPage.init();
    }
});

/**
 * Manejo de errores globales específicos para esta página
 */
window.addEventListener('error', function(e) {
    console.error('Error en página de Administración:', e.error);
    
    // Mostrar mensaje de error amigable al usuario si es necesario
    if (e.error.message.includes('AdministracionPage')) {
        console.warn('Se detectó un error en la funcionalidad de Administración. Algunas características pueden no funcionar correctamente.');
    }
});

/**
 * Exportar para uso en otros módulos si es necesario
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AdministracionPage;
}