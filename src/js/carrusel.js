// Elementos del DOM
const carrusel = document.getElementById('carrusel');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicatorsContainer = document.getElementById('indicators');

let currentIndex = 0;
const slides = carrusel.children;
const totalSlides = slides.length;

// Variables para soporte táctil
let startX = 0;
let currentX = 0;
let isDragging = false;
let startTime = 0;
let initialTransform = 0;

// FUNCIÓN CRÍTICA: Obtener ancho exacto del contenedor
function getContainerWidth() {
    const track = document.querySelector('.carrusel-track');
    if (!track) return window.innerWidth;
    
    // Usar getBoundingClientRect para obtener el ancho exacto
    const rect = track.getBoundingClientRect();
    return rect.width;
}

function createCarruselStatusRegion() {
    if (!document.getElementById('carrusel-status')) {
        const statusRegion = document.createElement('div');
        statusRegion.id = 'carrusel-status';
        statusRegion.setAttribute('aria-live', 'polite');
        statusRegion.setAttribute('aria-atomic', 'true');
        statusRegion.className = 'sr-only';
        statusRegion.style.cssText = `
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            padding: 0 !important;
            margin: -1px !important;
            overflow: hidden !important;
            clip: rect(0, 0, 0, 0) !important;
            white-space: nowrap !important;
            border: 0 !important;
        `;
        document.body.appendChild(statusRegion);
    }
    return document.getElementById('carrusel-status');
}

// Crear indicadores mejorados
function createIndicators() {
  for (let i = 0; i < totalSlides; i++) {
    const indicator = document.createElement('button');
    indicator.classList.add('carrusel-indicator');
    indicator.setAttribute('aria-label', `Ir a slide ${i + 1} de ${totalSlides}`);
    indicator.setAttribute('role', 'tab');
    indicator.setAttribute('tabindex', i === 0 ? '0' : '-1');
    if (i === 0) indicator.classList.add('active');
    
    // Mejorar accesibilidad
    indicator.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(i);
    });
    
    // Soporte táctil mejorado
    indicator.addEventListener('touchstart', (e) => {
      e.preventDefault();
      indicator.style.transform = 'scale(0.9)';
    });
    
    indicator.addEventListener('touchend', (e) => {
      e.preventDefault();
      indicator.style.transform = '';
      goToSlide(i);
    });
    
    indicatorsContainer.appendChild(indicator);
  }
}

// FUNCIÓN CRÍTICA CORREGIDA: Actualizar carrusel con cálculos precisos
function updateCarrusel() {
    const slideWidth = getContainerWidth();
    
    // CRÍTICO: Usar el ancho exacto del contenedor para el cálculo
    const translateValue = -currentIndex * slideWidth;
    carrusel.style.transform = `translateX(${translateValue}px)`;

    // Actualizar estado de botones
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === totalSlides - 1;
    
    // Actualizar aria-pressed para botones
    prevBtn.setAttribute('aria-pressed', 'false');
    nextBtn.setAttribute('aria-pressed', 'false');

    // Actualizar indicadores
    const indicators = document.querySelectorAll('.carrusel-indicator');
    indicators.forEach((ind, i) => {
        ind.classList.toggle('active', i === currentIndex);
        ind.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
        ind.setAttribute('tabindex', i === currentIndex ? '0' : '-1');
    });

    // Anuncios para lectores de pantalla
    const statusRegion = createCarruselStatusRegion();
    const currentSlide = slides[currentIndex];
    const cardTitle = currentSlide.querySelector('h3')?.textContent || '';
    
    setTimeout(() => {
        statusRegion.textContent = `${cardTitle}. Slide ${currentIndex + 1} de ${totalSlides}`;
    }, 100);
    
    // Actualizar aria-label de los botones
    prevBtn.setAttribute('aria-label', 
        `Ver propuesta educativa anterior (${currentIndex + 1} de ${totalSlides})`
    );
    nextBtn.setAttribute('aria-label', 
        `Ver propuesta educativa siguiente (${currentIndex + 1} de ${totalSlides})`
    );
}

// Ir a una diapositiva específica
function goToSlide(index) {
  if (index < 0 || index >= totalSlides) return;
  currentIndex = index;
  updateCarrusel();
  
  // Enfocar el indicador activo si se navega por teclado
  if (document.activeElement.classList.contains('carrusel-indicator')) {
    const activeIndicator = document.querySelector('.carrusel-indicator.active');
    activeIndicator?.focus();
  }
}

// SOPORTE TÁCTIL MEJORADO - CORREGIDO PARA RESPONSIVE
function handleTouchStart(e) {
  startX = e.touches[0].clientX;
  currentX = startX;
  isDragging = true;
  startTime = Date.now();
  
  // Guardar la transformación inicial
  const currentTransform = carrusel.style.transform;
  const translateMatch = currentTransform.match(/translateX\((-?\d+(?:\.\d+)?)px\)/);
  initialTransform = translateMatch ? parseFloat(translateMatch[1]) : 0;
  
  // Quitar transición durante el arrastre
  carrusel.style.transition = 'none';
}

function handleTouchMove(e) {
  if (!isDragging) return;
  
  currentX = e.touches[0].clientX;
  const diffX = currentX - startX;
  
  // CRÍTICO: Usar el ancho exacto para los cálculos
  const slideWidth = getContainerWidth();
  
  // Crear efecto de arrastre visual con límites
  const maxTranslate = 0;
  const minTranslate = -(totalSlides - 1) * slideWidth;
  
  let translateX = initialTransform + diffX;
  
  // Aplicar resistencia en los extremos
  if (translateX > maxTranslate) {
    translateX = maxTranslate + (translateX - maxTranslate) * 0.3;
  } else if (translateX < minTranslate) {
    translateX = minTranslate + (translateX - minTranslate) * 0.3;
  }
  
  carrusel.style.transform = `translateX(${translateX}px)`;
  
  // Prevenir scroll vertical accidental
  if (Math.abs(diffX) > 10) {
    e.preventDefault();
  }
}

function handleTouchEnd(e) {
  if (!isDragging) return;
  isDragging = false;
  
  const diffX = currentX - startX;
  const diffTime = Date.now() - startTime;
  
  // CRÍTICO: Usar el ancho exacto del contenedor
  const slideWidth = getContainerWidth();
  
  // Restaurar transición
  carrusel.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
  
  // Determinar si debe cambiar de slide con cálculos mejorados
  const threshold = slideWidth * 0.2; // 20% del ancho para mayor sensibilidad
  const velocity = Math.abs(diffX) / diffTime;
  
  let newIndex = currentIndex;
  
  // Lógica mejorada para cambio de slide
  if (Math.abs(diffX) > threshold || velocity > 0.3) {
    if (diffX > 0 && currentIndex > 0) {
      // Deslizar hacia la derecha (anterior)
      newIndex = currentIndex - 1;
    } else if (diffX < 0 && currentIndex < totalSlides - 1) {
      // Deslizar hacia la izquierda (siguiente)
      newIndex = currentIndex + 1;
    }
  }
  
  // Ir al slide calculado
  goToSlide(newIndex);
}

// Detectar si es dispositivo táctil
function isTouchDevice() {
  return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// Eventos de botones
prevBtn.addEventListener('click', () => {
  prevBtn.setAttribute('aria-pressed', 'true');
  setTimeout(() => prevBtn.setAttribute('aria-pressed', 'false'), 150);
  goToSlide(currentIndex - 1);
});

nextBtn.addEventListener('click', () => {
  nextBtn.setAttribute('aria-pressed', 'true');
  setTimeout(() => nextBtn.setAttribute('aria-pressed', 'false'), 150);
  goToSlide(currentIndex + 1);
});

// Soporte completo de teclado
document.addEventListener('keydown', (e) => {
  // Solo actuar si el carrusel o sus elementos tienen el foco
  const focusedElement = document.activeElement;
  const isCarruselFocused = carrusel.contains(focusedElement) || 
                           focusedElement.classList.contains('carrusel-btn') ||
                           focusedElement.classList.contains('carrusel-indicator');
  
  if (!isCarruselFocused) return;
  
  switch(e.key) {
    case 'ArrowLeft':
      e.preventDefault();
      goToSlide(currentIndex - 1);
      break;
    case 'ArrowRight':
      e.preventDefault();
      goToSlide(currentIndex + 1);
      break;
    case 'Home':
      e.preventDefault();
      goToSlide(0);
      break;
    case 'End':
      e.preventDefault();
      goToSlide(totalSlides - 1);
      break;
    case 'Tab':
      // Permitir navegación normal por TAB
      break;
  }
});

// Navegación por indicadores con teclado
indicatorsContainer.addEventListener('keydown', (e) => {
  const indicators = Array.from(document.querySelectorAll('.carrusel-indicator'));
  const currentIndicator = document.activeElement;
  const currentIndicatorIndex = indicators.indexOf(currentIndicator);
  
  switch(e.key) {
    case 'ArrowLeft':
    case 'ArrowUp':
      e.preventDefault();
      const prevIndex = currentIndicatorIndex > 0 ? currentIndicatorIndex - 1 : indicators.length - 1;
      indicators[prevIndex].focus();
      goToSlide(prevIndex);
      break;
    case 'ArrowRight':
    case 'ArrowDown':
      e.preventDefault();
      const nextIndex = currentIndicatorIndex < indicators.length - 1 ? currentIndicatorIndex + 1 : 0;
      indicators[nextIndex].focus();
      goToSlide(nextIndex);
      break;
  }
});

// FUNCIÓN CRÍTICA: Ajustar al redimensionar con debounce mejorado
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    // Recalcular y actualizar posición sin transición
    carrusel.style.transition = 'none';
    updateCarrusel();
    
    // Restaurar transición después de un frame
    requestAnimationFrame(() => {
      carrusel.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  }, 100);
});

// Función para manejar cambios de orientación en móvil
window.addEventListener('orientationchange', () => {
  setTimeout(() => {
    carrusel.style.transition = 'none';
    updateCarrusel();
    
    requestAnimationFrame(() => {
      carrusel.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
    });
  }, 100);
});

// Pausar/reanudar en visibilidad
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    updateCarrusel();
  }
});

// FUNCIÓN DE INICIALIZACIÓN MEJORADA
function initializeCarrusel() {
  // Asegurar que todas las slides tengan el tamaño correcto
  Array.from(slides).forEach(slide => {
    slide.style.minWidth = '100%';
    slide.style.width = '100%';
    slide.style.flexShrink = '0';
  });
  
  // Configurar el contenedor de slides
  carrusel.style.display = 'flex';
  carrusel.style.width = '100%';
  
  createCarruselStatusRegion();
  createIndicators();
  updateCarrusel();
  
  // Agregar eventos táctiles solo en dispositivos táctiles
  if (isTouchDevice()) {
    const track = document.querySelector('.carrusel-track');
    if (track) {
      // Usar passive: false solo donde sea necesario
      track.addEventListener('touchstart', handleTouchStart, { passive: false });
      track.addEventListener('touchmove', handleTouchMove, { passive: false });
      track.addEventListener('touchend', handleTouchEnd, { passive: true });
      
      // Prevenir el comportamiento de zoom en doble tap
      track.addEventListener('touchend', (e) => {
        e.preventDefault();
      });
      
      // Prevenir el scroll horizontal del navegador
      track.addEventListener('touchmove', (e) => {
        if (isDragging) {
          e.preventDefault();
        }
      }, { passive: false });
    }
  }
  
  // Mejorar accesibilidad del carrusel
  carrusel.setAttribute('tabindex', '0');
  carrusel.setAttribute('role', 'region');
  carrusel.setAttribute('aria-label', 'Carrusel de propuestas educativas');
  
  // Configurar ARIA para indicadores
  if (indicatorsContainer) {
    indicatorsContainer.setAttribute('role', 'tablist');
    indicatorsContainer.setAttribute('aria-label', 'Navegación del carrusel');
  }
}

// FUNCIÓN PARA DEBUGGING (puedes removerla en producción)
function debugCarruselSizes() {
  const track = document.querySelector('.carrusel-track');
  const container = document.querySelector('.carrusel-container');
  
  console.log('Debug Carrusel Sizes:');
  console.log('Track width:', track ? track.getBoundingClientRect().width : 'N/A');
  console.log('Container width:', container ? container.getBoundingClientRect().width : 'N/A');
  console.log('Window width:', window.innerWidth);
  console.log('Current index:', currentIndex);
  console.log('Total slides:', totalSlides);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initializeCarrusel);

// Reinicializar si hay cambios dinámicos en el DOM
const observer = new MutationObserver(() => {
  if (slides.length !== totalSlides) {
    // Si cambia el número de slides, reinicializar
    location.reload(); // Solución simple para cambios dinámicos
  }
});

// Observar cambios en el carrusel
if (carrusel) {
  observer.observe(carrusel, { childList: true });
}