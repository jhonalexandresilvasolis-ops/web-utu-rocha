/**
 * Instalaciones Eléctricas - JavaScript Principal
 * Control de animaciones y funcionalidades interactivas
 */

class InstalacionesElectricasApp {
    constructor() {
        this.init();
        this.setupEventListeners();
        this.createFloatingElements();
    }

    /**
     * Inicialización principal
     */
    init() {
        console.log('🔌 Iniciando aplicación Instalaciones Eléctricas UTU');
        
        // Configuración inicial
        this.scrollOffset = 100;
        this.animationDuration = 600;
        this.observers = [];
        
        // Esperar a que el DOM esté listo
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                this.initializeComponents();
            });
        } else {
            this.initializeComponents();
        }
    }

    /**
     * Inicializar componentes después de cargar el DOM
     */
    initializeComponents() {
        this.setupIntersectionObserver();
        this.initializeHeroAnimations();
        this.setupElectricalEffects();
        this.initializeCardAnimations();
        this.setupSmoothScrolling();
    }

    /**
     * Configurar event listeners
     */
    setupEventListeners() {
        // Redimensionamiento de ventana (usando debounce global)
        window.addEventListener('resize', debounce(() => {
            this.handleResize();
        }, 250));

        // Scroll con throttle global
        window.addEventListener('scroll', throttle(() => {
            this.animateElementsInViewport();
        }, 16));

        // Listener para cambio de tema
        document.addEventListener('themeChanged', (e) => {
            this.handleThemeChange(e.detail.theme);
        });
    }

    /**
     * Crear elementos flotantes de fondo
     */
    createFloatingElements() {
        const floatingContainer = document.createElement('div');
        floatingContainer.className = 'floating-elements';
        document.body.appendChild(floatingContainer);

        const electricalIcons = [
            'fas fa-bolt',
            'fas fa-plug',
            'fas fa-lightbulb',
            'fas fa-battery-three-quarters',
            'fas fa-tools',
            'fas fa-hard-hat',
            'fas fa-cog'
        ];

        for (let i = 0; i < 12; i++) {
            const element = document.createElement('div');
            element.className = 'floating-element';
            element.innerHTML = `<i class="${electricalIcons[Math.floor(Math.random() * electricalIcons.length)]}"></i>`;
            
            element.style.left = Math.random() * 100 + '%';
            element.style.top = Math.random() * 100 + '%';
            element.style.animationDelay = Math.random() * 6 + 's';
            element.style.animationDuration = (4 + Math.random() * 4) + 's';
            
            floatingContainer.appendChild(element);
        }
    }

    /**
     * Configurar Intersection Observer para animaciones
     */
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        // Observer para year cards
        const yearCardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateYearCard(entry.target);
                    yearCardObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observer para feature cards
        const featureCardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        this.animateFeatureCard(entry.target);
                    }, index * 200);
                    featureCardObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observar elementos
        document.querySelectorAll('.year-card').forEach(card => {
            yearCardObserver.observe(card);
        });

        document.querySelectorAll('.feature-card').forEach(card => {
            featureCardObserver.observe(card);
        });

        this.observers.push(yearCardObserver, featureCardObserver);
    }

    /**
     * Inicializar animaciones del hero
     */
    initializeHeroAnimations() {
        const circuitComponents = document.querySelectorAll('.electrical-component');
        const energyPulses = document.querySelectorAll('.energy-pulse');

        circuitComponents.forEach((component, index) => {
            setTimeout(() => {
                component.style.transform = 'scale(1)';
                component.style.opacity = '1';
            }, index * 500);
        });

        this.startEnergyPulses();
    }

    /**
     * Configurar efectos eléctricos
     */
    setupElectricalEffects() {
        // Efecto de chispa en hover de botones
        document.querySelectorAll('.btn-primary').forEach(btn => {
            btn.addEventListener('mouseenter', (e) => {
                this.createSparkEffect(e.target);
            });
        });

        // Efecto de descarga en componentes eléctricos
        document.querySelectorAll('.electrical-component').forEach(component => {
            component.addEventListener('click', (e) => {
                this.createElectricalDischarge(e.target);
            });
        });
    }

    /**
     * Inicializar animaciones de tarjetas
     */
    initializeCardAnimations() {
        this.animateToolsFloat();
        this.animateBlueprint();
        this.animateIndustrialScene();
    }

    /**
     * Animar tarjeta de año
     */
    animateYearCard(card) {
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        card.classList.add('animate');
        
        const yearNumber = card.querySelector('.year-number');
        const subjects = card.querySelectorAll('.subject-category li');
        
        if (yearNumber) {
            setTimeout(() => {
                yearNumber.style.transform = 'scale(1.1)';
                yearNumber.style.opacity = '0.2';
            }, 300);
        }

        subjects.forEach((subject, index) => {
            setTimeout(() => {
                subject.style.transform = 'translateX(0)';
                subject.style.opacity = '1';
            }, 400 + (index * 100));
        });
    }

    /**
     * Animar tarjeta de característica
     */
    animateFeatureCard(card) {
        card.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        card.classList.add('animate');
        
        const icon = card.querySelector('.feature-icon');
        if (icon) {
            setTimeout(() => {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                setTimeout(() => {
                    icon.style.transform = 'scale(1) rotate(0deg)';
                }, 200);
            }, 300);
        }
    }

    /**
     * Iniciar pulsos de energía
     */
    startEnergyPulses() {
        const pulses = document.querySelectorAll('.energy-pulse');
        
        pulses.forEach((pulse, index) => {
            const animatePulse = () => {
                pulse.style.animation = 'none';
                pulse.offsetHeight;
                pulse.style.animation = 'energyFlow 3s linear infinite';
                pulse.style.animationDelay = (index * 1.5) + 's';
            };
            
            animatePulse();
            setInterval(animatePulse, 6000);
        });
    }

    /**
     * Crear efecto de chispa
     */
    createSparkEffect(element) {
        const spark = document.createElement('div');
        spark.style.position = 'absolute';
        spark.style.width = '4px';
        spark.style.height = '4px';
        spark.style.background = '#ffd700';
        spark.style.borderRadius = '50%';
        spark.style.pointerEvents = 'none';
        spark.style.animation = 'sparkle 0.6s ease-out forwards';
        
        const rect = element.getBoundingClientRect();
        spark.style.left = rect.left + Math.random() * rect.width + 'px';
        spark.style.top = rect.top + Math.random() * rect.height + 'px';
        spark.style.boxShadow = '0 0 10px #ffd700';
        
        document.body.appendChild(spark);
        
        setTimeout(() => {
            spark.remove();
        }, 600);
    }

    /**
     * Crear descarga eléctrica
     */
    createElectricalDischarge(element) {
        element.style.boxShadow = '0 0 30px #00bfff, 0 0 50px #00bfff';
        
        setTimeout(() => {
            element.style.boxShadow = '0 0 20px rgba(0, 191, 255, 0.3)';
        }, 200);
    }

    /**
     * Animar herramientas flotantes
     */
    animateToolsFloat() {
        const tools = document.querySelectorAll('.tool-item');
        
        tools.forEach((tool, index) => {
            tool.addEventListener('mouseenter', () => {
                tool.style.transform = 'translateY(-10px) scale(1.1) rotate(15deg)';
            });
            
            tool.addEventListener('mouseleave', () => {
                tool.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            });
        });
    }

    /**
     * Animar blueprint
     */
    animateBlueprint() {
        const blueprint = document.querySelector('.blueprint');
        if (blueprint) {
            blueprint.addEventListener('click', () => {
                blueprint.style.transform = 'scale(1.05) rotate(2deg)';
                blueprint.style.boxShadow = '0 0 40px rgba(0, 102, 255, 0.5)';
                
                setTimeout(() => {
                    blueprint.style.transform = 'scale(1) rotate(0deg)';
                    blueprint.style.boxShadow = 'none';
                }, 300);
            });
        }
    }

    /**
     * Animar escena industrial
     */
    animateIndustrialScene() {
        const building = document.querySelector('.building-outline');
        const panelLights = document.querySelector('.panel-lights');
        
        if (building) {
            setInterval(() => {
                building.style.borderColor = '#ff4444';
                setTimeout(() => {
                    building.style.borderColor = '#0066ff';
                }, 500);
            }, 3000);
        }
    }

    /**
     * Configurar scroll suave
     */
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    /**
     * Manejar redimensionamiento
     */
    handleResize() {
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach(element => {
            element.style.left = Math.random() * 100 + '%';
            element.style.top = Math.random() * 100 + '%';
        });
    }

    /**
     * Animar elementos en viewport
     */
    animateElementsInViewport() {
        const elements = document.querySelectorAll('.year-card:not(.animate), .feature-card:not(.animate)');
        
        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isVisible && !element.classList.contains('animate')) {
                if (element.classList.contains('year-card')) {
                    this.animateYearCard(element);
                } else if (element.classList.contains('feature-card')) {
                    this.animateFeatureCard(element);
                }
            }
        });
    }

    /**
     * Manejar cambio de tema
     */
    handleThemeChange(theme) {
        console.log(`🎨 Tema cambiado a: ${theme}`);
        
        const isDark = theme === 'oscuro';
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach(element => {
            element.style.opacity = isDark ? '0.15' : '0.1';
        });
    }

    /**
     * Limpiar recursos al descargar la página
     */
    cleanup() {
        this.observers.forEach(observer => {
            observer.disconnect();
        });
        
        const floatingContainer = document.querySelector('.floating-elements');
        if (floatingContainer) {
            floatingContainer.remove();
        }
        
        console.log('🧹 Recursos limpiados');
    }
}

// Estilos CSS para animaciones dinámicas
const dynamicStyles = `
    @keyframes sparkle {
        0% { 
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes electricPulse {
        0%, 100% {
            box-shadow: 0 0 20px rgba(0, 191, 255, 0.3);
        }
        50% {
            box-shadow: 0 0 40px rgba(0, 191, 255, 0.8), 0 0 60px rgba(0, 191, 255, 0.4);
        }
    }
    
    @keyframes wireGlow {
        0%, 100% {
            background-color: #0066ff;
            box-shadow: 0 0 10px rgba(0, 102, 255, 0.5);
        }
        50% {
            background-color: #00bfff;
            box-shadow: 0 0 20px rgba(0, 191, 255, 0.8);
        }
    }
    
    .year-card .subject-category li {
        transform: translateX(-20px);
        opacity: 0;
        transition: all 0.3s ease;
    }
    
    .electrical-wire {
        animation: wireGlow 2s ease-in-out infinite;
    }
    
    .electrical-component {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .electrical-component:hover {
        animation: electricPulse 1s ease-in-out infinite;
    }
`;

// Inyectar estilos dinámicos
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Inicializar la aplicación cuando el DOM esté listo
let app;

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

function initializeApp() {
    app = new InstalacionesElectricasApp();
    
    // Limpiar recursos al descargar la página
    window.addEventListener('beforeunload', () => {
        if (app && typeof app.cleanup === 'function') {
            app.cleanup();
        }
    });
}

// Funciones de utilidad adicionales
const ElectricalUtils = {
    createLightningEffect(startElement, endElement) {
        const lightning = document.createElement('div');
        lightning.className = 'lightning-bolt';
        
        const startRect = startElement.getBoundingClientRect();
        const endRect = endElement.getBoundingClientRect();
        
        const startX = startRect.left + startRect.width / 2;
        const startY = startRect.top + startRect.height / 2;
        const endX = endRect.left + endRect.width / 2;
        const endY = endRect.top + endRect.height / 2;
        
        const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
        const distance = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
        
        lightning.style.cssText = `
            position: fixed;
            left: ${startX}px;
            top: ${startY}px;
            width: ${distance}px;
            height: 2px;
            background: linear-gradient(90deg, #00bfff, #ffffff, #00bfff);
            transform-origin: 0 50%;
            transform: rotate(${angle}deg);
            z-index: 9999;
            pointer-events: none;
            animation: lightningFlash 0.3s ease-out forwards;
            box-shadow: 0 0 20px #00bfff;
        `;
        
        document.body.appendChild(lightning);
        
        setTimeout(() => {
            lightning.remove();
        }, 300);
    },

    generateCircuitPattern(container) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        canvas.style.position = 'absolute';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.opacity = '0.2';
        
        container.appendChild(canvas);
        
        ctx.strokeStyle = '#0066ff';
        ctx.lineWidth = 1;
        
        const gridSize = 30;
        for (let x = 0; x < canvas.width; x += gridSize) {
            for (let y = 0; y < canvas.height; y += gridSize) {
                if (Math.random() > 0.7) {
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x + gridSize, y);
                    ctx.stroke();
                }
                if (Math.random() > 0.7) {
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.lineTo(x, y + gridSize);
                    ctx.stroke();
                }
                if (Math.random() > 0.9) {
                    ctx.beginPath();
                    ctx.arc(x, y, 2, 0, 2 * Math.PI);
                    ctx.fillStyle = '#00bfff';
                    ctx.fill();
                }
            }
        }
    },

    animateVoltmeter(element, targetValue = 220) {
        const display = element.querySelector('.voltage-display') || element;
        let currentValue = 0;
        const increment = targetValue / 50;
        
        const animate = () => {
            currentValue += increment;
            if (currentValue >= targetValue) {
                currentValue = targetValue;
            }
            
            display.textContent = Math.round(currentValue) + 'V';
            
            if (currentValue < targetValue) {
                requestAnimationFrame(animate);
            }
        };
        
        animate();
    },

    createOverloadEffect(element) {
        element.style.animation = 'none';
        element.offsetHeight;
        
        const originalBg = element.style.background;
        const originalShadow = element.style.boxShadow;
        
        element.style.background = 'linear-gradient(45deg, #ff4444, #ff6b35)';
        element.style.boxShadow = '0 0 30px #ff4444, 0 0 60px #ff4444';
        element.style.animation = 'shake 0.5s ease-in-out 3';
        
        setTimeout(() => {
            element.style.background = originalBg;
            element.style.boxShadow = originalShadow;
            element.style.animation = '';
        }, 1500);
    }
};

// Agregar estilos adicionales para efectos especiales
const additionalStyles = `
    @keyframes lightningFlash {
        0% { opacity: 0; transform: rotate(var(--angle)) scaleX(0); }
        50% { opacity: 1; transform: rotate(var(--angle)) scaleX(1); }
        100% { opacity: 0; transform: rotate(var(--angle)) scaleX(1); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .lightning-bolt {
        filter: drop-shadow(0 0 10px #00bfff);
    }
    
    .voltage-display {
        font-family: 'Courier New', monospace;
        font-weight: bold;
        color: #00ff00;
        text-shadow: 0 0 10px #00ff00;
        background: #000;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        display: inline-block;
        border: 2px solid #333;
    }
    
    .circuit-node {
        position: relative;
    }
    
    .circuit-node::before {
        content: '';
        position: absolute;
        width: 8px;
        height: 8px;
        background: #00bfff;
        border-radius: 50%;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 15px #00bfff;
        animation: nodePulse 2s ease-in-out infinite;
    }
    
    @keyframes nodePulse {
        0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.5); opacity: 0.7; }
    }
    
    .safety-warning {
        background: linear-gradient(135deg, #ffd700, #ff6b35);
        color: #000;
        padding: 1rem;
        border-radius: 8px;
        border-left: 4px solid #ff4444;
        margin: 1rem 0;
        animation: warningPulse 2s ease-in-out infinite;
    }
    
    @keyframes warningPulse {
        0%, 100% { box-shadow: 0 0 20px rgba(255, 68, 68, 0.3); }
        50% { box-shadow: 0 0 40px rgba(255, 68, 68, 0.6); }
    }
    
    .electrical-meter {
        width: 100px;
        height: 100px;
        border: 3px solid #333;
        border-radius: 50%;
        position: relative;
        background: radial-gradient(circle, #000 60%, #333 100%);
    }
    
    .meter-needle {
        position: absolute;
        width: 2px;
        height: 40px;
        background: #ff4444;
        top: 50%;
        left: 50%;
        transform-origin: bottom;
        transform: translate(-50%, -100%) rotate(-90deg);
        transition: transform 0.5s ease;
        box-shadow: 0 0 10px #ff4444;
    }
    
    .meter-scale {
        position: absolute;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
    }
    
    .meter-scale::before {
        content: '0';
        position: absolute;
        left: 10px;
        top: 50%;
        color: #fff;
        font-size: 12px;
    }
    
    .meter-scale::after {
        content: '240V';
        position: absolute;
        right: 10px;
        top: 50%;
        color: #fff;
        font-size: 12px;
    }
`;

// Agregar los estilos adicionales al documento
const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

// Exportar para uso global si es necesario
window.ElectricalUtils = ElectricalUtils;
window.InstalacionesElectricasApp = InstalacionesElectricasApp;

// Evento personalizado para notificar que la aplicación está lista
document.dispatchEvent(new CustomEvent('electricalAppReady', {
    detail: {
        app: app,
        utils: ElectricalUtils,
        version: '1.0.0'
    }
}));

console.log('⚡ Aplicación Instalaciones Eléctricas UTU inicializada correctamente');