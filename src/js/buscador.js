(function() {
  // ==========================
  // Buscador accesible y dropdowns con menús anidados - OPTIMIZADO PARA MÓVIL
  // ==========================

  // Referencias del buscador
  const inputBuscador = document.getElementById("buscador-interno");
  const listaElementos = document.getElementById("lista-elementos");
  const botonBuscar = document.getElementById("boton-buscar");
  let currentIndex = -1;

  // Inicializar cuando el DOM esté listo
  function initializeBuscador() {
    if (!inputBuscador || !listaElementos || !botonBuscar) {
      console.warn('⚠️ Elementos del buscador no encontrados');
      return;
    }

    listaElementos.querySelectorAll(".elemento-de-busqueda").forEach((el, i) => {
      el.setAttribute("role", "option");
      if (!el.id) el.id = "opcion-" + i;
    });

    botonBuscar.addEventListener('click', toggleBuscador);
    inputBuscador.addEventListener('input', handleBusqueda);
    inputBuscador.addEventListener('keydown', handleNavegacion);
    document.addEventListener("click", handleClickFuera);

    // Listener global para interceptar flechas en todo el documento
    document.addEventListener('keydown', function(e) {
      const buscadorAbierto = listaElementos && listaElementos.classList.contains('elemento-visible');
      const inputFocused = document.activeElement === inputBuscador;
      
      if (buscadorAbierto && inputFocused && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        return false;
      }
    }, true);
  }

  // Dropdowns con soporte para menús anidados - OPTIMIZADO PARA MÓVIL
  function initializeDropdowns() {
    const dropdownButtons = document.querySelectorAll('.menu-item.dropdown > button');
    const isMobile = () => window.innerWidth <= 768;

    // NUEVA FUNCIÓN: Configurar scroll inteligente para menús específicos
    function configureScrollableMenu(menu, menuId) {
      if (menuId === 'submenu-areas-educativas' || menuId === 'submenu-terciario') {
        menu.style.maxHeight = '280px';
        menu.style.overflowY = 'auto';
        menu.style.overflowX = 'hidden';
        menu.style.scrollBehavior = 'smooth';
        
        menu.classList.add('scrollable-menu');
        
        setTimeout(() => {
          const hasScroll = menu.scrollHeight > menu.clientHeight;
          menu.classList.toggle('has-scroll-content', hasScroll);
          
          if (hasScroll) {
            addScrollIndicators(menu);
          }
        }, 100);
        
        menu.addEventListener('scroll', () => updateScrollIndicators(menu));
        
        const menuName = menuId === 'submenu-areas-educativas' ? 'áreas educativas' : 'terciario';
        console.log(`📜 Menú de ${menuName} configurado con scroll`);
      }
    }

    function addScrollIndicators(menu) {
      if (!menu.querySelector('.scroll-indicator-top')) {
        const topIndicator = document.createElement('div');
        topIndicator.className = 'scroll-indicator-top';
        topIndicator.setAttribute('aria-hidden', 'true');
        menu.insertBefore(topIndicator, menu.firstChild);
        
        const bottomIndicator = document.createElement('div');
        bottomIndicator.className = 'scroll-indicator-bottom';
        bottomIndicator.setAttribute('aria-hidden', 'true');
        menu.appendChild(bottomIndicator);
      }
    }

    function updateScrollIndicators(menu) {
      const topIndicator = menu.querySelector('.scroll-indicator-top');
      const bottomIndicator = menu.querySelector('.scroll-indicator-bottom');
      
      if (topIndicator && bottomIndicator) {
        const canScrollUp = menu.scrollTop > 0;
        const canScrollDown = menu.scrollTop < (menu.scrollHeight - menu.clientHeight);
        
        topIndicator.classList.toggle('visible', canScrollUp);
        bottomIndicator.classList.toggle('visible', canScrollDown);
      }
    }

    function enhanceScrollableNavigation(menu) {
      if (!menu.id || (menu.id !== 'submenu-areas-educativas' && menu.id !== 'submenu-terciario')) return;
      
      menu.addEventListener('keydown', function(e) {
        const items = Array.from(menu.querySelectorAll('a[role="menuitem"]'));
        const focusedIndex = items.findIndex(item => item === document.activeElement);
        
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          
          let nextIndex;
          if (e.key === 'ArrowDown') {
            nextIndex = focusedIndex < items.length - 1 ? focusedIndex + 1 : 0;
          } else {
            nextIndex = focusedIndex > 0 ? focusedIndex - 1 : items.length - 1;
          }
          
          if (items[nextIndex]) {
            items[nextIndex].focus();
            ensureElementVisible(menu, items[nextIndex]);
          }
        } else if (e.key === 'Home') {
          e.preventDefault();
          if (items[0]) {
            items[0].focus();
            menu.scrollTop = 0;
          }
        } else if (e.key === 'End') {
          e.preventDefault();
          if (items[items.length - 1]) {
            items[items.length - 1].focus();
            menu.scrollTop = menu.scrollHeight;
          }
        }
      });
    }

    function ensureElementVisible(container, element) {
      const containerRect = container.getBoundingClientRect();
      const elementRect = element.getBoundingClientRect();
      
      const elementTop = elementRect.top - containerRect.top + container.scrollTop;
      const elementBottom = elementTop + elementRect.height;
      
      const visibleTop = container.scrollTop;
      const visibleBottom = visibleTop + container.clientHeight;
      
      if (elementTop < visibleTop) {
        container.scrollTop = elementTop - 10;
      } else if (elementBottom > visibleBottom) {
        container.scrollTop = elementBottom - container.clientHeight + 10;
      }
    }

    // Helpers existentes
    function getMenuItems(menu) {
      return Array.from(menu.querySelectorAll('[role="menuitem"], a')).filter(Boolean);
    }

    function openMenu(btn, menu) {
      if (!menu || !btn) return;
      menu.classList.add('show');
      btn.setAttribute('aria-expanded', 'true');
      menu.setAttribute('data-open', 'true');
      
      if (menu.id) {
        configureScrollableMenu(menu, menu.id);
      }
    }

    function closeMenu(btn, menu) {
      if (!menu || !btn) return;
      menu.classList.remove('show');
      btn.setAttribute('aria-expanded', 'false');
      menu.removeAttribute('data-open');
      
      const nestedMenus = menu.querySelectorAll('.dropdown-menu.show');
      nestedMenus.forEach(nestedMenu => {
        nestedMenu.classList.remove('show');
        const nestedBtn = nestedMenu.parentElement.querySelector('button');
        if (nestedBtn) {
          nestedBtn.setAttribute('aria-expanded', 'false');
        }
      });
      
      if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
        menu.scrollTop = 0;
      }
    }

    function closeAllMenus() {
      dropdownButtons.forEach(btn => {
        const menuId = btn.getAttribute('aria-controls');
        const menu = menuId ? document.getElementById(menuId) : btn.nextElementSibling;
        if (menu) {
          closeMenu(btn, menu);
        }
      });
      
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
        const btn = menu.parentElement.querySelector('button');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // FUNCIÓN NUEVA: Manejar clicks en móvil para submenús
    function handleMobileSubMenuClick(btn, menu, e) {
      if (!isMobile()) return false;
      
      e.preventDefault();
      e.stopPropagation();
      
      const isCurrentlyOpen = menu.classList.contains('show');
      
      // Cerrar otros submenús del mismo nivel
      const parentMenu = btn.closest('.dropdown-menu');
      if (parentMenu) {
        const siblingButtons = parentMenu.querySelectorAll('.nested > button, .nested-level-2 > button');
        siblingButtons.forEach(siblingBtn => {
          if (siblingBtn !== btn) {
            const siblingMenu = siblingBtn.nextElementSibling;
            if (siblingMenu) {
              closeMenu(siblingBtn, siblingMenu);
            }
          }
        });
      }
      
      if (isCurrentlyOpen) {
        closeMenu(btn, menu);
      } else {
        openMenu(btn, menu);
        // Configurar navegación mejorada
        enhanceScrollableNavigation(menu);
      }
      
      return true;
    }

    function detectOverflow(menu) {
      if (isMobile()) return;
      
      const rect = menu.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      
      if (rect.right > windowWidth - 20) {
        menu.parentElement.classList.add('flip-horizontal');
      } else {
        menu.parentElement.classList.remove('flip-horizontal');
      }
    }

    function isDirectAreaLink(element) {
      return element && (element.matches('a[href^="./area-educativa"]') || element.matches('a[href^="./curso-ctt"]'));
    }

    function focusFirst(menu) {
      const items = getMenuItems(menu);
      if (items.length) {
        items[0].focus();
        if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
          menu.scrollTop = 0;
        }
      }
    }

    function focusLast(menu) {
      const items = getMenuItems(menu);
      if (items.length) {
        items[items.length - 1].focus();
        if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
          menu.scrollTop = menu.scrollHeight;
        }
      }
    }

    function focusNext(current, menu) {
      const items = getMenuItems(menu);
      const idx = items.indexOf(current);
      if (idx === -1) return;
      const next = items[(idx + 1) % items.length];
      next.focus();
      
      if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
        ensureElementVisible(menu, next);
      }
    }

    function focusPrev(current, menu) {
      const items = getMenuItems(menu);
      const idx = items.indexOf(current);
      if (idx === -1) return;
      const prev = items[(idx - 1 + items.length) % items.length];
      prev.focus();
      
      if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
        ensureElementVisible(menu, prev);
      }
    }

    // Manejo por cada botón (incluyendo anidados) - MEJORADO PARA MÓVIL
    dropdownButtons.forEach(btn => {
      const menuId = btn.getAttribute('aria-controls');
      const menu = menuId ? document.getElementById(menuId) : btn.nextElementSibling;

      // CORREGIDO: Click con lógica de toggle mejorada
      btn.addEventListener('click', (e) => {
        // Si es móvil y es un submenú, usar el manejador específico
        if (isMobile() && btn.closest('.dropdown-menu')) {
          if (handleMobileSubMenuClick(btn, menu, e)) {
            return;
          }
        }
        
        e.stopPropagation();
        
        // NUEVA LÓGICA: Verificar si el menú ya está abierto
        const isCurrentlyOpen = menu.classList.contains('show');
        
        // Cerrar otros menús del mismo nivel si no es un submenú
        if (!btn.closest('.dropdown-menu')) {
          closeAllMenus();
        }
        
        // Toggle del menú actual - CORREGIDO
        if (isCurrentlyOpen) {
          // Si ya estaba abierto, cerrarlo
          closeMenu(btn, menu);
        } else {
          // Si estaba cerrado, abrirlo
          openMenu(btn, menu);
          
          if (menu.id) {
            configureScrollableMenu(menu, menu.id);
            enhanceScrollableNavigation(menu);
          }
          
          // Detectar overflow solo para menús de segundo nivel en escritorio
          if (!isMobile() && btn.closest('.nested') && !btn.closest('.nested-level-2')) {
            setTimeout(() => detectOverflow(menu), 10);
          }
          setTimeout(() => focusFirst(menu), 10);
        }
      });

      // Hover para escritorio únicamente
      const menuItem = btn.closest('.menu-item');
      
      if (menuItem) {
        let hoverTimeout;
        let isHovering = false;
        
        // Hover in - SOLO EN ESCRITORIO
        menuItem.addEventListener('mouseenter', (e) => {
          if (!isMobile()) {
            isHovering = true;
            clearTimeout(hoverTimeout);
            
            const hasDirectLinks = menu && (menu.querySelector('a[href^="./area-educativa"]') || menu.querySelector('a[href^="./curso-ctt"]'));
            const delay = hasDirectLinks ? 100 : 150;
            
            hoverTimeout = setTimeout(() => {
              if (isHovering) {
                openMenu(btn, menu);
                if (btn.closest('.nested') && !btn.closest('.nested-level-2') && !hasDirectLinks) {
                  detectOverflow(menu);
                }
              }
            }, delay);
          }
        });

        // Hover out - SOLO EN ESCRITORIO
        menuItem.addEventListener('mouseleave', (e) => {
          if (!isMobile()) {
            isHovering = false;
            clearTimeout(hoverTimeout);
            
            hoverTimeout = setTimeout(() => {
              const stillHovering = menuItem.matches(':hover') || 
                                 menu.matches(':hover') ||
                                 menu.querySelector(':hover');
              
              if (!stillHovering) {
                closeMenu(btn, menu);
              }
            }, 300);
          }
        });
        
        // También manejar hover sobre el menú mismo - SOLO EN ESCRITORIO
        if (menu) {
          menu.addEventListener('mouseenter', () => {
            if (!isMobile()) {
              isHovering = true;
              clearTimeout(hoverTimeout);
            }
          });
          
          menu.addEventListener('mouseleave', (e) => {
            if (!isMobile()) {
              isHovering = false;
              hoverTimeout = setTimeout(() => {
                const stillHovering = menuItem.matches(':hover') || 
                                     menu.matches(':hover') ||
                                     menu.querySelector(':hover');
                
                if (!stillHovering) {
                  closeMenu(btn, menu);
                }
              }, 300);
            }
          });
        }
      }

      // Teclado en el botón
      btn.addEventListener('keydown', (e) => {
        const key = e.key;
        if (!menu) return;

        if (key === 'ArrowDown') {
          e.preventDefault();
          e.stopPropagation();
          openMenu(btn, menu);
          focusFirst(menu);
        } else if (key === 'ArrowUp') {
          e.preventDefault();
          e.stopPropagation();
          openMenu(btn, menu);
          focusLast(menu);
        } else if (key === 'ArrowRight') {
          if (btn.closest('.dropdown-menu') && !isDirectAreaLink(btn.nextElementSibling?.querySelector('a'))) {
            e.preventDefault();
            e.stopPropagation();
            openMenu(btn, menu);
            if (!isMobile()) detectOverflow(menu);
            focusFirst(menu);
          }
        } else if (key === 'ArrowLeft') {
          if (btn.closest('.dropdown-menu')) {
            e.preventDefault();
            e.stopPropagation();
            closeMenu(btn, menu);
            const parentMenu = btn.closest('.dropdown-menu');
            const parentBtn = parentMenu?.parentElement?.querySelector('button');
            if (parentBtn) {
              parentBtn.focus();
            }
          }
        } else if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
          e.preventDefault();
          e.stopPropagation();
          const abierto = menu.classList.contains('show');
          if (abierto) {
            closeMenu(btn, menu);
            btn.focus();
          } else {
            openMenu(btn, menu);
            if (!isMobile() && !(menu.querySelector('a[href^="./area-educativa"]') || menu.querySelector('a[href^="./curso-ctt"]'))) {
              detectOverflow(menu);
            }
            focusFirst(menu);
          }
        } else if (key === 'Escape') {
          e.preventDefault();
          e.stopPropagation();
          closeMenu(btn, menu);
          btn.focus();
        }
      });

      // Teclado dentro del menú
      if (menu) {
        menu.addEventListener('keydown', (e) => {
          const key = e.key;
          const target = e.target;
          const items = getMenuItems(menu);
          if (!items.length) return;

          if (key === 'ArrowDown') {
            e.preventDefault();
            e.stopPropagation();
            if (target === btn) {
              focusFirst(menu);
            } else {
              focusNext(target, menu);
            }
          } else if (key === 'ArrowUp') {
            e.preventDefault();
            e.stopPropagation();
            if (target === btn) {
              focusLast(menu);
            } else {
              focusPrev(target, menu);
            }
          } else if (key === 'ArrowRight') {
            if (!isDirectAreaLink(target)) {
              const currentItem = target.closest('.menu-item.dropdown');
              if (currentItem) {
                const subMenuBtn = currentItem.querySelector('button');
                const subMenu = currentItem.querySelector('.dropdown-menu');
                if (subMenuBtn && subMenu) {
                  e.preventDefault();
                  e.stopPropagation();
                  openMenu(subMenuBtn, subMenu);
                  if (!isMobile()) detectOverflow(subMenu);
                  focusFirst(subMenu);
                }
              }
            }
          } else if (key === 'ArrowLeft') {
            e.preventDefault();
            e.stopPropagation();
            const parentMenu = menu.parentElement.closest('.dropdown-menu');
            if (parentMenu) {
              const parentBtn = parentMenu.parentElement.querySelector('button');
              if (parentBtn) {
                closeMenu(btn, menu);
                parentBtn.focus();
              }
            } else {
              closeMenu(btn, menu);
              btn.focus();
            }
          } else if (key === 'Home') {
            e.preventDefault();
            e.stopPropagation();
            focusFirst(menu);
          } else if (key === 'End') {
            e.preventDefault();
            e.stopPropagation();
            focusLast(menu);
          } else if (key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            closeAllMenus();
            const mainBtn = menu.closest('.nav-buttons').querySelector('.menu-item.dropdown > button');
            if (mainBtn) {
              mainBtn.focus();
            }
          } else if (key === 'Tab') {
            closeAllMenus();
          } else if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
            if (target && (target.matches('a') || target.getAttribute('role') === 'menuitem')) {
              if (isDirectAreaLink(target)) {
                closeAllMenus();
              } else {
                closeAllMenus();
              }
            }
          }
        });

        // Click en items del menú
        menu.addEventListener('click', (e) => {
          const target = e.target.closest('[role="menuitem"], a');
          if (target && target.matches('a')) {
            if (isDirectAreaLink(target)) {
              closeAllMenus();
              console.log('🔗 Navegando a:', target.getAttribute('href'));
            } else {
              closeAllMenus();
            }
          }
        });

        enhanceScrollableNavigation(menu);
      }
    });

    // Cerrar cualquier dropdown si se hace click fuera
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.menu-item.dropdown')) {
        closeAllMenus();
      }
    });

    // Cerrar con Escape global
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllMenus();
      }
    });

    // Redetectar overflow al redimensionar la ventana y reconfigurar para móvil
    window.addEventListener('resize', () => {
      document.querySelectorAll('.nested .dropdown-menu.show').forEach(menu => {
        if (!isMobile() && !(menu.querySelector('a[href^="./area-educativa"]') || menu.querySelector('a[href^="./curso-ctt"]'))) {
          detectOverflow(menu);
        }
        if (menu.id === 'submenu-areas-educativas' || menu.id === 'submenu-terciario') {
          configureScrollableMenu(menu, menu.id);
        }
      });
    });
  }

  // FUNCIONES DEL BUSCADOR
  function toggleBuscador() {
    const visible = listaElementos.classList.contains('elemento-visible');
    if (visible) {
      cerrarBuscadorInterno();
    } else {
      const items = listaElementos.querySelectorAll(".elemento-de-busqueda");
      items.forEach(el => el.classList.remove("filtro"));
      
      listaElementos.classList.add('elemento-visible');
      botonBuscar.setAttribute('aria-expanded', true);
      inputBuscador.setAttribute('aria-expanded', true);
      inputBuscador.focus();
    }
  }

  function cerrarBuscadorInterno() {
    listaElementos.classList.remove("elemento-visible");
    botonBuscar.setAttribute('aria-expanded', false);
    inputBuscador.setAttribute('aria-expanded', false);
    inputBuscador.setAttribute("aria-activedescendant", "");
    inputBuscador.value = "";
    currentIndex = -1;
    
    const items = listaElementos.querySelectorAll(".elemento-de-busqueda");
    items.forEach(el => {
      el.classList.add("filtro");
      el.classList.remove("activo");
    });
  }

  function handleBusqueda(e) {
    const term = e.target.value.toLowerCase();
    const items = listaElementos.querySelectorAll(".elemento-de-busqueda");

    items.forEach(el => {
      const text = el.textContent.toLowerCase();
      el.classList.toggle("filtro", !text.includes(term));
    });

    const visibles = listaElementos.querySelectorAll(".elemento-de-busqueda:not(.filtro)");
    
    currentIndex = -1;
    inputBuscador.setAttribute("aria-activedescendant", "");
    
    items.forEach(el => el.classList.remove("activo"));
    
    if (visibles.length > 0) {
      listaElementos.classList.add("elemento-visible");
      botonBuscar.setAttribute('aria-expanded', true);
      inputBuscador.setAttribute('aria-expanded', true);
    } else {
      listaElementos.classList.remove("elemento-visible");
      botonBuscar.setAttribute('aria-expanded', false);
      inputBuscador.setAttribute('aria-expanded', false);
    }
  }

  function handleNavegacion(e) {
    const buscadorAbierto = listaElementos.classList.contains('elemento-visible');
    
    if (!buscadorAbierto) return;
    
    const visibles = [...listaElementos.querySelectorAll(".elemento-de-busqueda:not(.filtro)")];
    
    if (e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      
      if (visibles.length > 0) {
        setActiveOption(currentIndex + 1, visibles);
      }
      return false;
    }
    
    if (e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      
      if (visibles.length > 0) {
        setActiveOption(currentIndex - 1, visibles);
      }
      return false;
    }
    
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      cerrarBuscadorInterno();
    }
    
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      if (currentIndex >= 0 && visibles[currentIndex]) {
        visibles[currentIndex].querySelector("a").click();
      } else {
        const primer = document.querySelector(".elemento-de-busqueda:not(.filtro) a");
        if (primer) primer.click();
      }
    }
  }

  function setActiveOption(index, visibles = null) {
    if (!visibles) {
      visibles = [...listaElementos.querySelectorAll(".elemento-de-busqueda:not(.filtro)")];
    }
    
    if (visibles.length === 0) return;

    if (index < 0) index = visibles.length - 1;
    if (index >= visibles.length) index = 0;

    visibles.forEach(el => el.classList.remove("activo"));

    const activa = visibles[index];
    activa.classList.add("activo");
    inputBuscador.setAttribute("aria-activedescendant", activa.id);
    currentIndex = index;

    activa.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest'
    });
  }

  function handleClickFuera(e) {
    if (inputBuscador && !inputBuscador.contains(e.target) && 
        botonBuscar && !botonBuscar.contains(e.target) && 
        listaElementos && !listaElementos.contains(e.target)) {
      cerrarBuscadorInterno();
    }
  }

  // MENÚ HAMBURGUESA - VERSIÓN OPTIMIZADA
  function initializeHamburgerMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navButtons = document.getElementById('nav-buttons');

    if (!menuToggle || !navButtons) {
      console.warn('⚠️ Elementos del menú hamburguesa no encontrados');
      return;
    }

    const newMenuToggle = menuToggle.cloneNode(true);
    menuToggle.parentNode.replaceChild(newMenuToggle, menuToggle);

    newMenuToggle.setAttribute('aria-expanded', 'false');
    newMenuToggle.setAttribute('aria-controls', 'nav-buttons');
    
    newMenuToggle.addEventListener('click', function(event) {
      event.preventDefault();
      event.stopPropagation();
      
      const isCurrentlyExpanded = newMenuToggle.getAttribute('aria-expanded') === 'true';
      const newState = !isCurrentlyExpanded;
      
      newMenuToggle.classList.toggle('active', newState);
      navButtons.classList.toggle('show', newState);
      newMenuToggle.setAttribute('aria-expanded', newState.toString());
      
      if (newState) {
        setTimeout(() => {
          const firstMenuItem = navButtons.querySelector('a, button');
          if (firstMenuItem) {
            firstMenuItem.focus();
          }
        }, 100);
      }
    });
    
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        const isExpanded = newMenuToggle.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          newMenuToggle.classList.remove('active');
          navButtons.classList.remove('show');
          newMenuToggle.setAttribute('aria-expanded', 'false');
          newMenuToggle.focus();
        }
      }
    });
    
    document.addEventListener('click', function(e) {
      const isExpanded = newMenuToggle.getAttribute('aria-expanded') === 'true';
      const isMobile = window.innerWidth <= 768;
      
      if (isExpanded && isMobile && 
          !newMenuToggle.contains(e.target) && 
          !navButtons.contains(e.target)) {
        newMenuToggle.classList.remove('active');
        navButtons.classList.remove('show');
        newMenuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // FUNCIONES PARA SCROLL DE ÁREAS EDUCATIVAS Y TERCIARIO
  function addScrollIndicatorStyles() {
    if (!document.getElementById('scroll-indicator-styles')) {
      const style = document.createElement('style');
      style.id = 'scroll-indicator-styles';
      style.textContent = `
        .scrollable-menu {
          position: relative;
        }
        
        .scroll-indicator-top,
        .scroll-indicator-bottom {
          position: sticky;
          height: 8px;
          background: linear-gradient(to bottom, rgba(0,0,0,0.1), transparent);
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
          z-index: 10;
        }
        
        .scroll-indicator-top {
          top: 0;
          background: linear-gradient(to bottom, rgba(0,123,255,0.2), transparent);
        }
        
        .scroll-indicator-bottom {
          bottom: 0;
          background: linear-gradient(to top, rgba(0,123,255,0.2), transparent);
        }
        
        .scroll-indicator-top.visible,
        .scroll-indicator-bottom.visible {
          opacity: 1;
        }
        
        .has-scroll-content {
          padding-top: 2px;
          padding-bottom: 2px;
        }
      `;
      document.head.appendChild(style);
    }
  }

  function createSearchStatusRegion() {
    if (!document.getElementById('search-status')) {
      const statusRegion = document.createElement('div');
      statusRegion.id = 'search-status';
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
  }

  function enhanceSearchAccessibility() {
    createSearchStatusRegion();
    
    const statusRegion = document.getElementById('search-status');
    
    if (inputBuscador && statusRegion) {
      inputBuscador.addEventListener('input', function(e) {
        const term = e.target.value.toLowerCase();
        const items = document.querySelectorAll(".elemento-de-busqueda");
        let visibleCount = 0;

        items.forEach(el => {
          const text = el.textContent.toLowerCase();
          const matches = text.includes(term);
          el.classList.toggle("filtro", !matches);
          if (matches) visibleCount++;
        });

        const SEARCH_TIMEOUT = parseInt(localStorage.getItem('searchTimeout')) || 500;
        clearTimeout(statusRegion.timeout);
        statusRegion.timeout = setTimeout(() => {
          if (term.length > 0) {
            const statusMessage = visibleCount > 0 
              ? `${visibleCount} resultado${visibleCount !== 1 ? 's' : ''} encontrado${visibleCount !== 1 ? 's' : ''} para "${term}"` 
              : `No se encontraron resultados para "${term}"`;
            statusRegion.textContent = statusMessage;
          } else {
            statusRegion.textContent = '';
          }
        }, SEARCH_TIMEOUT);
      });
    }
  }

  function handleReducedMotion() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const style = document.createElement('style');
      style.textContent = `
        * {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      `;
      document.head.appendChild(style);
    }
  }

  // INICIALIZACIÓN PRINCIPAL
  function initialize() {
    console.log('🚀 Inicializando módulo buscador optimizado con soporte móvil mejorado...');
    
    addScrollIndicatorStyles();
    
    initializeBuscador();
    initializeDropdowns();
    initializeHamburgerMenu();
    enhanceSearchAccessibility();
    handleReducedMotion();
    
    console.log('✅ Módulo buscador inicializado completamente');
    console.log('📱 Soporte para menús desplegables en móvil configurado');
    console.log('📜 Scroll optimizado para menús de áreas educativas y terciario configurado');
    console.log('🔗 Enlaces directos de áreas educativas y terciario configurados correctamente');
  }

  // Ejecutar cuando el DOM esté listo
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }

})();

// Inicialización adicional para casos donde el script se carga después del DOM
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navButtons = document.getElementById('nav-buttons');
  
  if (menuToggle && navButtons && !menuToggle.hasAttribute('data-initialized')) {
    menuToggle.setAttribute('data-initialized', 'true');
    menuToggle.classList.remove('active');
    navButtons.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  
  const areaLinks = document.querySelectorAll('a[href^="./area-educativa"], a[href^="./curso-ctt"]');
  if (areaLinks.length > 0) {
    console.log(`🔗 ${areaLinks.length} enlaces directos detectados y listos para navegación`);
    
    areaLinks.forEach(link => {
      link.addEventListener('click', function(e) {
        const linkType = this.href.includes('area-educativa') ? 'área educativa' : 'curso terciario';
        console.log(`🎯 Navegando a ${linkType}: ${this.textContent.trim()} -> ${this.href}`);
      });
    });
  }
  
  // MEJORADO: Configurar menús scrolleables para móvil y escritorio
  const scrollableMenus = [
    { id: 'submenu-areas-educativas', name: 'áreas educativas' },
    { id: 'submenu-terciario', name: 'terciario' }
  ];
  
  scrollableMenus.forEach(({ id, name }) => {
    const menu = document.getElementById(id);
    if (menu) {
      menu.style.maxHeight = '280px';
      menu.style.overflowY = 'auto';
      menu.style.overflowX = 'hidden';
      menu.style.scrollBehavior = 'smooth';
      menu.classList.add('scrollable-menu');
      
      console.log(`📜 Menú de ${name} pre-configurado con scroll`);
    }
  });
  
  // NUEVO: Configurar indicadores de scroll en mobile responsivo
  const checkMobileScroll = () => {
    const isMobile = window.innerWidth <= 768;
    
    scrollableMenus.forEach(({ id }) => {
      const menu = document.getElementById(id);
      if (menu) {
        if (isMobile) {
          // En móvil, usar menos altura para mejor UX
          menu.style.maxHeight = '250px';
        } else {
          // En escritorio, usar altura completa
          menu.style.maxHeight = '280px';
        }
      }
    });
    
    console.log(`📱 Configuración responsive aplicada - Modo: ${isMobile ? 'móvil' : 'escritorio'}`);
  };
  
  checkMobileScroll();
  window.addEventListener('resize', checkMobileScroll);
  
  // NUEVO: Agregar soporte para cerrar menús al cambiar orientación en móvil
  window.addEventListener('orientationchange', function() {
    setTimeout(() => {
      // Cerrar todos los menús abiertos al cambiar orientación
      document.querySelectorAll('.dropdown-menu.show').forEach(menu => {
        menu.classList.remove('show');
        const btn = menu.parentElement?.querySelector('button');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      });
      
      // Reconfigurar scroll después del cambio de orientación
      checkMobileScroll();
    }, 500);
  });
  
  console.log('🎉 Sistema de navegación completamente inicializado y optimizado para móvil');
});
// Función global para expandir acordeón por ID (ya existe, pero la agregamos por si acaso)
if (typeof window.expandirAcordeonPorId !== 'function') {
  window.expandirAcordeonPorId = function(buttonId) {
    const button = document.getElementById(buttonId);
    if (button) {
      button.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => {
        button.click();
      }, 500);
    }
  };
}

console.log('🔗 Extensiones del sidebar agregadas a buscador.js');