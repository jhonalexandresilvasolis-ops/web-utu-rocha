(function() {
  'use strict';
  
  console.log('Inicializando sidebar navigation CORREGIDO - Versión 2.0');
  
  let sidebarOpen = false;
  let sidebarInitialized = false;
  let searchResultsVisible = false;
  let toggleLocks = new Map(); // NUEVO: Control de race conditions
  
  // ==========================================
  // REFERENCIA A DATOS REALES DEL HEADER
  // ==========================================
  
  function getRealSearchData() {
    const originalList = document.getElementById("lista-elementos");
    if (!originalList) {
      console.warn("Lista original de elementos (#lista-elementos) no encontrada");
      return [];
    }
    
    const realData = [];
    const originalItems = originalList.querySelectorAll(".elemento-de-busqueda");
    
    originalItems.forEach((item) => {
      const link = item.querySelector('a');
      if (link) {
        realData.push({
          id: item.id || `sidebar-${realData.length}`,
          title: link.textContent.trim(),
          url: link.href,
          innerHTML: link.innerHTML
        });
      }
    });
    
    console.log(`Datos reales cargados: ${realData.length} elementos desde #lista-elementos`);
    return realData;
  }
  
  // ==========================================
  // FUNCIÓN PARA CARGAR EL HTML DEL SIDEBAR
  // ==========================================
  
  async function loadSidebarHTML() {
    let placeholder = document.getElementById('sidebar-navigation-placeholder');
    
    if (!placeholder) {
      placeholder = document.createElement('div');
      placeholder.id = 'sidebar-navigation-placeholder';
      placeholder.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 0;
        pointer-events: none;
        z-index: 1100;
      `;
      document.body.insertBefore(placeholder, document.body.firstChild);
    }
    
    if (placeholder.innerHTML.trim()) {
      console.log('HTML del sidebar ya está cargado');
      return true;
    }
    
    try {
      const response = await fetch('./componentes/sidebar-navigation.html');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const html = await response.text();
      placeholder.innerHTML = html;
      console.log('HTML del sidebar cargado exitosamente');
      return true;
    } catch (error) {
      console.error('Error al cargar sidebar-navigation.html:', error);
      return false;
    }
  }
  
  // ==========================================
  // FUNCIÓN PARA VERIFICAR ELEMENTOS NECESARIOS
  // ==========================================
  
  function checkElements() {
    return {
      indicator: document.getElementById('sidebar-indicator'),
      navigation: document.getElementById('sidebar-navigation'),
      overlay: document.getElementById('sidebar-overlay'),
      close: document.getElementById('sidebar-close'),
      searchInput: document.getElementById('sidebar-search-input'),
      searchBtn: document.getElementById('sidebar-search-btn'),
      searchResults: document.getElementById('sidebar-search-results')
    };
  }
  
  // ==========================================
  // FUNCIONES DEL ACORDEÓN DE SUBMENÚS - CORREGIDAS
  // ==========================================
  
  function initializeAccordionState() {
    const allSubmenus = document.querySelectorAll('.sidebar-submenu');
    const allToggles = document.querySelectorAll('.sidebar-submenu-toggle');

    console.log(`Inicializando ${allSubmenus.length} submenús en estado colapsado`);

    allSubmenus.forEach(submenu => {
      submenu.classList.remove('expanded');
      submenu.classList.add('collapsed');
    });

    allToggles.forEach(toggle => {
      toggle.setAttribute('aria-expanded', 'false');
      toggleLocks.set(toggle, false); // Inicializar locks
    });

    console.log('Estado inicial del acordeón configurado - todos los submenús colapsados');
  }
  
  // FUNCIÓN CORREGIDA - SOLUCIONA LOS 3 PROBLEMAS
  function toggleSubmenu(toggleButton, submenu) {
    // SOLUCIÓN PROBLEMA 2: Validación exhaustiva
    if (!toggleButton || !submenu) {
      console.error('toggleSubmenu: elementos inválidos', { toggleButton, submenu });
      return;
    }

    // SOLUCIÓN PROBLEMA 3: Prevenir race conditions
    if (toggleLocks.get(toggleButton)) {
      console.log('Toggle bloqueado - operación en progreso');
      return;
    }
    toggleLocks.set(toggleButton, true);

    const isCurrentlyExpanded = submenu.classList.contains('expanded');
    const submenuId = submenu.id;
    
    console.log(`Toggle submenú ${submenuId}: ${isCurrentlyExpanded ? 'colapsando' : 'expandiendo'}`);
    
    if (isCurrentlyExpanded) {
      // Colapsar este submenú y todos sus hijos
      collapseSubmenu(submenu, toggleButton);
      collapseAllChildren(submenu);
      
    } else {
      // Determinar si es top-level
      const parentSubmenu = toggleButton.closest('.sidebar-submenu');
      const isTopLevel = !parentSubmenu;
      
      if (isTopLevel) {
        // Colapsar todos los otros top-level
        collapseAllTopLevel(submenu);
      } else {
        // SOLUCIÓN PROBLEMA 1: Colapso correcto de hermanos
        collapseSiblings(toggleButton, parentSubmenu, submenu);
      }
      
      expandSubmenu(submenu, toggleButton);
    }
    
    // Liberar el lock después de la animación
    setTimeout(() => {
      toggleLocks.set(toggleButton, false);
    }, 350);
  }
  
  // NUEVA FUNCIÓN: Colapsa todos los hijos de un submenú
  function collapseAllChildren(parentSubmenu) {
    const childSubmenus = parentSubmenu.querySelectorAll('.sidebar-submenu');
    const childToggles = parentSubmenu.querySelectorAll('.sidebar-submenu-toggle');
    
    childSubmenus.forEach(child => {
      collapseSubmenu(child);
    });
    
    childToggles.forEach(childToggle => {
      childToggle.setAttribute('aria-expanded', 'false');
    });
  }
  
  // NUEVA FUNCIÓN: Colapsa todos los submenús top-level excepto el actual
  function collapseAllTopLevel(currentSubmenu) {
    const topLevelItems = document.querySelectorAll('.sidebar-nav > .sidebar-nav-item');
    
    topLevelItems.forEach(item => {
      const topSubmenu = item.querySelector('.sidebar-submenu');
      const topToggle = item.querySelector('.sidebar-submenu-toggle');
      
      if (topSubmenu && topSubmenu !== currentSubmenu && topSubmenu.classList.contains('expanded')) {
        collapseSubmenu(topSubmenu);
        collapseAllChildren(topSubmenu);
        
        if (topToggle) {
          topToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }
  
  // NUEVA FUNCIÓN: Colapsa hermanos correctamente (SOLUCIÓN PROBLEMA 1)
  function collapseSiblings(currentToggle, parentSubmenu, currentSubmenu) {
    // Buscar CORRECTAMENTE los items hermanos
    const parentItem = currentToggle.closest('.sidebar-submenu-item');
    if (!parentItem) return;
    
    const parentList = parentItem.parentElement; // <ul> que contiene los hermanos
    if (!parentList) return;
    
    const siblingItems = Array.from(parentList.children).filter(child => 
      child.classList.contains('sidebar-submenu-item') && child !== parentItem
    );
    
    siblingItems.forEach(siblingItem => {
      const siblingSubmenu = siblingItem.querySelector('.sidebar-submenu');
      const siblingToggle = siblingItem.querySelector('.sidebar-submenu-toggle');
      
      if (siblingSubmenu && siblingSubmenu.classList.contains('expanded')) {
        collapseSubmenu(siblingSubmenu);
        collapseAllChildren(siblingSubmenu);
        
        if (siblingToggle) {
          siblingToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }
  
  function expandSubmenu(submenu, toggleButton) {
    submenu.classList.remove('collapsed');
    submenu.classList.add('expanded');
    
    if (toggleButton) {
      toggleButton.setAttribute('aria-expanded', 'true');
    }
    
    if (submenu.classList.contains('scrollable')) {
      submenu.scrollTop = 0;
    }
    
    console.log(`Submenú expandido: ${submenu.id}`);
  }
  
  function collapseSubmenu(submenu, toggleButton) {
    submenu.classList.remove('expanded');
    submenu.classList.add('collapsed');
    
    if (toggleButton) {
      toggleButton.setAttribute('aria-expanded', 'false');
    }
    
    console.log(`Submenú colapsado: ${submenu.id}`);
  }
  
  function collapseAllSubmenus() {
    const allSubmenus = document.querySelectorAll('.sidebar-submenu');
    const allToggles = document.querySelectorAll('.sidebar-submenu-toggle');

    allSubmenus.forEach(submenu => {
      collapseSubmenu(submenu);
    });

    allToggles.forEach(toggle => {
      toggle.setAttribute('aria-expanded', 'false');
    });
    
    console.log('Todos los submenús colapsados');
  }
  
  // ==========================================
  // FUNCIONES DE BÚSQUEDA DEL SIDEBAR
  // ==========================================
  
  function populateSearchResults(searchResults) {
    const realData = getRealSearchData();
    
    if (realData.length === 0) {
      console.warn("No se pudieron cargar datos reales, usando lista vacía");
      return;
    }
    
    searchResults.innerHTML = '';
    
    realData.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'elemento-de-busqueda';
      li.id = `sidebar-${item.id || index}`;
      li.setAttribute('role', 'option');
      
      const link = document.createElement('a');
      link.href = item.url;
      link.className = 'boton-navegador';
      link.setAttribute('role', 'menuitem');
      link.innerHTML = item.innerHTML;
      
      li.appendChild(link);
      searchResults.appendChild(li);
    });
    
    console.log(`Resultados de búsqueda poblados: ${realData.length} elementos reales`);
  }
  
  function toggleSidebarSearch(elements) {
    const isVisible = searchResultsVisible;
    const { searchInput, searchBtn, searchResults } = elements;
    
    if (isVisible) {
      searchResults.classList.remove('active', 'show');
      searchBtn.setAttribute('aria-expanded', 'false');
      searchInput.setAttribute('aria-expanded', 'false');
      searchInput.setAttribute('aria-activedescendant', '');
      searchResultsVisible = false;
      console.log('Resultados de búsqueda del sidebar ocultados');
    } else {
      populateSearchResults(searchResults);
      
      const items = searchResults.querySelectorAll('.elemento-de-busqueda');
      items.forEach(el => {
        el.classList.remove('filtro');
        el.style.display = 'block';
      });
      
      searchResults.classList.add('active', 'show');
      searchBtn.setAttribute('aria-expanded', 'true');
      searchInput.setAttribute('aria-expanded', 'true');
      searchResultsVisible = true;
      
      setTimeout(() => {
        searchInput.focus();
      }, 100);
      
      console.log('Resultados de búsqueda del sidebar mostrados - todos los elementos visibles');
    }
  }
  
  function handleSidebarSearch(query, elements) {
    const { searchResults } = elements;
    
    if (!searchResults) return;
    
    if (!query && !searchResultsVisible) {
      return;
    }
    
    if (searchResults.children.length === 0) {
      populateSearchResults(searchResults);
    }
    
    const items = searchResults.querySelectorAll('.elemento-de-busqueda');
    let visibleCount = 0;
    
    items.forEach(el => {
      const text = el.textContent.toLowerCase();
      const matches = query.length === 0 || text.includes(query.toLowerCase());
      
      if (matches) {
        el.classList.remove('filtro');
        el.style.display = 'block';
        visibleCount++;
      } else {
        el.classList.add('filtro');
        el.style.display = 'none';
      }
    });
    
    if (query.length === 0) {
      searchResults.classList.add('active', 'show');
      searchResultsVisible = true;
    } else if (visibleCount > 0) {
      searchResults.classList.add('active', 'show');
      searchResultsVisible = true;
    } else {
      searchResults.classList.remove('active', 'show');
      searchResultsVisible = false;
    }
    
    console.log(`Búsqueda sidebar: "${query}" - ${visibleCount} resultados`);
  }
  
  function closeSidebarSearch(elements) {
    const { searchInput, searchBtn, searchResults } = elements;
    
    searchResults.classList.remove('active', 'show');
    searchBtn.setAttribute('aria-expanded', 'false');
    searchInput.setAttribute('aria-expanded', 'false');
    searchInput.setAttribute('aria-activedescendant', '');
    searchInput.value = '';
    searchResultsVisible = false;
    
    console.log('Búsqueda del sidebar cerrada y limpiada');
  }
  
  // ==========================================
  // FUNCIONES PRINCIPALES DEL SIDEBAR
  // ==========================================
  
  function openSidebar(elements) {
    if (sidebarOpen) return;
    
    sidebarOpen = true;
    elements.navigation.classList.add('active');
    elements.overlay.classList.add('active');
    elements.navigation.setAttribute('aria-hidden', 'false');
    
    if (window.innerWidth <= 768) {
      document.body.classList.add('sidebar-open');
    }
    
    setTimeout(() => {
      const firstFocusable = elements.navigation.querySelector('button, input, a, [tabindex]');
      if (firstFocusable) firstFocusable.focus();
    }, 300);
    
    console.log('Sidebar abierto');
  }
  
  function closeSidebar(elements) {
    if (!sidebarOpen) return;
    
    sidebarOpen = false;
    elements.navigation.classList.remove('active');
    elements.overlay.classList.remove('active');
    elements.navigation.setAttribute('aria-hidden', 'true');
    
    document.body.classList.remove('sidebar-open');
    
    collapseAllSubmenus();
    closeSidebarSearch(elements);
    
    console.log('Sidebar cerrado');
  }
  
  function setupScrollableSubmenus() {
    const extensiveSubmenus = ['btp-submenu', 'areas-submenu', 'terciario-submenu', 'bt-submenu'];
    
    extensiveSubmenus.forEach(submenuId => {
      const submenu = document.getElementById(submenuId);
      if (submenu) {
        submenu.classList.add('scrollable');
        console.log(`Scroll configurado para: ${submenuId}`);
      }
    });
  }
  
  // ==========================================
  // CONFIGURACIÓN DE EVENT LISTENERS
  // ==========================================
  
  function setupEventListeners(elements) {
    if (elements.indicator) {
      elements.indicator.addEventListener('click', () => openSidebar(elements));
      elements.indicator.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openSidebar(elements);
        }
      });
    }
    
    if (elements.close) {
      elements.close.addEventListener('click', () => closeSidebar(elements));
    }
    
    if (elements.overlay) {
      elements.overlay.addEventListener('click', () => closeSidebar(elements));
    }
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sidebarOpen) {
        closeSidebar(elements);
      }
    });
    
    if (elements.searchBtn) {
      elements.searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSidebarSearch(elements);
      });
    }
    
    if (elements.searchInput) {
      let searchTimeout;
      
      elements.searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
          handleSidebarSearch(e.target.value, elements);
        }, 200);
      });
      
      elements.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          closeSidebarSearch(elements);
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const firstResult = elements.searchResults?.querySelector('.elemento-de-busqueda:not(.filtro) a');
          if (firstResult) {
            firstResult.click();
          }
        }
      });
    }
    
    document.addEventListener('click', (e) => {
      if (elements.searchResults && 
          !elements.searchInput?.contains(e.target) && 
          !elements.searchResults.contains(e.target) &&
          !elements.searchBtn?.contains(e.target)) {
        closeSidebarSearch(elements);
      }
    });
    
    setupSubmenuToggles();
    
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && sidebarOpen) {
        document.body.classList.remove('sidebar-open');
      }
    });
    
    console.log('Event listeners configurados (sidebar, búsqueda y acordeón)');
  }
  
  function setupSubmenuToggles() {
    const submenuToggles = document.querySelectorAll('.sidebar-submenu-toggle');
    
    console.log(`Configurando ${submenuToggles.length} toggles de submenús`);
    
    submenuToggles.forEach((toggle, index) => {
      const submenuId = toggle.getAttribute('data-submenu') || toggle.getAttribute('aria-controls');
      
      if (!submenuId) {
        console.warn(`Toggle ${index} no tiene data-submenu ni aria-controls definido`);
        return;
      }
      
      const submenu = document.getElementById(submenuId);
      
      if (!submenu) {
        console.warn(`Submenú con ID '${submenuId}' no encontrado para toggle ${index}`);
        return;
      }
      
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log(`Click en toggle para submenú: ${submenuId}`);
        toggleSubmenu(toggle, submenu);
      });
      
      toggle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          e.stopPropagation();
          console.log(`Tecla activada en toggle para submenú: ${submenuId}`);
          toggleSubmenu(toggle, submenu);
        }
      });
      
      console.log(`Toggle configurado: ${submenuId}`);
    });
    
    console.log('Todos los toggles de submenús configurados');
  }
  
  // ==========================================
  // FUNCIONES DE DEBUG Y UTILIDAD
  // ==========================================
  
  function debugSubmenuStates() {
    const allSubmenus = document.querySelectorAll('.sidebar-submenu');
    const allToggles = document.querySelectorAll('.sidebar-submenu-toggle');
    
    console.log('=== DEBUG - Estados de submenús ===');
    allSubmenus.forEach(submenu => {
      console.log(`${submenu.id}:`, {
        hasExpanded: submenu.classList.contains('expanded'),
        hasCollapsed: submenu.classList.contains('collapsed'),
        isScrollable: submenu.classList.contains('scrollable')
      });
    });
    
    console.log('=== DEBUG - Estados de toggles ===');
    allToggles.forEach(toggle => {
      const submenuId = toggle.getAttribute('data-submenu') || toggle.getAttribute('aria-controls');
      console.log(`Toggle para ${submenuId}:`, {
        ariaExpanded: toggle.getAttribute('aria-expanded'),
        isLocked: toggleLocks.get(toggle),
        hasToggleClass: toggle.classList.contains('sidebar-submenu-toggle'),
        text: toggle.textContent.trim().substring(0, 30) + '...'
      });
    });
    
    console.log('=== DEBUG - Estado de búsqueda ===');
    console.log(`Resultados visibles: ${searchResultsVisible}`);
    const results = document.getElementById('sidebar-search-results');
    if (results) {
      console.log(`Elementos en resultados: ${results.children.length}`);
      console.log(`Clases de resultados: ${results.className}`);
    }
  }
  
  // ==========================================
  // FUNCIÓN PRINCIPAL DE INICIALIZACIÓN
  // ==========================================
  
  async function initialize() {
    try {
      console.log('Cargando HTML del sidebar...');
      const htmlLoaded = await loadSidebarHTML();
      
      if (!htmlLoaded) {
        throw new Error('No se pudo cargar el HTML del sidebar');
      }
      
      await new Promise(resolve => setTimeout(resolve, 100));
      
      console.log('Verificando elementos del sidebar...');
      const elements = checkElements();
      
      const requiredElements = ['indicator', 'navigation', 'overlay', 'close'];
      const missingElements = requiredElements.filter(key => !elements[key]);
      
      if (missingElements.length > 0) {
        throw new Error(`Elementos faltantes: ${missingElements.join(', ')}`);
      }
      
      console.log('Todos los elementos encontrados, inicializando...');
      
      elements.navigation.classList.remove('active');
      elements.overlay.classList.remove('active');
      elements.navigation.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('sidebar-open');
      
      initializeAccordionState();
      setupEventListeners(elements);
      setupScrollableSubmenus();
      
      sidebarInitialized = true;
      
      window.debugSidebarStates = debugSubmenuStates;
      window.sidebarInitialized = () => sidebarInitialized;
      window.closeSidebar = () => closeSidebar(elements);
      window.openSidebar = () => openSidebar(elements);
      window.collapseAllSubmenus = collapseAllSubmenus;
      window.toggleSubmenu = (submenuId) => {
        const submenu = document.getElementById(submenuId);
        const toggle = document.querySelector(`[data-submenu="${submenuId}"], [aria-controls="${submenuId}"]`);
        if (submenu && toggle) {
          toggleSubmenu(toggle, submenu);
        } else {
          console.warn(`No se encontró el submenú o toggle para ID: ${submenuId}`);
        }
      };
      window.toggleSidebarSearch = () => {
        const elements = checkElements();
        toggleSidebarSearch(elements);
      };
      
      console.log('✅ Sidebar inicializado completamente - VERSIÓN CORREGIDA 2.0');
      console.log('🔧 Debug: window.debugSidebarStates()');
      console.log('🎛️ Control: window.toggleSubmenu("submenu-id")');
      
    } catch (error) {
      console.error('❌ Error al inicializar sidebar:', error);
    }
  }
  
  // ==========================================
  // FUNCIONES DE EXPANSIÓN ESPECÍFICAS PARA FOOTER
  // ==========================================
  
  window.expandirAcordeonPorId = function(buttonId) {
    if (sidebarOpen) {
      const elements = checkElements();
      closeSidebar(elements);
    }
    
    setTimeout(() => {
      const targetButton = document.getElementById(buttonId);
      if (targetButton) {
        targetButton.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start' 
        });
        
        if (typeof muestraOcultaAcordeon === 'function') {
          const contentId = targetButton.getAttribute('aria-controls');
          if (contentId) {
            setTimeout(() => {
              muestraOcultaAcordeon(contentId, targetButton);
            }, 500);
          }
        }
        
        setTimeout(() => {
          targetButton.focus();
        }, 800);
        
      } else {
        console.warn(`Botón con ID ${buttonId} no encontrado`);
      }
    }, 400);
  };
  
  // ==========================================
  // INICIALIZACIÓN AUTOMÁTICA
  // ==========================================
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(initialize, 500);
    });
  } else {
    setTimeout(initialize, 500);
  }
  
})();