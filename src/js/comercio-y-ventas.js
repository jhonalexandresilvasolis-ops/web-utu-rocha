// comercio-y-ventas.js - Funcionalidad específica para la página de Comercio y Ventas

// Variables globales
let animationFrameId = null;

// Configuración de la página
const CommerceConfig = {
    particleCount: 25,
    cursorTrailLength: 10,
    animationSpeed: 0.025,
    hoverScale: 1.15,
    clickScale: 1.6
};

/**
 * Inicializa las partículas de prosperidad de fondo
 */
function initProsperityParticles() {
    const container = document.querySelector('.prosperity-particles');
    if (!container) return;
    
    const particleCount = CommerceConfig.particleCount;
    const icons = ['💼', '📊', '💰', '🤝', '📈', '🎯', '💲', '⚙️', '🏢', '⭐', '🏆', '📋', '🔑'];
    
    for (let i = 0; i < particleCount; i++) {
        createFloatingParticle(container, icons);
    }
    
    console.log(`${particleCount} partículas de prosperidad creadas`);
}

/**
 * Crea partículas flotantes de fondo
 */
function createFloatingParticle(container, icons) {
    const particle = document.createElement('div');
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    particle.textContent = icon;
    particle.className = 'prosperity-particle';
    
    const size = Math.random() * 18 + 16;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 25 + 20;
    
    particle.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: 100vh;
        font-size: ${size}px;
        opacity: ${Math.random() * 0.35 + 0.15};
        pointer-events: none;
        animation: float-up ${duration}s linear infinite;
        animation-delay: ${Math.random() * -25}s;
        filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.1));
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            // Crear nueva partícula para mantener el número constante
            createFloatingParticle(container, icons);
        }
    }, duration * 1000);
}

/**
 * Anima las tarjetas cuando entran al viewport
 */
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.business-card');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '60px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    
                    // Crear partículas de éxito comercial
                    const rect = entry.target.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    createSuccessParticles(centerX, centerY);
                    
                }, index * 250);
                
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

/**
 * Crea partículas de éxito comercial
 */
function createSuccessParticles(x, y) {
    const icons = ['💰', '📈', '⭐', '🏆', '💎', '✨'];
    const particleCount = 10;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const icon = icons[Math.floor(Math.random() * icons.length)];
        
        particle.textContent = icon;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: ${Math.random() * 10 + 18}px;
            pointer-events: none;
            z-index: 9997;
            opacity: 0.9;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 70 + Math.random() * 40;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            {
                left: x + 'px',
                top: y + 'px',
                opacity: 0.9,
                transform: 'translate(-50%, -50%) scale(0.4) rotate(0deg)'
            },
            {
                left: (x + vx * 0.9) + 'px',
                top: (y + vy * 0.9) + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(1.3) rotate(360deg)'
            }
        ], {
            duration: 1400,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * Optimiza animaciones según el viewport
 */
function optimizeAnimations() {
    const animatedElements = document.querySelectorAll(
        '.floating-business, .commercial-icon, .success-symbol, .wave'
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
 * Añade efectos interactivos a los iconos comerciales
 */
function addBusinessIconsEffects() {
    const bizIcons = document.querySelectorAll('.biz-icon');
    
    bizIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            const iconCircle = this.querySelector('.icon-circle');
            if (iconCircle) {
                // Crear pequeñas partículas alrededor del icono
                createHoverParticles(iconCircle);
            }
        });
        
        icon.addEventListener('click', function() {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Efecto de clic con partículas
            createClickEffect(centerX, centerY);
        });
    });
}

/**
 * Crea partículas al hacer hover en iconos
 */
function createHoverParticles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const icons = ['💫', '✨', '⭐'];
    const particleCount = 4;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const icon = icons[Math.floor(Math.random() * icons.length)];
        
        particle.textContent = icon;
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 12px;
            pointer-events: none;
            z-index: 9998;
            opacity: 0.8;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / particleCount) * Math.PI * 2;
        const distance = 40 + Math.random() * 20;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        particle.animate([
            {
                left: centerX + 'px',
                top: centerY + 'px',
                opacity: 0.8,
                transform: 'translate(-50%, -50%) scale(0.5)'
            },
            {
                left: endX + 'px',
                top: endY + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(1.2)'
            }
        ], {
            duration: 800,
            easing: 'ease-out'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * Crea efecto de clic
 */
function createClickEffect(x, y) {
    const colors = ['#2563eb', '#f97316', '#16a34a', '#f59e0b'];
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            box-shadow: 0 0 15px ${color};
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 60 + Math.random() * 30;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            {
                left: x + 'px',
                top: y + 'px',
                opacity: 1,
                transform: 'translate(-50%, -50%) scale(1)'
            },
            {
                left: (x + vx * 0.6) + 'px',
                top: (y + vy * 0.6) + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(0.2)'
            }
        ], {
            duration: 900,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

/**
 * Función para limpiar recursos
 */
function cleanupCommerceResources() {
    // Cancelar animación del cursor
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Limpiar partículas
    const particles = document.querySelectorAll(
        '.prosperity-particle, .cursor-particle'
    );
    particles.forEach(particle => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    });
    
    // Remover cursor personalizado
    const businessCursor = document.getElementById('business-cursor');
    if (businessCursor && businessCursor.parentNode) {
        businessCursor.parentNode.removeChild(businessCursor);
    }
}

/**
 * Maneja el redimensionado de ventana
 */
function handleResize() {
    clearTimeout(window.commerceResizeTimeout);
    window.commerceResizeTimeout = setTimeout(() => {
        // Recrear partículas de prosperidad
        const container = document.querySelector('.prosperity-particles');
        if (container) {
            container.innerHTML = '';
            initProsperityParticles();
        }
        
        // Gestionar cursor en móviles
        const businessCursor = document.getElementById('business-cursor');
        if (window.innerWidth <= 768 && businessCursor) {
            businessCursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        } else if (window.innerWidth > 768 && businessCursor) {
            businessCursor.style.display = 'block';
            document.body.style.cursor = 'none';
        }
    }, 300);
}

/**
 * Añade efectos especiales a las gráficas de barras
 */
function animateGrowthCharts() {
    const charts = document.querySelectorAll('.growth-chart');
    
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bars = entry.target.querySelectorAll('.chart-bar');
                bars.forEach((bar, index) => {
                    setTimeout(() => {
                        bar.style.animationPlayState = 'running';
                        bar.style.transform = 'scaleY(1)';
                    }, index * 150);
                });
                
                chartObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    charts.forEach(chart => {
        const bars = chart.querySelectorAll('.chart-bar');
        bars.forEach(bar => {
            bar.style.transform = 'scaleY(0)';
            bar.style.transformOrigin = 'bottom';
            bar.style.transition = 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        });
        
        chartObserver.observe(chart);
    });
}

/**
 * Función principal de inicialización
 */
function initializeCommercePage() {
    try {
        console.log('Inicializando página de comercio y ventas...');
        
        // Crear efectos visuales
        initProsperityParticles();
        
        // Configurar animaciones
        animateCardsOnScroll();
        optimizeAnimations();
        animateGrowthCharts();
        
        // Añadir efectos interactivos
        addBusinessIconsEffects();
        
        // Event listeners
        window.addEventListener('beforeunload', cleanupCommerceResources);
        window.addEventListener('resize', handleResize);
        
        console.log('Página de comercio y ventas inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando página de comercio y ventas:', error);
    }
}

// Inicialización cuando el DOM esté listo
// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa efectos centralizados de cursor y partículas comerciales
    if (window.ParticulasCursorUTU) {
        ParticulasCursorUTU.init('comercio');
    }
    
    // Otras inicializaciones propias de la página
    setTimeout(initializeCommercePage, 400);
});

// Reinicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initializeCommercePage, 400);
    });
} else {
    setTimeout(initializeCommercePage, 400);
}

// Exponer funciones para debug/testing
if (typeof window !== 'undefined') {
    window.commercePageUtils = {
        recreateParticles: initProsperityParticles,
        cleanup: cleanupCommerceResources,
        createSuccess: createSuccessParticles,
        animateCharts: animateGrowthCharts
    };
}