// educacion-media-basica.js - Funcionalidad específica para la página de Educación Media Básica

// Variables globales
let animationFrameId = null;

// Configuración de la página
const EducationConfig = {
    particleCount: 30,
    cursorTrailLength: 8,
    animationSpeed: 0.02,
    hoverScale: 1.2,
    clickScale: 1.5
};

/**
 * Inicializa las partículas de inspiración de fondo
 */
function initInspirationParticles() {
    const container = document.querySelector('.inspiration-particles');
    if (!container) return;
    
    const particleCount = EducationConfig.particleCount;
    const icons = ['📚', '✏️', '📝', '🎒', '📐', '🔬', '💡', '🎓', '🌍', '⚛️'];
    
    for (let i = 0; i < particleCount; i++) {
        createFloatingParticle(container, icons);
    }
    
    console.log(`${particleCount} partículas de inspiración creadas`);
}

/**
 * Crea partículas flotantes de fondo
 */
function createFloatingParticle(container, icons) {
    const particle = document.createElement('div');
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    particle.textContent = icon;
    particle.className = 'inspiration-particle';
    
    const size = Math.random() * 20 + 15;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 20 + 15;
    
    particle.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: 100vh;
        font-size: ${size}px;
        opacity: ${Math.random() * 0.4 + 0.1};
        pointer-events: none;
        animation: float-up ${duration}s linear infinite;
        animation-delay: ${Math.random() * -20}s;
        filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1));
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
    const cards = document.querySelectorAll('.educational-card');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '50px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    
                    // Crear partículas de celebración
                    const rect = entry.target.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    createCelebrationParticles(centerX, centerY);
                    
                }, index * 200);
                
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    cards.forEach(card => {
        cardObserver.observe(card);
    });
}

/**
 * Crea partículas de celebración
 */
function createCelebrationParticles(x, y) {
    const icons = ['⭐', '✨', '🌟', '💫'];
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const icon = icons[Math.floor(Math.random() * icons.length)];
        
        particle.textContent = icon;
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            font-size: ${Math.random() * 8 + 16}px;
            pointer-events: none;
            z-index: 9997;
            opacity: 0.9;
            transform: translate(-50%, -50%);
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
                opacity: 0.9,
                transform: 'translate(-50%, -50%) scale(0.5) rotate(0deg)'
            },
            {
                left: (x + vx * 0.8) + 'px',
                top: (y + vy * 0.8) + 'px',
                opacity: 0,
                transform: 'translate(-50%, -50%) scale(1.2) rotate(360deg)'
            }
        ], {
            duration: 1200,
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
        '.floating-book, .school-supply, .knowledge-symbol, .wave'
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
    }, { rootMargin: '100px' });
    
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
}

/**
 * Función para limpiar recursos
 */
function cleanupEducationalResources() {
    // Cancelar animación del cursor
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Limpiar partículas
    const particles = document.querySelectorAll(
        '.inspiration-particle, .cursor-particle'
    );
    particles.forEach(particle => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    });
    
    // Remover cursor personalizado
    const educationalCursor = document.getElementById('educational-cursor');
    if (educationalCursor && educationalCursor.parentNode) {
        educationalCursor.parentNode.removeChild(educationalCursor);
    }
    
    // Remover botón personalizado
    const eduThemeButton = document.querySelector('.educational-theme-button');
    if (eduThemeButton && eduThemeButton.parentNode) {
        eduThemeButton.parentNode.removeChild(eduThemeButton);
    }
}

/**
 * Maneja el redimensionado de ventana
 */
function handleResize() {
    clearTimeout(window.educationalResizeTimeout);
    window.educationalResizeTimeout = setTimeout(() => {
        // Recrear partículas de inspiración
        const container = document.querySelector('.inspiration-particles');
        if (container) {
            container.innerHTML = '';
            initInspirationParticles();
        }
        
        // Gestionar cursor en móviles
        const educationalCursor = document.getElementById('educational-cursor');
        if (window.innerWidth <= 768 && educationalCursor) {
            educationalCursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        } else if (window.innerWidth > 768 && educationalCursor) {
            educationalCursor.style.display = 'block';
            document.body.style.cursor = 'none';
        }
    }, 250);
}

/**
 * Función principal de inicialización
 */
function initializeEducationalPage() {
    try {
        console.log('Inicializando página educativa...');
        
        // Crear efectos visuales
        initInspirationParticles();
        
        // Configurar animaciones
        animateCardsOnScroll();
        optimizeAnimations();
        
        // Event listeners
        window.addEventListener('beforeunload', cleanupEducationalResources);
        window.addEventListener('resize', handleResize);
        
        console.log('Página educativa inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando página educativa:', error);
    }
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
  // Inicializa efectos centralizados de cursor y partículas educativas
  if (window.ParticulasCursorUTU) {
    ParticulasCursorUTU.init('educacion');
  }
  
  // Otras inicializaciones propias de la página pueden ir aquí
});

// Reinicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initializeEducationalPage, 300);
    });
} else {
    setTimeout(initializeEducationalPage, 300);
}

// Exponer funciones para debug/testing
if (typeof window !== 'undefined') {
    window.educationalPageUtils = {
        recreateParticles: initInspirationParticles,
        cleanup: cleanupEducationalResources,
        createCelebration: createCelebrationParticles
    };
}