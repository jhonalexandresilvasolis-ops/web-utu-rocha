// turismo.js - Funcionalidad específica para la página de Turismo

// Variables globales
let animationFrameId = null;
let explorationParticles = [];

// Configuración de la página
const TourismConfig = {
    particleCount: 25,
    cursorTrailLength: 10,
    animationSpeed: 0.025,
    hoverScale: 1.3,
    clickScale: 1.6
};

/**
 * Inicializa las partículas de exploración de fondo
 */
function initExplorationParticles() {
    const container = document.querySelector('.exploration-particles');
    if (!container) return;
    
    const particleCount = TourismConfig.particleCount;
    const travelIcons = ['✈️', '🗺️', '🧳', '📸', '🏔️', '🏖️', '🧭', '🎒', '🌍', '🏛️'];
    
    for (let i = 0; i < particleCount; i++) {
        createExplorationParticle(container, travelIcons);
    }
    
    console.log(`${particleCount} partículas de exploración creadas`);
}

/**
 * Crea partículas flotantes de exploración
 */
function createExplorationParticle(container, icons) {
    const particle = document.createElement('div');
    const icon = icons[Math.floor(Math.random() * icons.length)];
    
    particle.textContent = icon;
    particle.className = 'exploration-particle';
    
    const size = Math.random() * 25 + 18;
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 25 + 18;
    
    particle.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: 100vh;
        font-size: ${size}px;
        opacity: ${Math.random() * 0.5 + 0.15};
        pointer-events: none;
        animation: float-up ${duration}s linear infinite;
        animation-delay: ${Math.random() * -25}s;
        filter: drop-shadow(0 3px 10px rgba(14, 165, 233, 0.15));
        z-index: -1;
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
            // Crear nueva partícula para mantener el número constante
            createExplorationParticle(container, icons);
        }
    }, duration * 1000);
}

/**
 * Anima las tarjetas cuando entran al viewport
 */
function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.tourism-card');
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '50px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animate-in');
                    
                    // Crear partículas de celebración turística
                    const rect = entry.target.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    createTourismCelebrationParticles(centerX, centerY);
                    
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
 * Crea partículas de celebración turística
 */
function createTourismCelebrationParticles(x, y) {
    const travelIcons = ['🌟', '✨', '🎉', '🗺️', '✈️', '🧳', '📸'];
    const particleCount = 12;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const icon = travelIcons[Math.floor(Math.random() * travelIcons.length)];
        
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
            filter: drop-shadow(0 2px 8px rgba(14, 165, 233, 0.3));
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
                transform: 'translate(-50%, -50%) scale(0.6) rotate(0deg)'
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
 * Configura efectos interactivos para iconos de turismo
 */
function setupTourismIconInteractions() {
    const tourismIcons = document.querySelectorAll('.tourism-icon');
    
    tourismIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            const destination = icon.getAttribute('data-destination');
            createDestinationEffect(icon, destination);
        });
        
        icon.addEventListener('click', () => {
            const rect = icon.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            createTourismCelebrationParticles(centerX, centerY);
        });
    });
}

/**
 * Crea efectos específicos por destino turístico
 */
function createDestinationEffect(iconElement, destination) {
    const rect = iconElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const destinationEffects = {
        'aventura': ['⛰️', '🏔️', '🥾'],
        'cultural': ['🏛️', '🎭', '📜'],
        'ecoturismo': ['🌿', '🦋', '🌳'],
        'gastronomico': ['🍽️', '🥘', '🍷']
    };
    
    const icons = destinationEffects[destination] || ['✨'];
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            const randomIcon = icons[Math.floor(Math.random() * icons.length)];
            
            particle.textContent = randomIcon;
            particle.style.cssText = `
                position: fixed;
                left: ${centerX + (Math.random() - 0.5) * 60}px;
                top: ${centerY + (Math.random() - 0.5) * 60}px;
                font-size: ${Math.random() * 8 + 16}px;
                pointer-events: none;
                z-index: 9998;
                opacity: 0.8;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(particle);
            
            particle.animate([
                {
                    opacity: 0.8,
                    transform: 'translate(-50%, -50%) scale(0.5)'
                },
                {
                    opacity: 0,
                    transform: 'translate(-50%, -50%) scale(1.2) translateY(-30px)'
                }
            ], {
                duration: 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                particle.remove();
            };
        }, i * 100);
    }
}

/**
 * Optimiza animaciones según el viewport
 */
function optimizeTourismAnimations() {
    const animatedElements = document.querySelectorAll(
        '.floating-plane, .travel-element, .destination-symbol, .wave'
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
 * Crea efecto de mapas interactivos
 */
function createInteractiveMapEffect() {
    const mapElements = document.querySelectorAll('.compass-map');
    
    mapElements.forEach(map => {
        map.addEventListener('mouseenter', () => {
            // Crear ondas de exploración
            const rect = map.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            for (let i = 0; i < 3; i++) {
                setTimeout(() => {
                    const wave = document.createElement('div');
                    wave.style.cssText = `
                        position: fixed;
                        left: ${centerX}px;
                        top: ${centerY}px;
                        width: 10px;
                        height: 10px;
                        border: 2px solid rgba(14, 165, 233, 0.6);
                        border-radius: 50%;
                        pointer-events: none;
                        z-index: 9996;
                        transform: translate(-50%, -50%);
                    `;
                    
                    document.body.appendChild(wave);
                    
                    wave.animate([
                        {
                            width: '10px',
                            height: '10px',
                            opacity: 0.8
                        },
                        {
                            width: '80px',
                            height: '80px',
                            opacity: 0
                        }
                    ], {
                        duration: 1200,
                        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }).onfinish = () => {
                        wave.remove();
                    };
                }, i * 200);
            }
        });
    });
}

/**
 * Función para limpiar recursos
 */
function cleanupTourismResources() {
    // Cancelar animación del cursor
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Limpiar partículas
    const particles = document.querySelectorAll(
        '.exploration-particle, .cursor-particle'
    );
    particles.forEach(particle => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    });
    
    // Remover cursor personalizado
    const tourismCursor = document.getElementById('tourism-cursor');
    if (tourismCursor && tourismCursor.parentNode) {
        tourismCursor.parentNode.removeChild(tourismCursor);
    }
    
    // Limpiar arrays
    explorationParticles = [];
    
    console.log('Recursos de turismo limpiados');
}

/**
 * Maneja el redimensionado de ventana
 */
function handleTourismResize() {
    clearTimeout(window.tourismResizeTimeout);
    window.tourismResizeTimeout = setTimeout(() => {
        // Recrear partículas de exploración
        const container = document.querySelector('.exploration-particles');
        if (container) {
            container.innerHTML = '';
            initExplorationParticles();
        }
        
        // Gestionar cursor en móviles
        const tourismCursor = document.getElementById('tourism-cursor');
        if (window.innerWidth <= 768 && tourismCursor) {
            tourismCursor.style.display = 'none';
            document.body.style.cursor = 'auto';
        } else if (window.innerWidth > 768 && tourismCursor) {
            tourismCursor.style.display = 'block';
            document.body.style.cursor = 'none';
        }
    }, 300);
}

/**
 * Configura el scroll parallax para elementos turísticos
 */
function setupTourismParallax() {
    const parallaxElements = document.querySelectorAll(
        '.floating-plane, .travel-element, .destination-symbol'
    );
    
    let ticking = false;
    
    function updateParallax() {
        const scrollTop = window.pageYOffset;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.1 + (index % 3) * 0.05;
            const yPos = -(scrollTop * speed);
            element.style.transform += ` translateY(${yPos}px)`;
        });
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

/**
 * Función principal de inicialización
 */
function initializeTourismPage() {
    try {
        console.log('Inicializando página de turismo...');
        
        // Crear efectos visuales
        initExplorationParticles();
        
        // Configurar animaciones
        animateCardsOnScroll();
        optimizeTourismAnimations();
        
        // Configurar interacciones
        setupTourismIconInteractions();
        createInteractiveMapEffect();
        
        // Configurar parallax
        setupTourismParallax();
        
        // Event listeners
        window.addEventListener('beforeunload', cleanupTourismResources);
        window.addEventListener('resize', handleTourismResize);
        
        console.log('Página de turismo inicializada correctamente');
        
    } catch (error) {
        console.error('Error inicializando página de turismo:', error);
    }
}

/**
 * Crea efectos especiales para el Call to Action
 */
function setupCTAEffects() {
    const ctaButton = document.querySelector('.btn-primary-action');
    const ctaSection = document.querySelector('.tourism-cta');
    
    if (ctaButton) {
        ctaButton.addEventListener('mouseenter', () => {
            // Crear partículas de aventura alrededor del botón
            const rect = ctaButton.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const adventureIcons = ['🗺️', '✈️', '🧳', '🌍', '🏔️'];
            
            for (let i = 0; i < 8; i++) {
                setTimeout(() => {
                    const particle = document.createElement('div');
                    const icon = adventureIcons[Math.floor(Math.random() * adventureIcons.length)];
                    
                    particle.textContent = icon;
                    particle.style.cssText = `
                        position: fixed;
                        left: ${centerX + (Math.random() - 0.5) * 100}px;
                        top: ${centerY + (Math.random() - 0.5) * 60}px;
                        font-size: ${Math.random() * 6 + 14}px;
                        pointer-events: none;
                        z-index: 9998;
                        opacity: 0.8;
                        transform: translate(-50%, -50%);
                    `;
                    
                    document.body.appendChild(particle);
                    
                    particle.animate([
                        {
                            opacity: 0.8,
                            transform: 'translate(-50%, -50%) scale(0.5) rotate(0deg)'
                        },
                        {
                            opacity: 0,
                            transform: 'translate(-50%, -50%) scale(1) rotate(360deg) translateY(-40px)'
                        }
                    ], {
                        duration: 1500,
                        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                    }).onfinish = () => {
                        particle.remove();
                    };
                }, i * 80);
            }
        });
    }
    
    // Efecto de ondas en el CTA section
    if (ctaSection) {
        const ctaObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        createCTAWaveEffect(entry.target);
                    }, 500);
                    ctaObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        ctaObserver.observe(ctaSection);
    }
}

/**
 * Crea efecto de ondas para el CTA
 */
function createCTAWaveEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const wave = document.createElement('div');
            wave.style.cssText = `
                position: fixed;
                left: ${centerX}px;
                top: ${centerY}px;
                width: 20px;
                height: 20px;
                border: 3px solid rgba(249, 115, 22, 0.4);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9995;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(wave);
            
            wave.animate([
                {
                    width: '20px',
                    height: '20px',
                    opacity: 0.6
                },
                {
                    width: '200px',
                    height: '200px',
                    opacity: 0
                }
            ], {
                duration: 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                wave.remove();
            };
        }, i * 300);
    }
}

/**
 * Agrega animación CSS personalizada para float-up
 */
function addCustomAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-up {
            0% {
                transform: translateY(0) translateX(0) rotate(0deg);
                opacity: var(--start-opacity, 0.3);
            }
            10% {
                opacity: var(--mid-opacity, 0.6);
            }
            90% {
                opacity: var(--mid-opacity, 0.6);
            }
            100% {
                transform: translateY(-100vh) translateX(var(--drift, 0px)) rotate(360deg);
                opacity: 0;
            }
        }
        
        .exploration-particle {
            --start-opacity: ${Math.random() * 0.4 + 0.2};
            --mid-opacity: ${Math.random() * 0.3 + 0.4};
            --drift: ${(Math.random() - 0.5) * 200}px;
        }
        
        /* Efectos hover mejorados para tarjetas */
        .tourism-card:hover .compass-needle {
            animation-duration: 1s !important;
        }
        
        .tourism-card:hover .marker {
            animation-duration: 1s !important;
            transform: scale(1.2);
        }
        
        .tourism-card:hover .floating-camera {
            animation-duration: 1.5s !important;
            filter: drop-shadow(0 4px 15px rgba(249, 115, 22, 0.4));
        }
    `;
    document.head.appendChild(style);
}

/**
 * Configura efectos de sonido visual (sin audio real)
 */
function setupVisualSoundEffects() {
    const interactiveElements = document.querySelectorAll(
        '.btn-tourism, .btn-primary-action, .tourism-icon'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX;
            const y = e.clientY;
            
            // Crear efecto de "onda sonora" visual
            const soundWave = document.createElement('div');
            soundWave.style.cssText = `
                position: fixed;
                left: ${x}px;
                top: ${y}px;
                width: 10px;
                height: 10px;
                border: 2px solid rgba(14, 165, 233, 0.8);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transform: translate(-50%, -50%);
            `;
            
            document.body.appendChild(soundWave);
            
            soundWave.animate([
                {
                    width: '10px',
                    height: '10px',
                    opacity: 0.8,
                    borderWidth: '2px'
                },
                {
                    width: '60px',
                    height: '60px',
                    opacity: 0,
                    borderWidth: '1px'
                }
            ], {
                duration: 400,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => {
                soundWave.remove();
            };
        });
    });
}

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa efectos centralizados de cursor y partículas turísticas
    if (window.ParticulasCursorUTU) {
        // Para turismo podríamos usar 'aventura' o crear una nueva categoría
        // Por ahora usaremos los efectos educativos como base
        ParticulasCursorUTU.init('educacion');
    }
    
    // Agregar animaciones personalizadas
    setTimeout(() => {
        addCustomAnimations();
        setupCTAEffects();
        setupVisualSoundEffects();
    }, 100);
});

// Reinicializar si el DOM ya está cargado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initializeTourismPage, 400);
    });
} else {
    setTimeout(initializeTourismPage, 400);
}

// Exponer funciones para debug/testing
if (typeof window !== 'undefined') {
    window.tourismPageUtils = {
        recreateParticles: initExplorationParticles,
        cleanup: cleanupTourismResources,
        createCelebration: createTourismCelebrationParticles,
        setupEffects: setupCTAEffects
    };
}