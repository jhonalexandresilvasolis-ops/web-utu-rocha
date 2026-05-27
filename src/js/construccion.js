// construccion.js - Funcionalidad específica para la página de Construcción y Mantenimiento

// Variables globales
let animationFrameId = null;

// Configuración de la página
const ConstructionConfig = {
    particleCount: 25,
    cursorTrailLength: 6,
    animationSpeed: 0.015,
    hoverScale: 1.15,
    clickScale: 1.4
};

/**
 * Inicializa las partículas de progreso de fondo
 */
function initProgressParticles() {
    const container = document.querySelector('.progress-particles');
    if (!container) return;
    
    const particleCount = ConstructionConfig.particleCount;
    const icons = ['🔨', '⚙️', '🔧', '📐', '🧱', '🏗️', '🚧', '⛑️', '📊', '⚡'];
    
    for (let i = 0; i < particleCount; i++) {
        createConstructionParticle(container, icons);
    }
    
    console.log(`${particleCount} partículas de construcción creadas`);
}

/**
 * Crea partículas flotantes de construcción
 */
function createConstructionParticle(container, icons) {
    const particle = document.createElement('div');
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    particle.textContent = icon;
    particle.className = 'construction-particle';
    
    const size = Math.random() * 18 + 12;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 25 + 20;
    
    particle.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: 100vh;
        font-size: ${size}px;
        opacity: ${Math.random() * 0.3 + 0.15};
        pointer-events: none;
        animation: construct-float ${duration}s linear infinite;
        animation-delay: ${Math.random() * -25}s;
        filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.2));
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            // Crear nueva partícula para mantener el número constante
            createConstructionParticle(container, icons);
        }
    }, duration * 1000);
}

/**
 * Anima las tarjetas cuando entran al viewport
 */
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.construction-card');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '40px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    
                    // Crear efecto de construcción
                    const rect = entry.target.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    createBuildingEffect(centerX, centerY);
                    
                }, index * 300);
                
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

/**
 * Crea efecto de construcción
 */
function createBuildingEffect(x, y) {
    const tools = ['🔨', '⚙️', '🔧', '📐', '🛠️', '⚡', '🔩'];
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const tool = tools[Math.floor(Math.random() * tools.length)];
        
        particle.textContent = tool;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: ${Math.random() * 12 + 14}px;
            pointer-events: none;
            z-index: 9996;
            opacity: 0.8;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 50 + Math.random() * 40;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            {
                left: x + 'px',
                top: y + 'px',
                opacity: 0.8,
                transform: 'translate(-50%, -50%) scale(0.3) rotate(0deg)'
            },
            {
                left: (x + vx * 0.7) + 'px',
                top: (y + vy * 0.7) + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(1.5) rotate(360deg)'
            }
        ], {
            duration: 1500,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * Añade efectos interactivos a las características
 */
function addFeatureInteractions() {
    const features = document.querySelectorAll('.feature-item');
    
    features.forEach(feature => {
        feature.addEventListener('mouseenter', function() {
            // Crear partículas en hover
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width * 0.8;
            const y = rect.top + rect.height / 2;
            
            createFeatureSparkle(x, y);
        });
        
        feature.addEventListener('click', function() {
            // Efecto de validación al hacer click
            createValidationEffect(this);
        });
    });
}

/**
 * Crea destellos en las características
 */
function createFeatureSparkle(x, y) {
    const sparkles = ['⚡', '✨', '🌟', '💫'];
    const sparkle = document.createElement('div');
    const icon = sparkles[Math.floor(Math.random() * sparkles.length)];
    
    sparkle.textContent = icon;
    sparkle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: 14px;
        pointer-events: none;
        z-index: 9995;
        opacity: 0.9;
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(sparkle);
    
    sparkle.animate([
        {
            opacity: 0.9,
            transform: 'translate(-50%, -50%) scale(0.5)'
        },
        {
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(1.2) translateY(-20px)'
        }
    ], {
        duration: 800,
        easing: 'ease-out'
    }).onfinish = () => {
        sparkle.remove();
    };
}

/**
 * Crea efecto de validación
 */
function createValidationEffect(element) {
    const checkmark = document.createElement('div');
    checkmark.textContent = '✓';
    checkmark.style.cssText = `
        position: absolute;
        right: 10px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 18px;
        color: #059669;
        font-weight: bold;
        opacity: 0;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.appendChild(checkmark);
    
    checkmark.animate([
        { opacity: 0, transform: 'translateY(-50%) scale(0.3)' },
        { opacity: 1, transform: 'translateY(-50%) scale(1.2)' },
        { opacity: 1, transform: 'translateY(-50%) scale(1)' },
        { opacity: 0, transform: 'translateY(-50%) scale(0.8)' }
    ], {
        duration: 2000,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }).onfinish = () => {
        checkmark.remove();
    };
}

/**
 * Optimiza animaciones según el viewport
 */
function optimizeAnimations() {
    const animatedElements = document.querySelectorAll(
        '.floating-tool, .construction-material, .engineering-symbol, .line'
    );
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const element = entry.target;
            if (entry.isIntersecting) {
                element.style.animationPlayState = 'running';
            } else {
                element.style.animationPlayState = 'paused';
            }
        });
    }, { rootMargin: '150px' });
    
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
}

/**
 * Añade efectos de construcción progresiva
 */
function addProgressiveConstruction() {
    const buildingStack = document.querySelector('.building-stack');
    if (!buildingStack) return;
    
    const buildings = buildingStack.querySelectorAll('.building');
    
    // Animación secuencial de construcción
    buildings.forEach((building, index) => {
        building.style.opacity = '0';
        building.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            building.animate([
                { opacity: 0, transform: 'translateY(20px) scale(0.8)' },
                { opacity: 1, transform: 'translateY(0) scale(1.05)' },
                { opacity: 1, transform: 'translateY(0) scale(1)' }
            ], {
                duration: 800,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fill: 'forwards'
            });
        }, index * 400 + 1000);
    });
}

/**
 * Gestiona efectos de hover en iconos de construcción
 */
function addConstructionIconEffects() {
    const icons = document.querySelectorAll('.const-icon');
    
    icons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            // Crear herramientas flotantes alrededor del icono
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            createToolOrbit(centerX, centerY);
        });
    });
}

/**
 * Crea órbita de herramientas
 */
function createToolOrbit(x, y) {
    const tools = ['🔧', '🔨', '📐'];
    const orbitRadius = 40;
    
    tools.forEach((tool, index) => {
        const particle = document.createElement('div');
        particle.textContent = tool;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: 16px;
            pointer-events: none;
            z-index: 9994;
            opacity: 0.8;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        const angle = (index / tools.length) * Math.PI * 2;
        const orbitX = x + Math.cos(angle) * orbitRadius;
        const orbitY = y + Math.sin(angle) * orbitRadius;
        
        particle.animate([
            {
                left: x + 'px',
                top: y + 'px',
                opacity: 0
            },
            {
                left: orbitX + 'px',
                top: orbitY + 'px',
                opacity: 0.8,
                transform: 'translate(-50%, -50%) rotate(180deg)'
            },
            {
                left: x + 'px',
                top: y + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) rotate(360deg)'
            }
        ], {
            duration: 1200,
            easing: 'ease-in-out'
        }).onfinish = () => {
            particle.remove();
        };
    });
}

/**
 * Función para limpiar recursos
 */
function cleanupConstructionResources() {
    // Cancelar animación del cursor
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Limpiar partículas
    const particles = document.querySelectorAll(
        '.construction-particle, .cursor-particle'
    );
    particles.forEach(particle => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    });
    
    // Remover cursor personalizado
    const constructionCursor = document.getElementById('construction-cursor');
    if (constructionCursor && constructionCursor.parentNode) {
        constructionCursor.parentNode.removeChild(constructionCursor);
    }
}

/**
 * Maneja el redimensionado de ventana
 */
function handleResize() {
    clearTimeout(window.constructionResizeTimeout);
    window.constructionResizeTimeout = setTimeout(() => {
        // Recrear partículas de progreso
        const container = document.querySelector('.progress-particles');
        if (container) {
            container.innerHTML = '';
            initProgressParticles();
        }
        
        // Gestionar cursor en móviles
        const constructionCursor = document.getElementById('construction-cursor');
        if (window.innerWidth <= 768 && constructionCursor) {
            constructionCursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        } else if (window.innerWidth > 768 && constructionCursor) {
            constructionCursor.style.display = 'block';
            document.body.style.cursor = 'none';
        }
    }, 300);
}

/**
 * Añade animación CSS para float-construction
 */
function addConstructionAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes construct-float {
            0% {
                transform: translateY(0px) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            50% {
                opacity: 0.2;
                transform: translateY(-50vh) rotate(180deg);
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @media (prefers-reduced-motion: reduce) {
            .construction-particle {
                display: none;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Función principal de inicialización
 */
function initializeConstructionPage() {
    try {
        console.log('Inicializando página de construcción...');
        
        // Añadir animaciones CSS
        addConstructionAnimations();
        
        // Crear efectos visuales
        initProgressParticles();
        
        // Configurar animaciones
        animateCardsOnScroll();
        optimizeAnimations();
        
        // Efectos interactivos
        addFeatureInteractions();
        addConstructionIconEffects();
        addProgressiveConstruction();
        
        // Event listeners
        window.addEventListener('beforeunload', cleanupConstructionResources);
        window.addEventListener('resize', handleResize);
        
        console.log('Página de construcción inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando página de construcción:', error);
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa efectos centralizados de cursor y partículas de construcción
    if (window.ParticulasCursorUTU) {
        ParticulasCursorUTU.init('construccion');
    }
    
    // Inicializar efectos específicos de construcción
    setTimeout(initializeConstructionPage, 400);
});

// Reinicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initializeConstructionPage, 400);
    });
} else {
    setTimeout(initializeConstructionPage, 400);
}

// Exponer funciones para debug/testing
if (typeof window !== 'undefined') {
    window.constructionPageUtils = {
        recreateParticles: initProgressParticles,
        cleanup: cleanupConstructionResources,
        createBuildEffect: createBuildingEffect,
        addProgressAnimation: addProgressiveConstruction
    };
}