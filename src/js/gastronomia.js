// gastronomia.js - Funcionalidad específica para la página de Gastronomía

// Variables globales
let animationFrameId = null;

// Configuración de la página gastronómica
const CulinaryConfig = {
    particleCount: 25,
    cursorTrailLength: 6,
    animationSpeed: 0.025,
    hoverScale: 1.15,
    clickScale: 1.4,
    steamParticles: 15
};

function initAromaParticles() {
    const container = document.querySelector('.aroma-particles');
    if (!container) return;
    
    const particleCount = CulinaryConfig.particleCount;
    const culinaryIcons = ['🍅', '🧄', '🥕', '🧅', '🌿','🔪', '🥄', '🍳', '✨', '🌟', '💫', '⭐'];
for (let i = 0; i < particleCount; i++) {
    createFloatingAromaParticle(container, culinaryIcons);
}

console.log(`${particleCount} partículas aromáticas creadas`);
}
function createFloatingAromaParticle(container, icons) {
const particle = document.createElement('div');
const icon = icons[Math.floor(Math.random() * icons.length)];
particle.textContent = icon;
particle.className = 'aroma-particle';

const size = Math.random() * 18 + 12;
const startX = Math.random() * window.innerWidth;
const duration = Math.random() * 25 + 20;

particle.style.cssText = `
    position: absolute;
    left: ${startX}px;
    top: 100vh;
    font-size: ${size}px;
    opacity: ${Math.random() * 0.4 + 0.1};
    pointer-events: none;
    animation: float-up ${duration}s linear infinite;
    animation-delay: ${Math.random() * -25}s;
    filter: drop-shadow(0 2px 8px rgba(255, 112, 67, 0.15));
`;

container.appendChild(particle);

setTimeout(() => {
    if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
        createFloatingAromaParticle(container, icons);
    }
}, duration * 1000);
}
function animateCardsOnScroll() {
const cards = document.querySelectorAll('.culinary-card');
const observerOptions = {
threshold: 0.15,
rootMargin: '50px'
};
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate-in');
                
                const rect = entry.target.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                createCookingCelebration(centerX, centerY);
                
            }, index * 250);
            
            cardObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

cards.forEach(card => {
    cardObserver.observe(card);
});
}
function createCookingCelebration(x, y) {
const cookingIcons = ['🔥', '✨', '⭐', '🌟', '💫', '🍅', '👨‍🍳'];
const particleCount = 10;
for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const icon = cookingIcons[Math.floor(Math.random() * cookingIcons.length)];
    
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
            transform: 'translate(-50%, -50%) scale(0.5) rotate(0deg)'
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
function initCardSteamEffects() {
const cards = document.querySelectorAll('.culinary-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        createSteamEffect(card);
    });
});
}
function createSteamEffect(card) {
const steamCount = CulinaryConfig.steamParticles;
const rect = card.getBoundingClientRect();
for (let i = 0; i < steamCount; i++) {
    const steam = document.createElement('div');
    const startX = rect.left + Math.random() * rect.width;
    const startY = rect.bottom - 20;
    
    steam.style.cssText = `
        position: fixed;
        left: ${startX}px;
        top: ${startY}px;
        width: 3px;
        height: ${Math.random() * 15 + 10}px;
        background: linear-gradient(to top, 
            rgba(255, 255, 255, 0.6), 
            rgba(255, 255, 255, 0.2),
            transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
    `;
    
    document.body.appendChild(steam);
    
    const drift = (Math.random() - 0.5) * 30;
    const riseHeight = 40 + Math.random() * 30;
    
    steam.animate([
        {
            opacity: 0.7,
            transform: 'translateY(0px) scale(1)'
        },
        {
            opacity: 0,
            transform: `translateY(-${riseHeight}px) translateX(${drift}px) scale(0.3)`
        }
    ], {
        duration: 1500 + Math.random() * 1000,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }).onfinish = () => {
        steam.remove();
    };
}
}
function initCulinaryCursorEffects() {
const cursor = document.getElementById('culinary-cursor');
if (!cursor) return;
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let lastSpiceTime = 0;

function updateCursorPosition(e) {
    cursorX = e.clientX;
    cursorY = e.clientY;
    
    const now = Date.now();
    if (now - lastSpiceTime > 150) {
        createSpiceParticle(cursorX, cursorY);
        lastSpiceTime = now;
    }
}

function createSpiceParticle(x, y) {
    const spices = ['🧄', '🌿', '🧅', '🔥', '✨'];
    const spice = spices[Math.floor(Math.random() * spices.length)];
    
    const particle = document.createElement('div');
    particle.textContent = spice;
    particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        font-size: ${Math.random() * 6 + 10}px;
        pointer-events: none;
        z-index: 9998;
        opacity: 0.7;
        transform: translate(-50%, -50%);
        filter: drop-shadow(0 2px 8px rgba(255, 112, 67, 0.3));
    `;
    
    document.body.appendChild(particle);
    
    const drift = (Math.random() - 0.5) * 40;
    const fall = Math.random() * 20 + 10;
    
    particle.animate([
        {
            opacity: 0.7,
            transform: 'translate(-50%, -50%) scale(1) rotate(0deg)'
        },
        {
            opacity: 0,
            transform: `translate(-50%, -50%) translateX(${drift}px) translateY(${fall}px) scale(0.3) rotate(180deg)`
        }
    ], {
        duration: 1000 + Math.random() * 500,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }).onfinish = () => {
        particle.remove();
    };
}

document.addEventListener('mousemove', updateCursorPosition);

const interactiveElements = document.querySelectorAll('a, button, .culinary-card, .culi-icon');

interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
    });
    
    element.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
    });
    
    element.addEventListener('mousedown', () => {
        cursor.classList.add('click');
    });
    
    element.addEventListener('mouseup', () => {
        cursor.classList.remove('click');
    });
});
}
function optimizeAnimations() {
const animatedElements = document.querySelectorAll(
'.floating-ingredient, .kitchen-utensil, .culinary-symbol, .wave, .chef-hat, .cooking-flame'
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
function initCulinaryIconAnimations() {
const icons = document.querySelectorAll('.culi-icon');
icons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        const iconCircle = icon.querySelector('.icon-circle');
        if (iconCircle) {
            const rect = iconCircle.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const ingredients = ['🍅', '🧄', '🥕', '🌿'];
            for (let i = 0; i < 4; i++) {
                const ingredient = document.createElement('div');
                ingredient.textContent = ingredients[i % ingredients.length];
                ingredient.style.cssText = `
                    position: fixed;
                    left: ${centerX}px;
                    top: ${centerY}px;
                    font-size: 12px;
                    pointer-events: none;
                    z-index: 1001;
                    opacity: 0.8;
                    transform: translate(-50%, -50%);
                `;
                
                document.body.appendChild(ingredient);
                
                const angle = (i / 4) * Math.PI * 2;
                const distance = 30;
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                
                ingredient.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(0.5)',
                        opacity: 0.8
                    },
                    {
                        transform: `translate(-50%, -50%) translateX(${x}px) translateY(${y}px) scale(1)`,
                        opacity: 0
                    }
                ], {
                    duration: 800,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                }).onfinish = () => {
                    ingredient.remove();
                };
            }
        }
    });
});
}
function cleanupCulinaryResources() {
if (animationFrameId) {
cancelAnimationFrame(animationFrameId);
}
const particles = document.querySelectorAll(
    '.aroma-particle, .cursor-particle, .steam-particle'
);
particles.forEach(particle => {
    if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
    }
});

const culinaryCursor = document.getElementById('culinary-cursor');
if (culinaryCursor && culinaryCursor.parentNode) {
    culinaryCursor.parentNode.removeChild(culinaryCursor);
}

console.log('Recursos culinarios limpiados');
}
function handleResize() {
clearTimeout(window.culinaryResizeTimeout);
window.culinaryResizeTimeout = setTimeout(() => {
const container = document.querySelector('.aroma-particles');
if (container) {
container.innerHTML = '';
initAromaParticles();
}
    const culinaryCursor = document.getElementById('culinary-cursor');
    if (window.innerWidth <= 768 && culinaryCursor) {
        culinaryCursor.style.display = 'none';
        document.body.style.cursor = 'auto';
    } else if (window.innerWidth > 768 && culinaryCursor) {
        culinaryCursor.style.display = 'block';
        document.body.style.cursor = 'none';
    }
    
    console.log('Página culinaria redimensionada');
}, 300);
}
function initCulinarySoundEffects() {
const cards = document.querySelectorAll('.culinary-card');
cards.forEach(card => {
    card.addEventListener('click', () => {
        createSizzleEffect(card);
    });
});
}
function createSizzleEffect(element) {
const rect = element.getBoundingClientRect();
const sizzleCount = 8;
for (let i = 0; i < sizzleCount; i++) {
    const spark = document.createElement('div');
    const x = rect.left + Math.random() * rect.width;
    const y = rect.top + Math.random() * rect.height;
    
    spark.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        background: radial-gradient(circle, #ffd54f, #ff7043);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1002;
        box-shadow: 0 0 10px #ffd54f;
    `;
    
    document.body.appendChild(spark);
    
    const angle = Math.random() * Math.PI * 2;
    const distance = 30 + Math.random() * 20;
    const vx = Math.cos(angle) * distance;
    const vy = Math.sin(angle) * distance;
    
    spark.animate([
        {
            transform: 'scale(1)',
            opacity: 1
        },
        {
            transform: `scale(0.3) translateX(${vx}px) translateY(${vy}px)`,
            opacity: 0
        }
    ], {
        duration: 600 + Math.random() * 400,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
    }).onfinish = () => {
        spark.remove();
    };
}
}
function initIngredientAnimations() {
const ingredients = document.querySelectorAll('.floating-ingredient');
ingredients.forEach((ingredient, index) => {
    ingredient.style.animationDelay = `${index * -2}s`;
    ingredient.style.animationDuration = `${8 + Math.random() * 4}s`;
    
    ingredient.addEventListener('mouseenter', () => {
        ingredient.style.transform = 'scale(1.3)';
        ingredient.style.filter = 'drop-shadow(0 5px 15px rgba(255, 112, 67, 0.4))';
    });
    
    ingredient.addEventListener('mouseleave', () => {
        ingredient.style.transform = 'scale(1)';
        ingredient.style.filter = 'drop-shadow(0 3px 10px rgba(211, 47, 47, 0.1))';
    });
});
}
function initializeCulinaryPage() {
try {
console.log('Inicializando página de gastronomía...');
    initAromaParticles();
    animateCardsOnScroll();
    initCardSteamEffects();
    initCulinaryCursorEffects();
    optimizeAnimations();
    initCulinaryIconAnimations();
    initCulinarySoundEffects();
    initIngredientAnimations();
    
    window.addEventListener('beforeunload', cleanupCulinaryResources);
    window.addEventListener('resize', handleResize);
    
    console.log('Página de gastronomía inicializada correctamente');
    
} catch (error) {
    console.error('Error inicializando página de gastronomía:', error);
}
}
document.addEventListener('DOMContentLoaded', function() {
if (window.ParticulasCursorUTU) {
window.ParticulasCursorUTU.init('gastronomia');
}
setTimeout(initializeCulinaryPage, 400);
});
if (document.readyState === 'loading') {
document.addEventListener('DOMContentLoaded', function() {
setTimeout(initializeCulinaryPage, 400);
});
} else {
setTimeout(initializeCulinaryPage, 400);
}
if (typeof window !== 'undefined') {
window.culinaryPageUtils = {
recreateParticles: initAromaParticles,
cleanup: cleanupCulinaryResources,
createSteam: createSteamEffect,
createCelebration: createCookingCelebration,
createSizzle: createSizzleEffect
};
}