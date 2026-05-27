// ==========================================
// Variables y funciones principales
// ==========================================

// Variable global para almacenar el tema actual
let temaActual;

// Función para cargar los archivos HTML de manera asíncrona
async function cargarComponente(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error al cargar el componente: ${response.statusText}`);
        }
        return await response.text();
    } catch (error) {
        console.error(`❌ Error al cargar ${url}:`, error);
        return null; // Devolver null para que el resto del código no falle
    }
}

// Función mejorada para cargar y insertar un componente HTML
async function loadComponent(elementId, componentUrl) {
    try {
        const response = await fetch(componentUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const html = await response.text();

        const targetElement = document.getElementById(elementId);
        if (targetElement) {
            targetElement.innerHTML = html;
        }

        // Si es el header, ejecutamos los scripts específicos
        if (elementId === "header-placeholder") {
            loadScript('./js/buscador.js');
            setTimeout(() => {
                actualizarLogoNav();
                const observer = new MutationObserver(actualizarLogoNav);
                observer.observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['data-bs-theme']
                });
            }, 100);
        }

        // Si es el footer, aplicamos los estilos específicos
        if (elementId === "footer-placeholder") {
            initializeFooterIcons();
        }

       // Si es el botón de tema, inicializamos su funcionalidad
if (elementId === "theme-toggle-placeholder") {
    setTimeout(() => {
        const isTechPage = detectTechPage();
        const isArtePage = detectArtePage();
        
        if (isTechPage) {
            console.log('🖥️ Página tecnológica detectada');
            // Ocultar placeholder estándar
            const container = document.getElementById('theme-toggle-placeholder');
            if (container) container.style.display = 'none';
            
            // Crear botón tecnológico
            setTimeout(createTechThemeButton, 100);

          } else if (isArtePage) {
            console.log('🎨 Página artística detectada');
            // Ocultar placeholder estándar
            const container = document.getElementById('theme-toggle-placeholder');
            if (container) container.style.display = 'none';
            
            // Crear botón artístico
            setTimeout(createArtisticThemeButton, 100);    
            
        } else {
            // Lógica original para páginas no tecnológicas
            let attempts = 0;
            const maxAttempts = 5;
            
            const tryInitialize = () => {
                attempts++;
                const button = document.getElementById('boton-tema');
                
                if (button) {
                    console.log(`✅ Botón encontrado en intento ${attempts}`);
                    initializeThemeToggle();
                } else if (attempts < maxAttempts) {
                    console.log(`⏳ Intento ${attempts}: Botón no encontrado, reintentando...`);
                    setTimeout(tryInitialize, 200 * attempts);
                } else {
                    console.error('⚠️ No se pudo inicializar el botón después de múltiples intentos');
                }
            };
            
            setTimeout(tryInitialize, 100);
        }
    }, 100);
}

        // Si es el preloader, inicializamos su funcionalidad
        if (elementId === "preloader-placeholder") {
            initializePreloader();
        }

    } catch (error) {
        console.error(`Error al cargar el componente ${componentUrl}:`, error);
    }
}

// Función para crear placeholders dinámicamente
function createPlaceholder(id, insertPosition = 'append') {
    if (document.getElementById(id)) {
        return;
    }

    const placeholder = document.createElement('div');
    placeholder.id = id;

    if (insertPosition === 'prepend') {
        document.body.insertBefore(placeholder, document.body.firstChild);
    } else {
        document.body.appendChild(placeholder);
    }
}

// Función para cargar dinámicamente archivos de script
function loadScript(src) {
    return new Promise((resolve, reject) => {
        // Verificar si el script ya existe
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve();
            return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = reject;
        document.body.appendChild(script);
    });
}

// ==========================================
// Funcionalidad del Header
// ==========================================

function actualizarLogoNav() {
    const html = document.documentElement;
    const tema = html.getAttribute('data-bs-theme');

    const logoEscritorio = document.querySelector('.nav-brand picture source[media="(min-width: 769px)"]');

    if (!logoEscritorio) return;

    if (tema === 'oscuro') {
        logoEscritorio.setAttribute('srcset', './img/header-modo-oscuro.webp');
    } else {
        logoEscritorio.setAttribute('srcset', './img/header.webp');
    }
}

// ==========================================
// Funcionalidad del Footer
// ==========================================

function initializeFooterIcons() {
    // Esperar un poco más para asegurar que el DOM se haya procesado completamente
    setTimeout(() => {
        fixSocialMediaIcons();
    }, 200);
}

function fixSocialMediaIcons() {
    // Definir los iconos que necesitamos verificar con múltiples selectores
    const iconsToFix = [{
        selectors: [
            '.wrapper .instagram svg',
            '.wrapper li.icon.instagram svg',
            '.wrapper .icon.instagram svg'
        ],
        name: 'Instagram',
        viewBox: '0 0 16 16',
        path: 'M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z'
    }, {
        selectors: [
            '.wrapper .youtube svg',
            '.wrapper li.icon.youtube svg',
            '.wrapper .icon.youtube svg'
        ],
        name: 'YouTube',
        viewBox: '0 0 576 512',
        path: 'M549.65 124.08a68.66 68.66 0 0 0-48.35-48.53C458.46 64 288 64 288 64S117.54 64 74.7 75.55a68.66 68.66 0 0 0-48.35 48.53C16 167.37 16 256 16 256s0 88.63 10.35 131.92a68.66 68.66 0 0 0 48.35 48.53C117.54 448 288 448 288 448s170.46 0 213.3-11.55a68.66 68.66 0 0 0 48.35-48.53C560 344.63 560 256 560 256s0-88.63-10.35-131.92zM232 336V176l142 80-142 80z'
    }];

    iconsToFix.forEach(iconData => {
        let iconElement = null;

        // Probar múltiples selectores hasta encontrar el elemento
        for (const selector of iconData.selectors) {
            iconElement = document.querySelector(selector);
            if (iconElement) break;
        }

        if (iconElement) {
            // Verificar si el SVG existe pero está vacío o mal formado
            const hasPath = iconElement.querySelector('path');
            const isEmpty = !iconElement.innerHTML.trim() || !hasPath;

            if (isEmpty) {
                // Limpiar el SVG completamente
                iconElement.innerHTML = '';

                // Configurar atributos del SVG
                iconElement.setAttribute('viewBox', iconData.viewBox);
                iconElement.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                iconElement.setAttribute('height', '1.2em');
                iconElement.setAttribute('fill', 'currentColor');

                // Crear y agregar el path
                const pathElement = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                pathElement.setAttribute('d', iconData.path);
                iconElement.appendChild(pathElement);
            }

            // Forzar re-renderizado
            iconElement.style.display = 'none';
            iconElement.offsetHeight;
            iconElement.style.display = '';
        } else {
            // Si es YouTube y no lo encontramos, vamos a crearlo desde cero
            if (iconData.name === 'YouTube') {
                const wrapper = document.querySelector('.wrapper');
                if (wrapper) {
                    // Crear el elemento li para YouTube
                    const youtubeItem = document.createElement('li');
                    youtubeItem.className = 'icon youtube';

                    // Crear el enlace
                    const youtubeLink = document.createElement('a');
                    youtubeLink.href = 'https://www.youtube.com/@UTU_Uruguay/videos';
                    youtubeLink.target = '_blank';
                    youtubeLink.rel = 'noopener noreferrer';
                    youtubeLink.setAttribute('aria-label', 'Ir al perfil de Youtube de la Escuela Técnica de Rocha');

                    // Crear el tooltip
                    const tooltip = document.createElement('span');
                    tooltip.className = 'tooltip';
                    tooltip.textContent = 'YouTube';

                    // Crear el SVG
                    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                    svg.setAttribute('viewBox', iconData.viewBox);
                    svg.setAttribute('height', '1.2em');
                    svg.setAttribute('fill', 'currentColor');

                    // Crear el path
                    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
                    path.setAttribute('d', iconData.path);
                    svg.appendChild(path);

                    // Ensamblar todo
                    youtubeLink.appendChild(tooltip);
                    youtubeLink.appendChild(svg);
                    youtubeItem.appendChild(youtubeLink);
                    wrapper.appendChild(youtubeItem);
                } else {
                    console.error('⚠️ Wrapper element not found, cannot create YouTube icon');
                }
            }
        }
    });
}

// ==========================================
// Funcionalidad de Preloader
// ==========================================

function initializePreloader() {
    const preloader = document.getElementById("preloader");
    const contenedorPreloader = document.getElementById("preloader-placeholder");

    if (!preloader) {
        return;
    }

    const logoContainer = document.querySelector(".logo-container");
    const parts = document.querySelectorAll(".logo-part");
    let pageLoaded = false;
    let firstCycleDone = false;

    // Ocultar contenido principal durante la carga
    const mainContent = document.querySelector('main');
    const headerContent = document.querySelector('header');

    if (mainContent) {
        mainContent.setAttribute('aria-hidden', 'true');
        mainContent.setAttribute('inert', '');
    }
    if (headerContent) {
        headerContent.setAttribute('aria-hidden', 'true');
        headerContent.setAttribute('inert', '');
    }

    // OCULTAR EL BOTÓN DE TEMA DURANTE EL PRELOADER
    const themeToggleContainer = document.getElementById('theme-toggle-placeholder');
    if (themeToggleContainer) {
        themeToggleContainer.style.display = 'none';
    }

    // Detecta cuando el contenido real de la página terminó de cargar
    window.addEventListener("load", function() {
        pageLoaded = true;
    });

    // TIMEOUT DE EMERGENCIA
    setTimeout(() => {
        if (!pageLoaded) {
            pageLoaded = true;
        }
    }, 5000);

    function resetPieces() {
        parts.forEach(p => {
            p.style.opacity = 0;
            p.style.transform = "";
        });
    }

    function playAnimation() {
        preloader.classList.remove("fade-pieces");
        preloader.classList.add("cycle");

        const animTime = 2400;

        setTimeout(() => {
            firstCycleDone = true;

            if (pageLoaded) {
                preloader.classList.add("hide");
                contenedorPreloader.classList.add("hide");

                setTimeout(() => {
                    // Restaurar accesibilidad del contenido
                    if (mainContent) {
                        mainContent.removeAttribute('aria-hidden');
                        mainContent.removeAttribute('inert');
                    }
                    if (headerContent) {
                        headerContent.removeAttribute('aria-hidden');
                        headerContent.removeAttribute('inert');
                    }

                    // MOSTRAR EL BOTÓN DE TEMA DESPUÉS DEL PRELOADER
                    if (themeToggleContainer) {
                        themeToggleContainer.style.display = '';
                    }

                    // Anuncio para lectores de pantalla
                    const announcement = document.createElement('div');
                    announcement.setAttribute('aria-live', 'polite');
                    announcement.setAttribute('aria-atomic', 'true');
                    announcement.className = 'sr-only';
                    announcement.textContent = 'Página cargada completamente';
                    document.body.appendChild(announcement);

                    setTimeout(() => {
                        if (announcement.parentNode) {
                            announcement.parentNode.removeChild(announcement);
                        }
                    }, 3000);
                }, 300);
            } else {
                preloader.classList.remove("cycle");
                preloader.classList.add("fade-pieces");

                setTimeout(() => {
                    resetPieces();
                    playAnimation();
                }, 500);
            }
        }, animTime);
    }

    playAnimation();
}


// ==========================================
// Funcionalidad de Botón de Tema
// ==========================================

// Función para aplicar los iconos correctos según el tema
function adjustIcons() {
    const isDarkMode = document.documentElement.getAttribute('data-bs-theme') === 'oscuro';
    const logos = document.querySelectorAll('#logo-escuela, #logo-utu');
    logos.forEach(logo => {
        if (logo) {
            if (isDarkMode) {
                if (logo.id === 'logo-escuela') {
                    logo.src = "/img/logos/logoo_blanco.webp";
                } else if (logo.id === 'logo-utu') {
                    logo.src = "/img/logos/utuo-blanco.webp";
                }
            } else {
                if (logo.id === 'logo-escuela') {
                    logo.src = "/img/logos/logoo.webp";
                } else if (logo.id === 'logo-utu') {
                    logo.src = "/img/logos/utuo.webp";
                }
            }
        }
    });

    const socialIcons = document.querySelectorAll('.social-icon img');
    socialIcons.forEach(icon => {
        if (icon) {
            const originalSrc = icon.getAttribute('data-original-src');
            const whiteSrc = icon.getAttribute('data-white-src');

            if (isDarkMode && whiteSrc) {
                icon.src = whiteSrc;
            } else if (!isDarkMode && originalSrc) {
                icon.src = originalSrc;
            }
        }
    });
}

// Función para detectar si estamos en una página especial que maneja su propio botón de tema
function isSpecialPage() {
    // Detectar página de Tecnología y Computación
    const techCSS = document.querySelector('link[href*="tecnologia-computacion.css"]');
    const isTechPage = document.title.includes('Tecnología') || document.title.includes('Computación');
    const hasTechBackground = document.querySelector('.tech-background');

    // Detectar página de Arte y Comunicación
    const arteCSS = document.querySelector('link[href*="arte-comunicacion.css"]');
    const isArtePage = document.title.includes('Arte') || document.title.includes('Comunicación');
    const hasArteElements = document.querySelector('.artistic-cursor') ||
        document.querySelector('.hero-arte') ||
        document.querySelector('.virtual-gallery') ||
        document.querySelector('.programs-section') ||
        document.querySelector('.paint-splash') ||
        document.querySelector('.geometric-shapes');

    // Detectar página de Educación Media Básica
    const educacionCSS = document.querySelector('link[href*="educacion-media-basica.css"]');
    const isEducacionPage = document.title.includes('Educación Media Básica - UTU Rocha') ||
        (document.title.includes('Educación') && document.title.includes('Básica'));
    const hasEducacionElements = document.querySelector('.educational-background') ||
        document.querySelector('.floating-elements') ||
        document.querySelector('.inspiration-particles') ||
        document.querySelector('#educational-cursor');

    // Unir todas las condiciones en una sola declaración de retorno
    return !!(techCSS || isTechPage || hasTechBackground ||
        arteCSS || isArtePage || hasArteElements ||
        educacionCSS || isEducacionPage || hasEducacionElements);
}
function detectArtePage() {
    const arteCSS = document.querySelector('link[href*="arte-comunicacion.css"]');
    const isArtePage = document.title.includes('Arte') || document.title.includes('Comunicación');
    const isArteURL = window.location.pathname.includes('arte') || 
                     window.location.pathname.includes('comunicacion') ||
                     window.location.href.includes('arte-comunicacion');
    
    return !!(arteCSS || isArtePage || isArteURL);
}
 /* Función para crear el botón de tema artístico*/
function createArtisticThemeButton() {
    // Verificar si ya existe el botón
    if (document.querySelector('.artistic-theme-container')) {
        console.log('🎨 Botón artístico ya existe');
        return;
    }
    
    console.log('🎨 Creando botón de tema artístico...');
    
    // Crear contenedor principal
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'artistic-theme-container container-boton-cambiar-tema';
    buttonContainer.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: -30px;
        z-index: 9999;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        width: 70px;
        height: 35px;
        display: flex;
        align-items: center;
        justify-content: center;
        filter: drop-shadow(0 8px 32px rgba(0, 179, 179, 0.25));
        animation: artisticFloat 6s ease-in-out infinite;
    `;
    
    // Crear toggle switch
    const toggleSwitch = document.createElement('div');
    toggleSwitch.className = 'toggle-switch artistic-theme';
    toggleSwitch.style.cssText = `
        position: relative;
        display: inline-block;
        width: 70px;
        height: 35px;
        cursor: pointer;
        user-select: none;
        transition: all 0.3s ease;
        background: linear-gradient(135deg, #f8f6f3 0%, rgba(248, 246, 243, 0.9) 50%, #f8f6f3 100%);
        border: 2px solid transparent;
        background-clip: padding-box;
        border-radius: 50px;
        overflow: hidden;
        box-shadow: 
            inset 0 2px 8px rgba(0, 0, 0, 0.1),
            0 4px 16px rgba(0, 179, 179, 0.2),
            0 0 0 1px rgba(255, 62, 142, 0.1);
    `;
    
    // Crear input checkbox
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'boton-tema';
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', 'Cambiar tema de la página');
    input.setAttribute('aria-checked', 'false');
    input.style.cssText = `
        opacity: 0;
        width: 0;
        height: 0;
        position: absolute;
    `;
    
    // Crear slider
    const slider = document.createElement('div');
    slider.className = 'slider';
    slider.style.cssText = `
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, 
            rgba(248, 246, 243, 0.9) 0%, 
            rgba(226, 232, 240, 0.8) 50%, 
            rgba(248, 246, 243, 0.9) 100%);
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.1);
        transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        border-radius: 50px;
        overflow: hidden;
    `;
    
    // Ensamblar elementos
    toggleSwitch.appendChild(input);
    toggleSwitch.appendChild(slider);
    buttonContainer.appendChild(toggleSwitch);
    
    // Agregar al DOM
    document.body.appendChild(buttonContainer);
    
    // Agregar estilos CSS dinámicos
    addArtisticButtonStyles();
    
    // Event listener para cambio de tema
    input.addEventListener('change', function(event) {
        event.stopPropagation();
        this.setAttribute('aria-checked', String(this.checked));
        
        // Crear efecto de explosión antes del cambio
        createArtisticThemeExplosion(buttonContainer);
        
        // Cambiar tema usando la función global
        cambiarTema(this);
        
        // Actualizar apariencia del botón
        updateArtisticButtonAppearance(this.checked, toggleSwitch, slider);
    });
    
    // Efectos hover
    toggleSwitch.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.08)';
        this.style.filter = 'drop-shadow(0 12px 40px rgba(0, 179, 179, 0.4))';
        createArtisticHoverWave(buttonContainer);
    });
    
    toggleSwitch.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1.05)';
        this.style.filter = 'drop-shadow(0 8px 32px rgba(0, 179, 179, 0.25))';
    });
    
    // Sincronizar estado inicial
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const shouldBeChecked = currentTheme === 'oscuro';
        input.checked = shouldBeChecked;
        input.setAttribute('aria-checked', String(shouldBeChecked));
        
        updateArtisticButtonAppearance(shouldBeChecked, toggleSwitch, slider);
    }, 100);
    
    // Observar cambios de tema para mantener sincronización
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                const currentTheme = document.documentElement.getAttribute('data-bs-theme');
                const shouldBeChecked = currentTheme === 'oscuro';
                
                if (input.checked !== shouldBeChecked) {
                    input.checked = shouldBeChecked;
                    input.setAttribute('aria-checked', String(shouldBeChecked));
                    updateArtisticButtonAppearance(shouldBeChecked, toggleSwitch, slider);
                }
            }
        });
    });
    
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bs-theme']
    });
    
    // Crear partículas orbitales
    createOrbitalParticles(buttonContainer);
    
    console.log('✅ Botón de tema artístico creado exitosamente');
    return buttonContainer;
}

/**
 * Función para actualizar la apariencia del botón artístico
 */
function updateArtisticButtonAppearance(isDarkMode, toggleSwitch, slider) {
    if (isDarkMode) {
        // Modo oscuro
        toggleSwitch.style.background = `linear-gradient(135deg, 
            #2d2d2d 0%, 
            rgba(45, 45, 45, 0.9) 50%, 
            #2d2d2d 100%)`;
        toggleSwitch.style.boxShadow = `
            inset 0 2px 8px rgba(0, 0, 0, 0.3),
            0 4px 20px rgba(255, 62, 142, 0.4),
            0 2px 12px rgba(123, 97, 255, 0.3),
            0 0 0 2px rgba(255, 62, 142, 0.3),
            0 0 15px rgba(255, 62, 142, 0.2)`;
        
        slider.style.background = `linear-gradient(135deg, 
            #2d2d2d 0%, 
            rgba(45, 45, 45, 0.9) 50%, 
            #2d2d2d 100%)`;
        
        // Actualizar icono a luna
        updateSliderIcon(slider, '🌙', isDarkMode);
        
    } else {
        // Modo claro
        toggleSwitch.style.background = `linear-gradient(135deg, 
            #f8f6f3 0%, 
            rgba(248, 246, 243, 0.9) 50%, 
            #f8f6f3 100%)`;
        toggleSwitch.style.boxShadow = `
            inset 0 2px 8px rgba(0, 0, 0, 0.1),
            0 4px 16px rgba(0, 179, 179, 0.2),
            0 0 0 1px rgba(255, 62, 142, 0.1)`;
        
        slider.style.background = `linear-gradient(135deg, 
            rgba(248, 246, 243, 0.9) 0%, 
            rgba(226, 232, 240, 0.8) 50%, 
            rgba(248, 246, 243, 0.9) 100%)`;
        
        // Actualizar icono a paleta
        updateSliderIcon(slider, '🎨', isDarkMode);
    }
}

/**
 * Función para actualizar el icono del slider
 */
function updateSliderIcon(slider, icon, isDarkMode) {
    // Eliminar icono anterior si existe
    const existingIcon = slider.querySelector('.theme-icon');
    if (existingIcon) {
        existingIcon.remove();
    }
    
    // Crear nuevo icono
    const iconElement = document.createElement('div');
    iconElement.className = 'theme-icon';
    iconElement.textContent = icon;
    iconElement.style.cssText = `
        position: absolute;
        top: 4px;
        left: ${isDarkMode ? '35px' : '4px'};
        width: 27px;
        height: 27px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        z-index: 3;
        transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        opacity: ${isDarkMode ? '0.9' : '0.8'};
        pointer-events: none;
        transform-origin: center;
        ${isDarkMode ? 'color: #ff3e8e; text-shadow: 0 0 8px rgba(255, 62, 142, 0.6); transform: rotate(360deg) scale(1.1);' : ''}
    `;
    
    slider.appendChild(iconElement);
}

/**
 * Función para crear partículas orbitales
 */
function createOrbitalParticles(container) {
    const particleContainer = document.createElement('div');
    particleContainer.className = 'theme-button-particles';
    particleContainer.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 90px;
        height: 90px;
        transform: translate(-50%, -50%);
        pointer-events: none;
        border-radius: 50%;
        z-index: 1;
    `;
    
    container.appendChild(particleContainer);
    
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff'];
    for (let i = 0; i < 4; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: ${colors[i]};
            border-radius: 50%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            opacity: 0.6;
            z-index: 2;
        `;
        
        const radius = 40 + (i * 5);
        const duration = 3000 + (i * 500);
        
        particle.animate([{
            transform: `translate(-50%, -50%) rotate(0deg) translateX(${radius}px) rotate(0deg)`
        }, {
            transform: `translate(-50%, -50%) rotate(360deg) translateX(${radius}px) rotate(-360deg)`
        }], {
            duration: duration,
            iterations: Infinity,
            easing: 'linear'
        });
        
        particleContainer.appendChild(particle);
    }
}

/**
 * Función para crear efecto de onda en hover
 */
function createArtisticHoverWave(container) {
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        width: 60px;
        height: 60px;
        border: 2px solid #00B3B3;
        border-radius: 50%;
        opacity: 0.5;
        pointer-events: none;
        transform: translate(-50%, -50%);
        z-index: 1;
    `;
    
    container.appendChild(wave);
    
    wave.animate([{
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: 0.5,
        borderWidth: '3px'
    }, {
        transform: 'translate(-50%, -50%) scale(1.4)',
        opacity: 0.4,
        borderWidth: '2px'
    }, {
        transform: 'translate(-50%, -50%) scale(1.8)',
        opacity: 0,
        borderWidth: '1px'
    }], {
        duration: 1000,
        easing: 'ease-out'
    }).onfinish = () => {
        if (wave.parentNode) {
            wave.parentNode.removeChild(wave);
        }
    };
}

/**
 * Función para crear explosión de partículas al cambiar tema
 */
function createArtisticThemeExplosion(container) {
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff', '#10b981'];
    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 6 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const angle = (i / 12) * Math.PI * 2;
        const velocity = 50 + Math.random() * 30;
        
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            transform: translate(-50%, -50%);
        `;
        
        document.body.appendChild(particle);
        
        const finalX = centerX + Math.cos(angle) * velocity;
        const finalY = centerY + Math.sin(angle) * velocity;
        
        particle.animate([{
            left: centerX + 'px',
            top: centerY + 'px',
            opacity: 1,
            transform: 'translate(-50%, -50%) scale(1)'
        }, {
            left: finalX + 'px',
            top: finalY + 'px',
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(0.3)'
        }], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        };
    }
}

/**
 * Función para agregar estilos CSS necesarios para el botón artístico
 */
function addArtisticButtonStyles() {
    const styleId = 'artistic-theme-button-styles';
    
    if (document.getElementById(styleId)) {
        return;
    }
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        /* Animaciones para el botón artístico */
        @keyframes artisticFloat {
            0%, 100% { transform: translateY(0px) translateX(-20px) rotate(0deg); }
            25% { transform: translateY(-5px) translateX(20px) rotate(0.5deg); }
            50% { transform: translateY(-3px) translateX(-20px) rotate(-0.5deg); }
            75% { transform: translateY(-4px) translateX(20px) rotate(0.3deg); }
        }
        
        @keyframes artisticBorderFlow {
            0%, 100% { 
                background-position: 0% 50%;
                opacity: 0.6;
            }
            50% { 
                background-position: 100% 50%;
                opacity: 0.8;
            }
        }
        
        @keyframes breathe {
            0%, 100% { 
                filter: drop-shadow(0 8px 32px rgba(0, 179, 179, 0.25));
                transform: scale(1);
            }
            50% { 
                filter: drop-shadow(0 10px 36px rgba(0, 179, 179, 0.35));
                transform: scale(1.02);
            }
        }
        
        @keyframes organicPulse {
            0%, 100% { 
                opacity: 0.15;
                transform: scale(1) rotate(15deg);
            }
            50% { 
                opacity: 0.3;
                transform: scale(1.1) rotate(25deg);
            }
        }
        
        @keyframes activePulse {
            0%, 100% { 
                box-shadow: 
                    0 4px 20px rgba(255, 62, 142, 0.4),
                    0 2px 12px rgba(123, 97, 255, 0.3),
                    inset 0 1px 3px rgba(255, 255, 255, 0.1),
                    0 0 0 2px rgba(255, 62, 142, 0.3),
                    0 0 15px rgba(255, 62, 142, 0.2);
            }
            50% { 
                box-shadow: 
                    0 4px 24px rgba(255, 62, 142, 0.6),
                    0 2px 16px rgba(123, 97, 255, 0.4),
                    inset 0 1px 3px rgba(255, 255, 255, 0.1),
                    0 0 0 2px rgba(255, 62, 142, 0.4),
                    0 0 20px rgba(255, 62, 142, 0.3);
            }
        }
        
        /* Borde animado para el toggle switch */
        .artistic-theme::before {
            content: '';
            position: absolute;
            top: -1px;
            left: -1px;
            right: -1px;
            bottom: -1px;
            background: linear-gradient(45deg, 
                #00B3B3 0%,
                #ff3e8e 25%,
                #ff7a00 50%,
                #7b61ff 75%,
                #00B3B3 100%);
            background-size: 300% 300%;
            border-radius: 50px;
            z-index: -1;
            animation: artisticBorderFlow 8s ease-in-out infinite;
            opacity: 0.6;
        }
        
        /* Textura de lienzo */
        .artistic-theme::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-image: 
                radial-gradient(ellipse 3px 2px at 20% 30%, rgba(0, 179, 179, 0.08), transparent),
                radial-gradient(ellipse 2px 4px at 80% 20%, rgba(255, 62, 142, 0.06), transparent),
                radial-gradient(ellipse 4px 2px at 40% 80%, rgba(255, 122, 0, 0.07), transparent),
                radial-gradient(ellipse 2px 3px at 70% 60%, rgba(123, 97, 255, 0.05), transparent);
            border-radius: inherit;
            pointer-events: none;
        }
        
        /* Control deslizante con efectos especiales */
        .artistic-theme .slider:before {
            content: '';
            position: absolute;
            height: 27px;
            width: 27px;
            left: 4px;
            bottom: 4px;
            background: linear-gradient(135deg, 
                #ffffff 0%, 
                #f8f6f3 50%, 
                #ffffff 100%);
            box-shadow: 
                0 4px 16px rgba(0, 179, 179, 0.3),
                0 2px 8px rgba(255, 62, 142, 0.2),
                inset 0 1px 3px rgba(255, 255, 255, 0.8),
                0 0 0 2px rgba(0, 179, 179, 0.1);
            transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            border-radius: 50%;
        }
        
        /* Estado checked del slider */
        .artistic-theme input:checked + .slider:before {
            transform: translateX(35px);
            background: linear-gradient(135deg, 
                #2d2d2d 0%, 
                #1f2937 50%, 
                #2d2d2d 100%);
            box-shadow: 
                0 4px 20px rgba(255, 62, 142, 0.4),
                0 2px 12px rgba(123, 97, 255, 0.3),
                inset 0 1px 3px rgba(255, 255, 255, 0.1),
                0 0 0 2px rgba(255, 62, 142, 0.3),
                0 0 15px rgba(255, 62, 142, 0.2);
            animation: activePulse 3s ease-in-out infinite;
        }
        
        /* Efectos hover */
        .artistic-theme:hover {
            transform: scale(1.08);
            filter: drop-shadow(0 12px 40px rgba(0, 179, 179, 0.4));
        }
        
        .artistic-theme:hover::before {
            animation-duration: 4s;
            opacity: 0.9;
        }
        
        /* Accesibilidad */
        .artistic-theme:focus-within {
            outline: 3px solid #ff3e8e;
            outline-offset: 6px;
            box-shadow: 
                inset 0 2px 8px rgba(0, 0, 0, 0.1),
                0 4px 16px rgba(0, 179, 179, 0.2),
                0 0 0 1px rgba(255, 62, 142, 0.1),
                0 0 20px rgba(255, 62, 142, 0.3);
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .artistic-theme-container {
                bottom: 20px !important;
                right: 20px !important;
                width: 65px !important;
                height: 32px !important;
            }
            
            .artistic-theme {
                width: 65px !important;
                height: 32px !important;
            }
            
            .artistic-theme input:checked + .slider:before {
                transform: translateX(31px) !important;
            }
            
            .artistic-theme .theme-icon {
                width: 24px !important;
                height: 24px !important;
                font-size: 11px !important;
            }
        }
        
        @media (max-width: 480px) {
            .artistic-theme-container {
                bottom: 15px !important;
                right: 15px !important;
                width: 60px !important;
                height: 30px !important;
            }
            
            .artistic-theme {
                width: 60px !important;
                height: 30px !important;
            }
            
            .artistic-theme input:checked + .slider:before {
                transform: translateX(28px) !important;
            }
            
            .artistic-theme .theme-icon {
                width: 22px !important;
                height: 22px !important;
                font-size: 10px !important;
            }
        }
        
        /* Modo reducido de movimiento */
        @media (prefers-reduced-motion: reduce) {
            .artistic-theme-container {
                animation: none !important;
            }
            
            .artistic-theme::before {
                animation: none !important;
            }
            
            .artistic-theme input:checked + .slider:before {
                animation: none !important;
            }
        }
    `;
    
    document.head.appendChild(style);
}

// Función para detectar página de Educación
function detectEducacionPage() {
    // 1. Detectar por CSS específico
    const educacionCSS = document.querySelector('link[href*="educacion-media-basica.css"]');

    // 2. Detectar por título de la página
    const isEducacionPage = document.title.includes('Educación Media Básica - UTU Rocha') ||
        (document.title.includes('Educación') && document.title.includes('Básica')) ||
        (document.title.includes('EducaciÓn') && document.title.includes('BÁsica'));

    // 3. Detectar por URL
    const isEducacionURL = window.location.pathname.includes('educacion-media-basica') ||
        window.location.pathname.includes('educacion') ||
        window.location.href.includes('educacion-media-basica');


    // 5. Detectar por variables CSS específicas
    const rootStyles = getComputedStyle(document.documentElement);
    const hasEducacionVars = rootStyles.getPropertyValue('--primary-green').trim() !== '' ||
        rootStyles.getPropertyValue('--primary-blue').trim() !== '';

    console.log('🎓 Detectando página de Educación:', {
        educacionCSS: !!educacionCSS,
        isEducacionPage,
        isEducacionURL,
        hasEducacionElements: !!document.querySelector('.educational-background'),
        hasEducacionVars,
        pathname: window.location.pathname,
        title: document.title
    });

    return !!(educacionCSS || isEducacionPage || isEducacionURL || hasEducacionVars);
}
// ==========================================
// Funcionalidad de Botón de Tema Tecnológico
// ==========================================

// Función para detectar página de Tecnología y Computación
function detectTechPage() {
    const techCSS = document.querySelector('link[href*="tecnologia-computacion.css"]');
    const isTechPage = document.title.includes('Tecnología') || 
                      document.title.includes('Computación') ||
                      document.title.includes('TecnologÃ­a') || 
                      document.title.includes('ComputaciÃ³n');
    const isTechURL = window.location.pathname.includes('tecnologia') ||
                     window.location.pathname.includes('computacion') ||
                     window.location.href.includes('tecnologia-computacion');
    const hasTechElements = document.querySelector('.tech-background') ||
                           document.querySelector('#particles');
                          
    
    return !!(techCSS || isTechPage || isTechURL || hasTechElements);
}

// Función para crear el botón tecnológico
function createTechThemeButton() {
    // Verificar si ya existe el botón
    if (document.querySelector('.tech-theme-container')) {
        console.log('🔧 Botón tecnológico ya existe');
        return;
    }
    
    console.log('🚀 Creando botón de tema tecnológico...');
    
    // Crear contenedor principal
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'tech-theme-container';
    buttonContainer.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        z-index: 1000;
        opacity: 0;
        transform: scale(0.8) rotate(-90deg);
    `;
    
    // Crear botón circular
    const circularButton = document.createElement('div');
    circularButton.className = 'tech-circular-button';
    circularButton.id = 'theme-button';
    
    // Crear input checkbox
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'boton-tema'; // Usar el mismo ID para compatibilidad con cambiarTema()
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', 'Cambiar tema de la página');
    input.setAttribute('aria-checked', 'false');
    
    // Crear SVG con iconos de sol y luna
    const themeSVG = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    themeSVG.setAttribute('class', 'theme-icon');
    themeSVG.setAttribute('viewBox', '0 0 24 24');
    themeSVG.setAttribute('fill', 'none');
    themeSVG.setAttribute('stroke', 'currentColor');
    themeSVG.setAttribute('stroke-width', '2');
    themeSVG.setAttribute('stroke-linecap', 'round');
    themeSVG.setAttribute('stroke-linejoin', 'round');
    
    // Crear grupo del icono del sol
    const sunGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    sunGroup.setAttribute('class', 'sun-icon');
    
    // Círculo central del sol
    const sunCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    sunCircle.setAttribute('cx', '12');
    sunCircle.setAttribute('cy', '12');
    sunCircle.setAttribute('r', '4');
    sunCircle.setAttribute('fill', 'currentColor');
    
    // Rayos del sol
    const sunRays = [
        'M12 2v2',  // arriba
        'M12 20v2', // abajo
        'M4.93 4.93l1.41 1.41', // diagonal superior izquierda
        'M17.66 17.66l1.41 1.41', // diagonal inferior derecha
        'M2 12h2', // izquierda
        'M20 12h2', // derecha
        'M6.34 17.66l-1.41 1.41', // diagonal inferior izquierda
        'M19.07 4.93l-1.41 1.41' // diagonal superior derecha
    ];
    
    sunRays.forEach(rayPath => {
        const ray = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        ray.setAttribute('d', rayPath);
        ray.setAttribute('stroke', 'currentColor');
        ray.setAttribute('stroke-width', '2');
        ray.setAttribute('stroke-linecap', 'round');
        sunGroup.appendChild(ray);
    });
    
    sunGroup.appendChild(sunCircle);
    
    // Crear icono de la luna
    const moonPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    moonPath.setAttribute('class', 'moon-icon');
    moonPath.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
    moonPath.setAttribute('fill', 'currentColor');
    moonPath.style.opacity = '0';
    moonPath.style.transform = 'rotate(-90deg) scale(0.8)';
    moonPath.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Configurar transiciones para el sol
    sunGroup.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Ensamblar SVG
    themeSVG.appendChild(sunGroup);
    themeSVG.appendChild(moonPath);
    
    // Ensamblar botón
    circularButton.appendChild(input);
    circularButton.appendChild(themeSVG);
    buttonContainer.appendChild(circularButton);
    
    // Agregar al DOM
    document.body.appendChild(buttonContainer);
    
    // Event listener para cambio de tema
    input.addEventListener('change', function(event) {
        event.stopPropagation();
        this.setAttribute('aria-checked', String(this.checked));
        
        // Usar la función global cambiarTema (ya centralizada)
        cambiarTema(this);
        
        // Cambiar iconos con animación
        updateTechButtonIcons(this.checked, sunGroup, moonPath, circularButton);
        
        // Crear efecto de partículas al cambiar tema
        createTechThemeChangeEffect(circularButton);
    });
    
    // Animación de entrada
    setTimeout(() => {
        buttonContainer.style.animation = 'techButtonAppear 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    }, 500);
    
    // Sincronizar estado inicial
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const shouldBeChecked = currentTheme === 'oscuro';
        input.checked = shouldBeChecked;
        input.setAttribute('aria-checked', String(shouldBeChecked));
        
        updateTechButtonIcons(shouldBeChecked, sunGroup, moonPath, circularButton);
    }, 100);
    
    // Observar cambios de tema para mantener sincronización
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                const currentTheme = document.documentElement.getAttribute('data-bs-theme');
                const shouldBeChecked = currentTheme === 'oscuro';
                
                if (input.checked !== shouldBeChecked) {
                    input.checked = shouldBeChecked;
                    input.setAttribute('aria-checked', String(shouldBeChecked));
                    updateTechButtonIcons(shouldBeChecked, sunGroup, moonPath, circularButton);
                }
            }
        });
    });
    
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bs-theme']
    });
    
    // Agregar estilos CSS si no existen
    addTechButtonStyles();
    
    console.log('✅ Botón de tema tecnológico creado exitosamente');
    return buttonContainer;
}

/**
 * Función para actualizar los iconos del botón tecnológico
 */
function updateTechButtonIcons(isDarkMode, sunGroup, moonPath, circularButton) {
    if (isDarkMode) {
        // Modo oscuro: mostrar luna
        circularButton.classList.add('dark-mode');
        sunGroup.style.opacity = '0';
        sunGroup.style.transform = 'rotate(90deg) scale(0.8)';
        moonPath.style.opacity = '1';
        moonPath.style.transform = 'rotate(0deg) scale(1)';
    } else {
        // Modo claro: mostrar sol
        circularButton.classList.remove('dark-mode');
        sunGroup.style.opacity = '1';
        sunGroup.style.transform = 'rotate(0deg) scale(1)';
        moonPath.style.opacity = '0';
        moonPath.style.transform = 'rotate(-90deg) scale(0.8)';
    }
}

/**
 * Función para crear efecto de partículas al cambiar tema
 */
function createTechThemeChangeEffect(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const colors = ['#00d4ff', '#7c3aed', '#ff0080', '#00ff88'];
    
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 4px;
            height: 4px;
            background: ${color};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10001;
            box-shadow: 0 0 8px ${color};
        `;
        
        document.body.appendChild(particle);
        
        const angle = (i / 8) * Math.PI * 2;
        const distance = 50 + Math.random() * 30;
        const finalX = centerX + Math.cos(angle) * distance;
        const finalY = centerY + Math.sin(angle) * distance;
        
        particle.animate([
            {
                left: centerX + 'px',
                top: centerY + 'px',
                opacity: 1,
                transform: 'scale(1)'
            },
            {
                left: finalX + 'px',
                top: finalY + 'px',
                opacity: 0,
                transform: 'scale(0.3)'
            }
        ], {
            duration: 600,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        };
    }
}

/**
 * Función para agregar los estilos CSS necesarios - VERSIÓN COMPLETA
 */
function addTechButtonStyles() {
    const styleId = 'tech-theme-button-styles';
    
    // Verificar si los estilos ya existen
    if (document.getElementById(styleId)) {
        return;
    }
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        /* Animaciones principales */
        @keyframes techButtonAppear {
            0% {
                opacity: 0;
                transform: scale(0.5) rotate(180deg);
            }
            50% {
                opacity: 0.8;
                transform: scale(1.1) rotate(90deg);
            }
            100% {
                opacity: 1;
                transform: scale(1) rotate(0deg);
            }
        }
        
        @keyframes pulseGlow {
            0%, 100% {
                box-shadow: 
                    0 0 20px rgba(0, 212, 255, 0.4),
                    0 0 40px rgba(0, 212, 255, 0.2),
                    inset 0 2px 4px rgba(255, 255, 255, 0.1);
            }
            50% {
                box-shadow: 
                    0 0 30px rgba(0, 212, 255, 0.6),
                    0 0 60px rgba(0, 212, 255, 0.3),
                    inset 0 2px 4px rgba(255, 255, 255, 0.2);
            }
        }
        
        @keyframes sunRotate {
            from {
                transform: rotate(0deg) scale(1);
            }
            to {
                transform: rotate(360deg) scale(1);
            }
        }
        
        @keyframes moonPulse {
            0%, 100% {
                opacity: 1;
                transform: rotate(0deg) scale(1);
            }
            50% {
                opacity: 0.8;
                transform: rotate(5deg) scale(1.05);
            }
        }
        
        /* Contenedor principal */
        .tech-theme-container {
            position: fixed !important;
            top: 2rem !important;
            right: 2rem !important;
            z-index: 10000 !important;
            opacity: 0;
            animation: techButtonAppear 1s ease 0.5s forwards;
        }
        
        /* Botón circular principal */
        .tech-circular-button {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: linear-gradient(135deg, 
                rgba(15, 23, 42, 0.9) 0%, 
                rgba(30, 41, 59, 0.9) 50%, 
                rgba(15, 23, 42, 0.9) 100%);
            border: 2px solid rgba(0, 212, 255, 0.5);
            cursor: pointer;
            position: relative;
            overflow: hidden;
            transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            justify-content: center;
            user-select: none;
            box-shadow: 
                0 0 20px rgba(0, 212, 255, 0.4),
                0 0 40px rgba(0, 212, 255, 0.2),
                inset 0 2px 4px rgba(255, 255, 255, 0.1);
        }
        
        /* Input checkbox oculto */
        .tech-circular-button input[type="checkbox"] {
            position: absolute;
            opacity: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            cursor: pointer;
            z-index: 2;
        }
        
        /* Iconos del tema */
        .tech-circular-button .theme-icon {
            width: 28px;
            height: 28px;
            transition: all 400ms ease;
            filter: drop-shadow(0 0 8px rgba(253, 184, 19, 0.6));
            z-index: 1;
        }
        
        .tech-circular-button .sun-icon,
        .tech-circular-button .moon-icon {
            transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
            transform-origin: center;
        }
        
        .tech-circular-button .sun-icon {
            opacity: 1;
            transform: rotate(0deg) scale(1);
        }
        
        .tech-circular-button .sun-icon circle {
            fill: #FDB813;
            transition: fill 300ms ease;
        }
        
        .tech-circular-button .sun-icon path {
            stroke: #FDB813;
            stroke-width: 2;
            stroke-linecap: round;
            transition: stroke 300ms ease;
        }
        
        .tech-circular-button .moon-icon {
            opacity: 0;
            transform: rotate(-90deg) scale(0.8);
            fill: #E2E8F0;
        }
        
        /* Estados hover */
        .tech-circular-button:hover {
            transform: scale(1.1);
            border-color: rgba(0, 212, 255, 0.8);
            animation: pulseGlow 2s infinite;
        }
        
        .tech-circular-button:hover .theme-icon {
            transform: scale(1.1);
        }
        
        .tech-circular-button:hover .sun-icon circle {
            fill: #ffffff;
        }
        
        .tech-circular-button:hover .sun-icon path {
            stroke: #ffffff;
        }
        
        .tech-circular-button:hover .moon-icon {
            fill: #ffffff;
        }
        
        .tech-circular-button:hover .sun-icon {
            animation: sunRotate 2s linear infinite;
        }
        
        /* Modo oscuro */
        .tech-circular-button.dark-mode {
            background: linear-gradient(135deg, 
                rgba(30, 27, 75, 0.9) 0%, 
                rgba(88, 28, 135, 0.9) 50%, 
                rgba(30, 27, 75, 0.9) 100%);
            border-color: rgba(255, 0, 128, 0.6);
            box-shadow: 
                0 0 20px rgba(255, 0, 128, 0.4),
                0 0 40px rgba(255, 0, 128, 0.2),
                inset 0 2px 4px rgba(255, 255, 255, 0.1);
        }
        
        .tech-circular-button.dark-mode .theme-icon {
            fill: #ffffff;
            filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
        }
        
        .tech-circular-button.dark-mode .moon-icon {
            fill: #E2E8F0;
        }
        
        .tech-circular-button.dark-mode:hover .moon-icon {
            animation: moonPulse 2s ease-in-out infinite;
        }
        
        /* Partículas cósmicas */
        .tech-circular-button::after {
            content: '';
            position: absolute;
            inset: -8px;
            border-radius: 50%;
            background: conic-gradient(
                rgba(0, 212, 255, 0.1),
                rgba(124, 58, 237, 0.1),
                rgba(255, 0, 128, 0.1),
                rgba(0, 212, 255, 0.1)
            );
            opacity: 0;
            transition: opacity 400ms ease;
            z-index: -1;
            animation: sunRotate 8s linear infinite;
        }
        
        .tech-circular-button:hover::after {
            opacity: 1;
        }
        
        /* Efecto de activación */
        .tech-circular-button::before {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: 50%;
            background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            opacity: 0;
            transition: opacity 200ms ease;
        }
        
        .tech-circular-button:active::before {
            opacity: 1;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .tech-theme-container {
                top: 1.5rem !important;
                right: 1.5rem !important;
            }
            
            .tech-circular-button {
                width: 50px;
                height: 50px;
            }
            
            .tech-circular-button .theme-icon {
                width: 24px;
                height: 24px;
            }
        }
        
        /* Modo reducido de movimiento */
        @media (prefers-reduced-motion: reduce) {
            .tech-circular-button .sun-icon,
            .tech-circular-button .moon-icon {
                transition: opacity 200ms ease !important;
                transform: none !important;
            }
            
            .tech-circular-button:hover .sun-icon {
                animation: none !important;
            }
            
            .tech-circular-button.dark-mode:hover .moon-icon {
                animation: none !important;
            }
            
            .tech-circular-button::after {
                animation: none !important;
            }
            
            @keyframes techButtonAppear {
                0% { opacity: 0; }
                100% { opacity: 1; }
            }
        }
    `;
    
    document.head.appendChild(style);
}


// Función para inicializar la funcionalidad del botón de tema - MEJORADA
function initializeThemeToggle() {
    const themeToggle = document.getElementById('boton-tema');

    if (!themeToggle) {
        console.warn('⚠ No se encontró el botón de tema');
        return;
    }

    console.log('🎛️ Inicializando botón de tema...');

    // Detectar tipo de página especial
    const isArtePage = detectArtePage();
    const isEducacionPage = detectEducacionPage();
    const isTechPage = detectTechPage();

    console.log('🎨 Es página de Arte:', isArtePage);
    console.log('🎓 Es página de Educación:', isEducacionPage);


    // Aplicar estilos especiales según el tipo de página
    if (isArtePage) {
        console.log('✨ Aplicando estilos artísticos al botón de tema');

        const toggleSwitch = themeToggle.closest('.toggle-switch');
        if (toggleSwitch) {
            toggleSwitch.classList.add('artistic-theme');
            console.log('✅ Clase artistic-theme agregada al toggle-switch');
        } else {
            themeToggle.classList.add('artistic-theme');
            console.log('⚠️ Fallback: Clase agregada al checkbox directamente');
        }

        const container = themeToggle.closest('.container-boton-cambiar-tema');
        if (container) {
            container.classList.add('artistic-container');
            console.log('✅ Clase artistic-container agregada al contenedor');
        }

        createArtisticThemeEffects(themeToggle);

    } else if (isEducacionPage) {
        console.log('📚 Aplicando estilos educativos al botón de tema');

        const container = themeToggle.closest('.container-boton-cambiar-tema') ||
            document.getElementById('theme-toggle-placeholder');

        if (container) {
            container.style.display = 'none';

            setTimeout(() => {
                createEducationalThemeButton();
                console.log('✅ Botón educativo creado');
            }, 100);
        }

        return; // Salir temprano porque usamos botón personalizado
    }

    // Limpiar event listeners previos
    try {
        themeToggle.removeEventListener("change", cambiarTema);
        themeToggle.removeEventListener("click", cambiarTema);
    } catch (e) {
        // no crítico si falla
    }

    // USAR EVENTO 'change' EN LUGAR DE 'click' PARA CHECKBOX
    themeToggle.addEventListener("change", function(event) {
        try {
            event.stopImmediatePropagation();
        } catch (e) {}
        if (isArtePage) {
            window.cambiarTema(this);
        } else {
            cambiarTema(this);
        }
    });

    // Mantener aria-checked siempre sincronizado
    themeToggle.addEventListener('input', function() {
        this.setAttribute('aria-checked', String(this.checked));
    });

    // Aplicar tema guardado al cargar
    setTimeout(() => {
        colocarTema();
    }, 100);

    console.log('🎛️ Botón de tema inicializado correctamente');
}



function createEducationalThemeChangeParticles() {
    const button = document.querySelector('.educational-theme-button');
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const isLightMode = document.documentElement.getAttribute('data-bs-theme') === 'claro';
    const particles = isLightMode ? ['☀️', '✨', '💫', '⭐'] : ['🌙', '✨', '🌟', '💙'];

    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        const icon = particles[Math.floor(Math.random() * particles.length)];

        particle.textContent = icon;
        particle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: ${Math.random() * 10 + 12}px;
            pointer-events: none;
            z-index: 10001;
            opacity: 0.8;
            transform: translate(-50%, -50%);
        `;

        document.body.appendChild(particle);

        const angle = (i / 6) * Math.PI * 2;
        const velocity = 80 + Math.random() * 40;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        particle.animate([{
            left: centerX + 'px',
            top: centerY + 'px',
            opacity: 0.8,
            transform: 'translate(-50%, -50%) scale(0.5)'
        }, {
            left: (centerX + vx * 0.6) + 'px',
            top: (centerY + vy * 0.6) + 'px',
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(1.5)'
        }], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// Función para crear efectos adicionales en el botón de tema artístico
function createArtisticThemeEffects(themeToggle) {
    console.log('Creando efectos artísticos para el botón');

    const container = themeToggle.closest('.container-boton-cambiar-tema');
    if (!container) {
        console.warn('No se encontró el contenedor del botón');
        return;
    }

    // Asegurarse de que el contenedor tenga posición relativa
    container.style.position = 'relative';
    container.style.display = 'inline-block';

    // Crear partículas que orbiten alrededor del botón
    const particleContainer = document.createElement('div');
    particleContainer.className = 'theme-button-particles';
    particleContainer.setAttribute('aria-hidden', 'true');

    Object.assign(particleContainer.style, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '120px',
        height: '120px',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
        borderRadius: '50%',
        zIndex: '1'
    });

    container.appendChild(particleContainer);

    // Crear partículas orbitales
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff'];
    for (let i = 0; i < 4; i++) {
        const particle = document.createElement('div');
        Object.assign(particle.style, {
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: colors[i],
            borderRadius: '50%',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: '0.6',
            zIndex: '2'
        });

        const radius = 40 + (i * 5);
        const duration = 3000 + (i * 500);

        const animation = particle.animate([{
            transform: `translate(-50%, -50%) rotate(0deg) translateX(${radius}px) rotate(0deg)`
        }, {
            transform: `translate(-50%, -50%) rotate(360deg) translateX(${radius}px) rotate(-360deg)`
        }], {
            duration: duration,
            iterations: Infinity,
            easing: 'linear'
        });

        particleContainer.appendChild(particle);
    }

    const toggleSwitch = container.querySelector('.toggle-switch');
    const hoverTarget = toggleSwitch || container;

    hoverTarget.addEventListener('mouseenter', function() {
        const wave = document.createElement('div');
        Object.assign(wave.style, {
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '60px',
            height: '60px',
            border: '2px solid var(--turquoise, #00B3B3)',
            borderRadius: '50%',
            opacity: '0.5',
            pointerEvents: 'none',
            transform: 'translate(-50%, -50%)',
            zIndex: '1'
        });

        if (!document.getElementById('wave-animation-styles')) {
            const style = document.createElement('style');
            style.id = 'wave-animation-styles';
            style.textContent = `
                @keyframes waveExpand {
                    0% {
                        transform: translate(-50%, -50%) scale(1);
                        opacity: 0.5;
                    }
                    100% {
                        transform: translate(-50%, -50%) scale(1.8);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        wave.style.animation = 'waveExpand 1s ease-out forwards';
        container.appendChild(wave);

        setTimeout(() => {
            if (wave.parentNode) {
                wave.parentNode.removeChild(wave);
            }
        }, 1000);
    });

    // Definir una nueva función para el manejador de eventos del botón
    const themeChangeHandler = function(event) {
        // Crear la explosión de partículas aquí, ANTES de llamar a la función original.
        createThemeChangeExplosion(container);

        // Llamar a la función cambiarTema original.
        if (window.originalCambiarTema) {
            window.originalCambiarTema(this);
        } else {
            cambiarTema(this); // Fallback
        }
    };

    // Asignar el nuevo manejador de eventos al botón
    themeToggle.removeEventListener("change", themeChangeHandler); // Limpiar por si acaso
    themeToggle.addEventListener("change", themeChangeHandler);

    // Exponer la función original en el ámbito global con otro nombre.
    window.originalCambiarTema = window.cambiarTema;
}

function createThemeChangeExplosion(container) {
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff', '#10b981'];
    const rect = container.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 6 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const angle = (i / 12) * Math.PI * 2;
        const velocity = 50 + Math.random() * 30;

        Object.assign(particle.style, {
            position: 'fixed',
            left: `${centerX}px`,
            top: `${centerY}px`,
            width: `${size}px`,
            height: `${size}px`,
            background: color,
            borderRadius: '50%',
            pointerEvents: 'none',
            zIndex: '10000',
            transform: 'translate(-50%, -50%)'
        });

        document.body.appendChild(particle);

        const finalX = centerX + Math.cos(angle) * velocity;
        const finalY = centerY + Math.sin(angle) * velocity;

        particle.animate([{
            left: `${centerX}px`,
            top: `${centerY}px`,
            opacity: 1,
            transform: 'translate(-50%, -50%) scale(1)'
        }, {
            left: `${finalX}px`,
            top: `${finalY}px`,
            opacity: 0,
            transform: 'translate(-50%, -50%) scale(0.3)'
        }], {
            duration: 800,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
        }).onfinish = () => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        };
    }
}

// *** FUNCIÓN CORREGIDA: cambiarTema (usa el checkbox como entrada) ***
let isChangingTheme = false; // Flag para evitar múltiples cambios simultáneos

function cambiarTema(checkbox) {
    // checkbox puede ser el elemento <input> o cualquier objeto truthy con .checked
    if (!checkbox) {
        return;
    }

    // Si nos pasaron un Event por error, tomamos el target si existe
    if (checkbox instanceof Event && checkbox.target) {
        checkbox = checkbox.target;
    }

    // Evitar múltiples ejecuciones simultáneas
    if (isChangingTheme) {
        return;
    }

    isChangingTheme = true;

    const html = document.documentElement;
    const body = document.body;

    if (checkbox.checked) {
        // Checkbox marcado = tema OSCURO
        html.setAttribute("data-bs-theme", "oscuro");
        body.setAttribute("data-bs-theme", "oscuro");
        html.classList.add("tema-oscuro");
        body.classList.add("tema-oscuro");
        checkbox.setAttribute("aria-checked", "true");
        localStorage.setItem("tema", "oscuro");
    } else {
        // Checkbox desmarcado = tema CLARO
        html.setAttribute("data-bs-theme", "claro");
        body.setAttribute("data-bs-theme", "claro");
        html.classList.remove("tema-oscuro");
        body.classList.remove("tema-oscuro");
        checkbox.setAttribute("aria-checked", "false");
        localStorage.setItem("tema", "claro");
    }

    // Actualizar logo después del cambio
    setTimeout(() => {
        actualizarLogoNav();
        isChangingTheme = false; // Permitir futuros cambios
    }, 150);
}

// Exponer función al ámbito global
window.cambiarTema = cambiarTema;

/* =========================
   NUEVA FUNCIÓN: cambiarColorDeTema
   Pequeña API pública que permite:
    - pasar 'oscuro' o 'claro'
    - pasar true/false
    - o sin parámetro alterna el tema actual
   Esta función sincroniza el checkbox y delega en cambiarTema().
   ========================= */
function cambiarColorDeTema(param) {
    const checkbox = document.getElementById('boton-tema');
    if (!checkbox) {
        return;
    }

    // Si param es 'oscuro' o 'claro'
    if (typeof param === 'string') {
        const lower = param.toLowerCase();
        if (lower === 'oscuro' || lower === 'dark') {
            checkbox.checked = true;
        } else if (lower === 'claro' || lower === 'light') {
            checkbox.checked = false;
        } else {
            // string desconocido -> no hacemos nada
            return;
        }
        checkbox.setAttribute('aria-checked', String(checkbox.checked));
        cambiarTema(checkbox);
        return;
    }

    // Si param es booleano: true = oscuro, false = claro
    if (typeof param === 'boolean') {
        checkbox.checked = !!param;
        checkbox.setAttribute('aria-checked', String(checkbox.checked));
        cambiarTema(checkbox);
        return;
    }

    // Si param es un Event (ej. onclick), o no se pasó nada -> toggle
    if (!param) {
        // alternar
        checkbox.checked = !checkbox.checked;
        checkbox.setAttribute('aria-checked', String(checkbox.checked));
        cambiarTema(checkbox);
        return;
    }

    // Caso por defecto: intentar forzar a estado actual
    checkbox.setAttribute('aria-checked', String(checkbox.checked));
    cambiarTema(checkbox);
}

// Exponer la API pública
window.cambiarColorDeTema = cambiarColorDeTema;

// *** FUNCIÓN CORREGIDA: colocarTema ***
function colocarTema() {
    const html = document.documentElement;
    const body = document.body;
    const checkbox = document.getElementById("boton-tema");
    const temaGuardado = localStorage.getItem("tema") || "claro";

    if (!checkbox) {
        return;
    }

    if (temaGuardado === "oscuro") {
        html.setAttribute("data-bs-theme", "oscuro");
        body.setAttribute("data-bs-theme", "oscuro");
        html.classList.add("tema-oscuro");
        body.classList.add("tema-oscuro");
        checkbox.checked = true; // Oscuro = checkbox marcado
        checkbox.setAttribute("aria-checked", "true");
    } else {
        html.setAttribute("data-bs-theme", "claro");
        body.setAttribute("data-bs-theme", "claro");
        html.classList.remove("tema-oscuro");
        body.classList.remove("tema-oscuro");
        checkbox.checked = false; // Claro = checkbox desmarcado
        checkbox.setAttribute("aria-checked", "false");
    }
}

// Exponer función al ámbito global
window.colocarTema = colocarTema;

// ==========================================
// Inicialización
// ==========================================

// Función principal de inicialización - MEJORADA
function initializeApp() {
    console.log('🚀 Inicializando aplicación...');
    console.log('📄 Página actual:', document.title);
    console.log('🔗 URL actual:', window.location.pathname);

    // Crear placeholders si no existen
    createPlaceholder('preloader-placeholder', 'prepend'); // Al inicio del body
    createPlaceholder('theme-toggle-placeholder'); // Al final del body

    // Cargar todos los componentes
    Promise.all([
        loadComponent("preloader-placeholder", "./componentes/preloader.html"),
        loadComponent("theme-toggle-placeholder", "./componentes/theme-toggle.html"),
        loadComponent("header-placeholder", "./componentes/header.html"),
        loadComponent("footer-placeholder", "./componentes/footer.html")
    ]).then(() => {
        console.log('✅ Todos los componentes cargados');

        // Verificación final después de que todo esté cargado
        setTimeout(() => {
            const isArtePage = detectArtePage();
            const button = document.getElementById('boton-tema');
            const toggleSwitch = button?.closest('.toggle-switch');

            console.log('🔍 Verificación final:', {
                isArtePage,
                buttonExists: !!button,
                toggleSwitchExists: !!toggleSwitch,
                hasArtisticClass: toggleSwitch?.classList.contains('artistic-theme')
            });

            // Si es página de arte pero el botón no tiene los estilos, aplicarlos
            if (isArtePage && toggleSwitch && !toggleSwitch.classList.contains('artistic-theme')) {
                console.log('🔧 Aplicando estilos artísticos en verificación final...');
                toggleSwitch.classList.add('artistic-theme');

                const container = button.closest('.container-boton-cambiar-tema');
                if (container) {
                    container.classList.add('artistic-container');
                }

                createArtisticThemeEffects(button);
            }
        }, 1000); // Verificación final después de 1 segundo

    }).catch(error => {
        console.error('❌ Error al cargar componentes:', error);
    });
}

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", initializeApp);

// También inicializar si el DOM ya está listo (por si este script se carga tarde)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
