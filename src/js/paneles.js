/**
 * paneles.js - Versión corregida con altura dinámica
 * - Corrige el posicionamiento absoluto de paneles
 * - Implementa altura dinámica del contenedor
 * - Mantiene animaciones fluidas
 */

(function () {
  // Estado interno
  let state = {
    initialized: false,
    contenedor: null,
    botones: [],
    paneles: [],
    zonaContenido: null,
    statusRegion: null,
    currentPanel: 0,
    isAnimating: false
  };

  // Crea región aria-live para anuncios
  function ensureStatusRegion() {
    if (state.statusRegion) return state.statusRegion;
    let status = document.getElementById('panel-status');
    if (!status) {
      status = document.createElement('div');
      status.id = 'panel-status';
      status.className = 'sr-only';
      status.setAttribute('aria-live', 'assertive');
      status.setAttribute('aria-atomic', 'true');
      document.body.appendChild(status);
    }
    state.statusRegion = status;
    return status;
  }

  // Mide la altura natural del contenido de un panel
  function medirAlturaPanel(panel) {
    // Crear un clon temporal para medir
    const medidor = panel.cloneNode(true);
    medidor.className = panel.className + ' measure-height';
    medidor.style.position = 'static';
    medidor.style.visibility = 'hidden';
    medidor.style.opacity = '0';
    medidor.style.pointerEvents = 'none';
    medidor.style.zIndex = '-1';
    medidor.style.height = 'auto';
    medidor.style.minHeight = 'auto';
    
    // Insertar en el DOM temporalmente para medir
    state.zonaContenido.appendChild(medidor);
    const altura = medidor.offsetHeight;
    state.zonaContenido.removeChild(medidor);
    
    return Math.max(altura, 300); // Altura mínima de 300px
  }

  // Ajustar altura del contenedor dinámicamente
  function ajustarAlturaContenedor(panelActivo) {
    if (!state.zonaContenido || !panelActivo) return;
    
    const alturaDeseada = medirAlturaPanel(panelActivo);
    const alturaActual = state.zonaContenido.offsetHeight;
    
    // Solo ajustar si hay diferencia significativa
    if (Math.abs(alturaDeseada - alturaActual) > 10) {
      state.zonaContenido.style.height = alturaDeseada + 'px';
    }
  }

  // Agregar contenido sr-only al panel para lectores de pantalla
  function agregarContenidoSrOnly(panel) {
    let srOnlyContent = panel.querySelector('.sr-only-content');
    
    if (!srOnlyContent) {
      srOnlyContent = document.createElement('div');
      srOnlyContent.className = 'sr-only sr-only-content';
      panel.appendChild(srOnlyContent);
    }

    const titulo = panel.querySelector('h2')?.textContent?.replace(/[📚🧪🏫📞]/g, '').trim() || '';
    const parrafos = Array.from(panel.querySelectorAll('p')).map(p => p.textContent?.trim() || '');
    const listas = Array.from(panel.querySelectorAll('li')).map(li => li.textContent?.trim() || '');
    
    let contenido = `Contenido del panel: ${titulo}. `;
    if (parrafos.length > 0) {
      contenido += parrafos.join('. ') + '. ';
    }
    if (listas.length > 0) {
      contenido += 'Elementos: ' + listas.join(', ') + '. ';
    }

    srOnlyContent.textContent = contenido;
    return srOnlyContent;
  }

  // Función principal corregida para mostrar panel con altura dinámica
  function mostrarPanelIndex(indice) {
    if (!state.initialized) {
      init();
      if (!state.paneles || !state.paneles.length) return;
    }

    // Validar índice
    if (indice < 0 || indice >= state.paneles.length) return;

    // Prevenir cambios durante animación
    if (state.isAnimating) return;

    const panelAnterior = state.currentPanel;
    
    // Si es el mismo panel, no hacer nada
    if (panelAnterior === indice) return;

    state.isAnimating = true;
    state.currentPanel = indice;

    const panelSaliente = state.paneles[panelAnterior];
    const panelEntrante = state.paneles[indice];
    const botones = state.botones;
    const statusRegion = ensureStatusRegion();

    // Limpiar clases de animación previas
    state.paneles.forEach(panel => {
      panel.classList.remove('entrando', 'saliendo', 'entrando-final');
    });

    // Pre-medir altura del panel entrante para ajustar contenedor
    ajustarAlturaContenedor(panelEntrante);

    // PASO 1: Animar panel saliente (si existe)
    if (panelSaliente && panelSaliente !== panelEntrante) {
      // Cambiar a posición absoluta para la animación de salida
      panelSaliente.style.position = 'absolute';
      panelSaliente.style.top = '0';
      panelSaliente.style.left = '0';
      panelSaliente.style.right = '0';
      panelSaliente.style.width = '100%';
      
      panelSaliente.classList.add('saliendo');
      panelSaliente.classList.remove('activo');
      panelSaliente.setAttribute('aria-hidden', 'true');
      panelSaliente.setAttribute('inert', '');
    }

    // PASO 2: Preparar panel entrante para animación
    panelEntrante.style.visibility = 'visible';
    panelEntrante.setAttribute('aria-hidden', 'false');
    panelEntrante.removeAttribute('inert');
    
    // Posición absoluta para la animación de entrada
    panelEntrante.style.position = 'absolute';
    panelEntrante.style.top = '0';
    panelEntrante.style.left = '0';
    panelEntrante.style.right = '0';
    panelEntrante.style.width = '100%';
    
    // Pequeño delay para la animación
    setTimeout(() => {
      panelEntrante.classList.add('activo', 'entrando');
      
      // PASO 3: Finalizar animación y cambiar a posición estática
      setTimeout(() => {
        // Cambiar a posición estática para que influya en la altura
        panelEntrante.style.position = 'static';
        panelEntrante.style.top = 'auto';
        panelEntrante.style.left = 'auto';
        panelEntrante.style.right = 'auto';
        panelEntrante.style.width = 'auto';
        
        panelEntrante.classList.remove('entrando');
        panelEntrante.classList.add('entrando-final');
        
        // Limpiar panel saliente
        if (panelSaliente && panelSaliente !== panelEntrante) {
          panelSaliente.classList.remove('saliendo');
          panelSaliente.style.visibility = 'hidden';
          panelSaliente.style.position = 'absolute'; // Mantener absoluto cuando no está activo
        }
        
        // Ajustar altura final después de que el panel esté en posición estática
        setTimeout(() => {
          ajustarAlturaContenedor(panelEntrante);
          panelEntrante.classList.remove('entrando-final');
          state.isAnimating = false;
        }, 50);
        
      }, 400); // Duración de la animación CSS
    }, 50);

    // Actualizar estados de botones
    botones.forEach((btn, i) => {
      const activo = i === indice;
      btn.classList.toggle('activo', activo);
      btn.setAttribute('aria-pressed', activo ? 'true' : 'false');
      btn.setAttribute('aria-expanded', activo ? 'true' : 'false');
      btn.setAttribute('aria-selected', activo ? 'true' : 'false');
    });

    // Actualizar aria-labelledby de la zona de contenido
    if (state.zonaContenido) {
      state.zonaContenido.setAttribute('aria-labelledby', botones[indice].id);
    }

    // Agregar/actualizar contenido sr-only
    agregarContenidoSrOnly(panelEntrante);

    // Anunciar cambio para lectores de pantalla
    const titulo = botones[indice]?.textContent?.replace(/[📚🧪🏫📞]/g, '').trim() || `Panel ${indice + 1}`;
    statusRegion.textContent = `Seleccionado: ${titulo}`;
    
    setTimeout(() => {
      statusRegion.textContent = '';
    }, 2000);
  }

  // Inicialización
  function init() {
    if (state.initialized) return;
    
    const contenedor = document.querySelector('.contenedor-escritorio-infoUTU');
    if (!contenedor) {
      state.initialized = true;
      return;
    }

    state.contenedor = contenedor;
    state.botones = Array.from(contenedor.querySelectorAll('.boton-infoUTU'));
    state.paneles = Array.from(contenedor.querySelectorAll('.panel-infoUTU'));
    state.zonaContenido = contenedor.querySelector('.zona-contenido');

    // CRÍTICO: Verificar y asegurar posicionamiento correcto del contenedor
    if (state.zonaContenido) {
      state.zonaContenido.style.position = 'relative';
      state.zonaContenido.style.height = 'auto';
    }

    ensureStatusRegion();

    // Configurar botones
    state.botones.forEach((btn, i) => {
      if (!btn.id) btn.id = `boton-panel-${i}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-controls', `panel-${i}`);
      btn.setAttribute('tabindex', '0');
    });

    // Configurar paneles
    state.paneles.forEach((panel, i) => {
      if (!panel.id) panel.id = `panel-${i}`;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', `boton-panel-${i}`);
      
      // El panel activo inicial se queda en posición estática
      if (panel.classList.contains('activo')) {
        state.currentPanel = i;
        panel.style.position = 'static';
        ajustarAlturaContenedor(panel);
      } else {
        // Paneles no activos en posición absoluta y ocultos
        panel.style.position = 'absolute';
        panel.style.top = '0';
        panel.style.left = '0';
        panel.style.right = '0';
        panel.style.width = '100%';
        panel.setAttribute('aria-hidden', 'true');
        panel.setAttribute('inert', '');
        panel.style.visibility = 'hidden';
      }
      
      agregarContenidoSrOnly(panel);
    });

    // Configurar zona de contenido
    if (state.zonaContenido) {
      state.zonaContenido.setAttribute('role', 'tabpanel');
    }

    // Exponer función global
    window.mostrarPanel = mostrarPanelIndex;
    state.initialized = true;

    // Eventos para botones
    state.botones.forEach((btn, i) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.mostrarPanel(i);
      });

      // Navegación por teclado
      btn.addEventListener('keydown', (e) => {
        switch (e.key) {
          case 'Enter':
          case ' ':
            e.preventDefault();
            window.mostrarPanel(i);
            break;
          case 'ArrowRight':
          case 'ArrowDown':
            e.preventDefault();
            const nextIndex = (i + 1) % state.botones.length;
            state.botones[nextIndex].focus();
            break;
          case 'ArrowLeft':
          case 'ArrowUp':
            e.preventDefault();
            const prevIndex = (i - 1 + state.botones.length) % state.botones.length;
            state.botones[prevIndex].focus();
            break;
          case 'Home':
            e.preventDefault();
            state.botones[0].focus();
            break;
          case 'End':
            e.preventDefault();
            state.botones[state.botones.length - 1].focus();
            break;
        }
      });
    });

    // Si no hay panel activo, activar el primero
    if (state.paneles.length > 0 && !state.paneles.some(p => p.classList.contains('activo'))) {
      window.mostrarPanel(0);
    }

    // Ajustar altura en resize de ventana
    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        if (!state.isAnimating && state.paneles[state.currentPanel]) {
          ajustarAlturaContenedor(state.paneles[state.currentPanel]);
        }
      }, 150);
    });
  }

  // Inicializar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Fallback global
  window.mostrarPanel = window.mostrarPanel || function (indice) {
    if (!state.initialized) init();
    const idx = Number.isFinite(+indice) ? +indice : 0;
    mostrarPanelIndex(idx);
  };

})();