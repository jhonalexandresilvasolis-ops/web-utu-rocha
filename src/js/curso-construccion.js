// Variables globales
let animationFrameId;
let isAnimating = false;
let observers = [];

// Configuración de animaciones
const ANIMATION_CONFIG = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
  cardAnimationDelay: 200,
  celebrationParticles: 30
};

// Inicialización del sitio
document.addEventListener('DOMContentLoaded', function() {
  initializePage();
  setupAnimations();
  setupEventListeners();
  createFloatingElements();
});

// Función principal de inicialización
function initializePage() {
  console.log('Inicializando página de Construcción BTP...');
  
  // Verificar que todos los elementos necesarios están presentes
  const requiredElements = [
    '#main-content',
    '.hero',
    '.anos-section',
    '.caracteristicas-section',
    '.cta-section'
  ];
  
  const missingElements = requiredElements.filter(selector => !document.querySelector(selector));
  
  if (missingElements.length > 0) {
    console.warn('Elementos faltantes:', missingElements);
  }
  
  // Inicializar elementos específicos
  initializeCards();
  initializeHeroAnimation();
  
  console.log('Página inicializada correctamente');
}

// Inicializar tarjetas
function initializeCards() {
  const cards = document.querySelectorAll('.ano-card, .caracteristica-card');
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 100}ms`;
  });
}

// Inicializar animación del hero
function initializeHeroAnimation() {
  const heroIcon = document.querySelector('.hero-icon');
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroStats = document.querySelectorAll('.stat-item');
  
  // Animación de entrada escalonada
  setTimeout(() => {
    if (heroIcon) heroIcon.style.opacity = '1';
  }, 300);
  
  setTimeout(() => {
    if (heroTitle) heroTitle.style.opacity = '1';
  }, 600);
  
  setTimeout(() => {
    if (heroSubtitle) heroSubtitle.style.opacity = '1';
  }, 900);
  
  heroStats.forEach((stat, index) => {
    setTimeout(() => {
      stat.style.opacity = '1';
      stat.style.transform = 'translateY(0)';
    }, 1200 + (index * 150));
  });
}

// Configurar animaciones principales
function setupAnimations() {
  setupScrollAnimations();
  setupParallaxEffects();
  setupCardHoverEffects();
}

// Configurar animaciones de scroll
function setupScrollAnimations() {
  // Configurar Intersection Observer para elementos animados
  const observerOptions = {
    threshold: ANIMATION_CONFIG.threshold,
    rootMargin: ANIMATION_CONFIG.rootMargin
  };
  
  // Observer para tarjetas de años
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animateCardContent(entry.target);
      }
    });
  }, observerOptions);
  
  // Observar tarjetas
  const anoCards = document.querySelectorAll('.ano-card');
  const caracteristicaCards = document.querySelectorAll('.caracteristica-card');
  
  [...anoCards, ...caracteristicaCards].forEach(card => {
    cardObserver.observe(card);
  });
  
  observers.push(cardObserver);
  
  // Observer para elementos con animación de contador
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters(entry.target);
      }
    });
  }, observerOptions);
  
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    statsObserver.observe(stat);
  });
  
  observers.push(statsObserver);
}

// Animar contenido de tarjetas
function animateCardContent(card) {
  const elements = card.querySelectorAll('.materias-section, .caracteristica-icon, h3, p, li');
  
  elements.forEach((element, index) => {
    setTimeout(() => {
      element.style.opacity = '1';
      element.style.transform = 'translateX(0)';
    }, index * 50);
  });
}

// Animar contadores
function animateCounters(element) {
  const target = parseInt(element.textContent);
  const duration = 2000;
  const steps = 60;
  const stepValue = target / steps;
  const stepDuration = duration / steps;
  let current = 0;
  
  const counter = setInterval(() => {
    current += stepValue;
    if (current >= target) {
      element.textContent = target + (element.textContent.includes('+') ? '+' : '') + 
                            (element.textContent.includes('%') ? '%' : '');
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '') + 
                            (element.textContent.includes('%') ? '%' : '');
    }
  }, stepDuration);
}

// Configurar efectos parallax
function setupParallaxEffects() {
  let ticking = false;
  
  function updateParallax() {
    const scrollY = window.pageYOffset;
    
    // Parallax solo para elementos flotantes
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
      const speed = 0.5 + (index * 0.1);
      const yPos = scrollY * speed;
      element.style.transform = `translateY(${yPos}px) rotate(${scrollY * 0.1}deg)`;
    });
    
    // Eliminada la animación parallax problemática del hero
    // La sección hero ahora permanece en su posición normal
    
    ticking = false;
  }
  
  function requestTick() {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }
  
  window.addEventListener('scroll', requestTick, { passive: true });
}

// Configurar efectos hover para tarjetas
function setupCardHoverEffects() {
  const cards = document.querySelectorAll('.ano-card, .caracteristica-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
      createHoverParticles(this);
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Crear partículas en hover
function createHoverParticles(element) {
  const rect = element.getBoundingClientRect();
  const particleCount = 5;
  
  for (let i = 0; i < particleCount; i++) {
    setTimeout(() => {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: fixed;
        width: 4px;
        height: 4px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        left: ${rect.left + Math.random() * rect.width}px;
        top: ${rect.top + Math.random() * rect.height}px;
        opacity: 0.7;
        transition: all 1s ease-out;
      `;
      
      document.body.appendChild(particle);
      
      // Animar partícula
      requestAnimationFrame(() => {
        particle.style.transform = `translateY(-50px) scale(0)`;
        particle.style.opacity = '0';
      });
      
      // Remover después de la animación
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 1000);
    }, i * 100);
  }
}

// Configurar event listeners
function setupEventListeners() {
  setupCTAButton();
  setupKeyboardNavigation();
  setupWindowEvents();
}

// Configurar botón CTA
function setupCTAButton() {
  const ctaButton = document.getElementById('cta-button');
  
  if (ctaButton) {
    ctaButton.addEventListener('click', function() {
      createCelebrationEffect();
      
      // Simular acción (en producción sería un formulario real)
      this.innerHTML = '<i class="fas fa-check"></i> ¡Solicitud Enviada!';
      this.style.background = 'var(--success-color)';
      
      setTimeout(() => {
        this.innerHTML = '<i class="fas fa-hammer"></i> Solicitar Información';
        this.style.background = 'var(--gradient-primary)';
      }, 3000);
    });
    
    // Efecto ripple
    ctaButton.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
      `;
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  }
}

// Configurar navegación por teclado
function setupKeyboardNavigation() {
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-navigation');
    }
  });
  
  document.addEventListener('click', function() {
    document.body.classList.remove('keyboard-navigation');
  });
}

// Configurar eventos de ventana
function setupWindowEvents() {
  let resizeTimeout;
  
  window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      handleWindowResize();
    }, 250);
  });
  
  window.addEventListener('beforeunload', function() {
    cleanupResources();
  });
}

// Manejar redimensionamiento de ventana
function handleWindowResize() {
  // Recalcular posiciones de elementos flotantes
  const floatingElements = document.querySelectorAll('.floating-element');
  floatingElements.forEach(element => {
    element.style.left = Math.random() * 100 + '%';
  });
  
  // Reconfigurar observers si es necesario
  if (window.innerWidth < 768) {
    // Ajustes para móviles
    ANIMATION_CONFIG.threshold = 0.05;
  } else {
    ANIMATION_CONFIG.threshold = 0.1;
  }
}

// Crear elementos flotantes adicionales
function createFloatingElements() {
  const floatingBg = document.querySelector('.floating-background');
  if (!floatingBg) return;
  
  const constructionIcons = ['⚡', '🔧', '📏', '🗠️', '🎯', '⚙️', '📐', '🔩'];
  
  // Crear elementos adicionales
  for (let i = 0; i < 4; i++) {
    const element = document.createElement('div');
    element.className = 'floating-element';
    element.textContent = constructionIcons[Math.floor(Math.random() * constructionIcons.length)];
    element.style.left = Math.random() * 100 + '%';
    element.style.animationDelay = Math.random() * 20 + 's';
    element.style.animationDuration = (20 + Math.random() * 15) + 's';
    floatingBg.appendChild(element);
  }
}

// Crear efecto de celebración
function createCelebrationEffect() {
  const colors = ['var(--primary-color)', 'var(--accent-color)', 'var(--success-color)'];
  const particles = [];
  
  for (let i = 0; i < ANIMATION_CONFIG.celebrationParticles; i++) {
    const particle = document.createElement('div');
    particle.style.cssText = `
      position: fixed;
      width: 8px;
      height: 8px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: 50%;
      pointer-events: none;
      z-index: 10000;
      left: 50%;
      top: 50%;
      opacity: 1;
    `;
    
    document.body.appendChild(particle);
    particles.push(particle);
    
    // Animar partícula
    const angle = (Math.PI * 2 * i) / ANIMATION_CONFIG.celebrationParticles;
    const velocity = 100 + Math.random() * 100;
    const gravity = 0.5;
    
    let x = 0, y = 0, vx = Math.cos(angle) * velocity, vy = Math.sin(angle) * velocity;
    
    const animateParticle = () => {
      x += vx * 0.02;
      y += vy * 0.02;
      vy += gravity;
      
      particle.style.transform = `translate(${x}px, ${y}px)`;
      particle.style.opacity = Math.max(0, 1 - Math.abs(y) / 300);
      
      if (particle.style.opacity > 0 && y < 500) {
        requestAnimationFrame(animateParticle);
      } else {
        particle.remove();
      }
    };
    
    setTimeout(animateParticle, Math.random() * 500);
  }
  
  // Limpiar partículas después de un tiempo
  setTimeout(() => {
    particles.forEach(particle => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    });
  }, 3000);
}

// Limpiar recursos
function cleanupResources() {
  // Limpiar observers
  observers.forEach(observer => {
    observer.disconnect();
  });
  observers = [];
  
  // Cancelar frames de animación
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  
  console.log('Recursos limpiados');
}

// Función de utilidad para optimización
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Función de utilidad para throttle
function throttle(func, limit) {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Agregar estilos CSS para animaciones adicionales
const additionalStyles = `
  .hero-icon, .hero-title, .hero-subtitle {
    opacity: 0;
    transition: opacity 0.8s ease;
  }
  
  .stat-item {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.6s ease;
  }
  
  .materias-section, .caracteristica-icon, .caracteristica-card h3, .caracteristica-card p {
    opacity: 0;
    transform: translateX(-20px);
    transition: all 0.4s ease;
  }
  
  @keyframes ripple {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .keyboard-navigation *:focus {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
`;

// Inyectar estilos adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);

// Exportar funciones principales para uso externo si es necesario
window.ConstruccionBTP = {
  init: initializePage,
  cleanup: cleanupResources,
  celebrate: createCelebrationEffect
};

console.log('Script de Construcción BTP cargado correctamente');