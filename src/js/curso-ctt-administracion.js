/**
 * Curso CTT Administración - Script Principal
 * Maneja todas las animaciones e interacciones de la página
 */

class CTTAdministracionPage {
    constructor() {
        this.isInitialized = false;
        this.observers = [];
        this.animationFrameId = null;
        this.floatingElements = [];
        this.celebrationTimeout = null;
        
        // Configuración de animaciones
        this.config = {
            scrollThreshold: 0.1,
            animationDelay: 100,
            celebrationDuration: 2000,
            floatingSpeed: 0.5
        };
        
        this.init();
    }
    
    /**
     * Inicialización principal
     */
    init() {
        if (this.isInitialized) return;
        
        document.addEventListener('DOMContentLoaded', () => {
            this.setupFloatingElements();
            this.setupScrollAnimations();
            this.setupCardInteractions();
            this.setupTimelineAnimations();
            this.setupButtonEffects();
            this.setupResizeHandler();
            this.isInitialized = true;
            
            console.log('CTT Administración page initialized');
        });
    }
    
    /**
     * Crear elementos flotantes de fondo
     */
    setupFloatingElements() {
        const container = document.createElement('div');
        container.className = 'floating-elements';
        document.body.appendChild(container);
        
        const icons = ['💼', '📊', '💰', '📈', '🎯', '💡'];
        
        for (let i = 0; i < 6; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.textContent = icons[i];
            element.style.cssText = `
                font-size: 2rem;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                animation-delay: ${Math.random() * 15}s;
            `;
            
            container.appendChild(element);
            this.floatingElements.push(element);
        }
    }
    
    /**
     * Configurar animaciones de scroll
     */
    setupScrollAnimations() {
        const observerOptions = {
            threshold: this.config.scrollThreshold,
            rootMargin: '0px 0px -50px 0px'
        };
        
        // Observer para elementos generales
        const generalObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-fade-in');
                    }, index * this.config.animationDelay);
                }
            });
        }, observerOptions);
        
        // Observer para tarjetas de habilidades
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        this.animateSkillCard(entry.target);
                    }, index * 150);
                }
            });
        }, observerOptions);
        
        // Observer para elementos de timeline
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const isEven = index % 2 === 0;
                    entry.target.classList.add(isEven ? 'animate-slide-left' : 'animate-slide-right');
                }
            });
        }, observerOptions);
        
        // Aplicar observers
        document.querySelectorAll('.section-title, .hero-content, .feature-card').forEach(el => {
            generalObserver.observe(el);
        });
        
        document.querySelectorAll('.skill-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            skillsObserver.observe(el);
        });
        
        document.querySelectorAll('.timeline-item').forEach(el => {
            timelineObserver.observe(el);
        });
        
        this.observers.push(generalObserver, skillsObserver, timelineObserver);
    }
    
    /**
     * Animar tarjeta de habilidad específica
     */
    animateSkillCard(card) {
        const icon = card.querySelector('.skill-icon');
        if (icon) {
            icon.style.animation = 'iconBounce 0.6s ease';
        }
        
        // Efecto de brillo
        const shine = document.createElement('div');
        shine.style.cssText = `
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            transition: left 0.6s ease;
            pointer-events: none;
        `;
        card.appendChild(shine);
        
        setTimeout(() => {
            shine.style.left = '100%';
        }, 100);
        
        setTimeout(() => {
            if (shine.parentNode) {
                shine.parentNode.removeChild(shine);
            }
        }, 700);
    }
    
    /**
     * Configurar interacciones de tarjetas
     */
    setupCardInteractions() {
        // Tarjetas de habilidades
        document.querySelectorAll('.skill-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.handleCardHover(e.target, true);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.handleCardHover(e.target, false);
            });
            
            card.addEventListener('click', (e) => {
                this.handleCardClick(e.target);
            });
        });
        
        // Tarjetas de características
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.createHoverRipple(e.target, e);
            });
        });
    }
    
    /**
     * Manejar hover de tarjetas
     */
    handleCardHover(card, isHover) {
        const icon = card.querySelector('.skill-icon');
        
        if (isHover) {
            card.style.transform = 'translateY(-8px) scale(1.02)';
            if (icon) {
                icon.style.animation = 'iconBounce 1s ease infinite';
            }
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            if (icon) {
                icon.style.animation = 'iconBounce 2s ease-in-out infinite';
            }
        }
    }
    
    /**
     * Manejar clic en tarjetas
     */
    handleCardClick(card) {
        // Efecto de celebración
        this.createCelebrationBurst(card);
        
        // Pulso de la tarjeta
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = 'statPulse 0.6s ease';
        }, 10);
        
        // Limpiar animación después
        setTimeout(() => {
            card.style.animation = '';
        }, 600);
    }
    
    /**
     * Crear efecto de celebración
     */
    createCelebrationBurst(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const burst = document.createElement('div');
        burst.className = 'celebration-burst';
        burst.style.cssText = `
            left: ${centerX}px;
            top: ${centerY}px;
        `;
        
        document.body.appendChild(burst);
        
        // Crear partículas
        const colors = ['#2563eb', '#0891b2', '#f59e0b', '#10b981'];
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'celebration-particle';
            
            const angle = (360 / 12) * i;
            const velocity = 50 + Math.random() * 50;
            const randomX = Math.cos(angle * Math.PI / 180) * velocity;
            const randomY = Math.sin(angle * Math.PI / 180) * velocity;
            
            particle.style.cssText = `
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                --random-x: ${randomX}px;
                --random-y: ${randomY}px;
            `;
            
            burst.appendChild(particle);
        }
        
        // Limpiar después de la animación
        setTimeout(() => {
            if (burst.parentNode) {
                burst.parentNode.removeChild(burst);
            }
        }, 1000);
    }
    
    /**
     * Crear efecto ripple en hover
     */
    createHoverRipple(card, event) {
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement('div');
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(37, 99, 235, 0.1);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            left: ${event.clientX - rect.left - 10}px;
            top: ${event.clientY - rect.top - 10}px;
            width: 20px;
            height: 20px;
            pointer-events: none;
        `;
        
        card.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    /**
     * Configurar animaciones de timeline
     */
    setupTimelineAnimations() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        timelineItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.2}s`;
            
            const content = item.querySelector('.timeline-content');
            if (content) {
                content.addEventListener('mouseenter', () => {
                    content.style.transform = 'scale(1.02)';
                });
                
                content.addEventListener('mouseleave', () => {
                    content.style.transform = 'scale(1)';
                });
            }
        });
    }
    
    /**
     * Configurar efectos de botones
     */
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                this.createButtonRipple(e.target, e);
            });
            
            button.addEventListener('click', (e) => {
                this.handleButtonClick(e.target, e);
            });
        });
    }
    
    /**
     * Crear efecto ripple en botones
     */
    createButtonRipple(button, event) {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('span');
        
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: rippleEffect 0.6s linear;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }
    
    /**
     * Manejar clic en botones
     */
    handleButtonClick(button, event) {
        // Efecto de pulso
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
        
        // Crear ondas expansivas
        this.createExpandingRings(button, event);
    }
    
    /**
     * Crear ondas expansivas
     */
    createExpandingRings(button, event) {
        const rect = button.getBoundingClientRect();
        
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const ring = document.createElement('div');
                ring.style.cssText = `
                    position: fixed;
                    border: 2px solid rgba(37, 99, 235, 0.3);
                    border-radius: 50%;
                    pointer-events: none;
                    left: ${event.clientX - 10}px;
                    top: ${event.clientY - 10}px;
                    width: 20px;
                    height: 20px;
                    animation: expandRing 1s ease-out forwards;
                    z-index: 1000;
                `;
                
                document.body.appendChild(ring);
                
                setTimeout(() => {
                    if (ring.parentNode) {
                        ring.parentNode.removeChild(ring);
                    }
                }, 1000);
            }, i * 100);
        }
    }
    
    /**
     * Configurar manejo de redimensionamiento
     */
    setupResizeHandler() {
        let resizeTimer;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }
    
    /**
     * Manejar redimensionamiento de ventana
     */
    handleResize() {
        // Reposicionar elementos flotantes
        this.floatingElements.forEach(element => {
            element.style.top = Math.random() * 100 + '%';
            element.style.left = Math.random() * 100 + '%';
        });
        
        // Reinicializar animaciones si es necesario
        if (window.innerWidth < 768) {
            document.querySelectorAll('.timeline-item').forEach(item => {
                item.classList.remove('animate-slide-left', 'animate-slide-right');
                item.classList.add('animate-fade-in');
            });
        }
    }
    
    /**
     * Optimizar rendimiento basado en la visibilidad
     */
    optimizePerformance() {
        // Pausar animaciones cuando la página no está visible
        document.addEventListener('visibilitychange', () => {
            const isHidden = document.hidden;
            
            this.floatingElements.forEach(element => {
                element.style.animationPlayState = isHidden ? 'paused' : 'running';
            });
            
            if (isHidden && this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
            }
        });
    }
    
    /**
     * Limpiar recursos
     */
    cleanup() {
        // Limpiar observers
        this.observers.forEach(observer => observer.disconnect());
        this.observers = [];
        
        // Limpiar timeouts
        if (this.celebrationTimeout) {
            clearTimeout(this.celebrationTimeout);
        }
        
        // Limpiar elementos flotantes
        const floatingContainer = document.querySelector('.floating-elements');
        if (floatingContainer) {
            floatingContainer.remove();
        }
        
        // Cancelar animation frames
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
    }
    
    /**
     * Método público para reinicializar
     */
    reinitialize() {
        this.cleanup();
        this.isInitialized = false;
        this.init();
    }
}

// Agregar estilos de animación dinámicamente
const dynamicStyles = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes expandRing {
        to {
            transform: scale(10);
            opacity: 0;
        }
    }
    
    .animate-fade-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .animate-slide-left {
        animation: slideInLeft 0.6s ease forwards;
    }
    
    .animate-slide-right {
        animation: slideInRight 0.6s ease forwards;
    }
`;

// Insertar estilos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Inicializar la aplicación
const cttAdminApp = new CTTAdministracionPage();

// Exponer globalmente para debugging
window.CTTAdminApp = cttAdminApp;

// Manejar errores globales
window.addEventListener('error', (event) => {
    console.error('Error in CTT Administración page:', event.error);
});

// Cleanup al salir de la página
window.addEventListener('beforeunload', () => {
    cttAdminApp.cleanup();
});