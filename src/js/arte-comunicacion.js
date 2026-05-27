// Arte & Comunicación - JavaScript Interactions

(function() {
  'use strict';

  // Variables globales
  let isScrolling = false;
  let animationFrame = null;

  // Inicialización cuando el DOM esté listo
  document.addEventListener('DOMContentLoaded', function() {
    initScrollAnimations();
    initParallaxEffects();
    initCardAnimations();
    initGalleryInteractions();
    // Inicializa efectos centralizados de cursor y partículas
    if (window.ParticulasCursorUTU) {
      ParticulasCursorUTU.init('arte');
    }
  });

  

  /**
   * Animaciones de entrada en scroll
   */
  function initScrollAnimations() {
    const cards = document.querySelectorAll('.program-card');
    
    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = parseFloat(entry.target.dataset.delay || 0);
          
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, delay * 1000);
          
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    cards.forEach(card => observer.observe(card));
  }

  /**
   * Efectos de parallax suaves
   */
  function initParallaxEffects() {
    const shapes = document.querySelectorAll('.shape');
    const paintSplashes = document.querySelectorAll('.paint-splash');
    
    function updateParallax() {
      if (isScrolling) return;
      
      isScrolling = true;
      
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
      
      animationFrame = requestAnimationFrame(() => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        shapes.forEach((shape, index) => {
          const speed = 0.2 + (index * 0.1);
          shape.style.transform = `translateY(${rate * speed}px) rotate(${scrolled * 0.02}deg)`;
        });
        
        paintSplashes.forEach((splash, index) => {
          const speed = 0.15 + (index * 0.05);
          splash.style.transform = `translateY(${rate * speed}px)`;
        });
        
        isScrolling = false;
      });
    }
    
    window.addEventListener('scroll', updateParallax, { passive: true });
  }

  /**
   * Animaciones interactivas de las tarjetas
   */
  function initCardAnimations() {
    const cards = document.querySelectorAll('.program-card');
    
    cards.forEach(card => {
      const cardIcon = card.querySelector('.card-icon');
      const cardDecoration = card.querySelector('.card-decoration');
      
      card.addEventListener('mouseenter', function() {
        // Animación del icono
        if (cardIcon) {
          cardIcon.style.transform = 'scale(1.1) rotateZ(5deg)';
          cardIcon.style.transition = 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        }
        
        // Animación de la decoración
        if (cardDecoration) {
          cardDecoration.style.transform = 'scale(1.5)';
          cardDecoration.style.opacity = '0.2';
        }
      });
      
      card.addEventListener('mouseleave', function() {
        if (cardIcon) {
          cardIcon.style.transform = 'scale(1) rotateZ(0deg)';
        }
        
        if (cardDecoration) {
          cardDecoration.style.transform = 'scale(1)';
          cardDecoration.style.opacity = '0.1';
        }
      });
      
      // Efecto de inclinación 3D
      card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
      });
      
      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
      });
    });
  }

  /**
   * Interacciones de la galería virtual
   */
  function initGalleryInteractions() {
    const gallery = document.querySelector('.virtual-gallery');
    const frames = document.querySelectorAll('.gallery-frame');
    
    if (!gallery) return;
    
    // Efecto de parallax con el mouse
    gallery.addEventListener('mousemove', function(e) {
      const rect = gallery.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / centerY * -2;
      const rotateY = (x - centerX) / centerX * 2;
      
      gallery.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    gallery.addEventListener('mouseleave', function() {
      gallery.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    });
    
    // Animación individual de frames
    frames.forEach((frame, index) => {
      frame.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
        this.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1.05)';
      });
      
      frame.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
        // Restaurar transformación original
        const originalTransforms = [
          'rotateY(-5deg) rotateX(2deg)',
          'rotateY(2deg) rotateX(-3deg)',
          'rotateY(8deg) rotateX(1deg)'
        ];
        this.style.transform = originalTransforms[index] || 'rotateY(0deg) rotateX(0deg)';
      });
    });
  }

  /**
   * Efectos adicionales de scroll
   */
  function initScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
      const scrollTop = window.pageYOffset;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = scrollTop / documentHeight;
      
      // Actualizar colores de fondo sutilmente
      const hue = scrollPercent * 20; // Variación de 20 grados de hue
      document.documentElement.style.setProperty('--scroll-hue', hue);
      
      ticking = false;
    }
    
    function requestTick() {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    }
    
    window.addEventListener('scroll', requestTick, { passive: true });
  }

  // Inicializar efectos de scroll
  initScrollEffects();

  /**
   * Efectos de resize responsivo
   */
  window.addEventListener('resize', debounce(() => {
    // Recalcular posiciones de partículas y efectos
    const particles = document.querySelectorAll('.creative-particles > div');
    particles.forEach(particle => {
      if (parseFloat(particle.style.left) > window.innerWidth) {
        particle.style.left = `${Math.random() * window.innerWidth}px`;
      }
    });
  }, 250));

  /**
   * Función de debounce para optimizar eventos
   */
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

})();