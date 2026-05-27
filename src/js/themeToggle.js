// ==========================================
// ThemeToggle.js - Funcionalidad completa del botón de tema
// ==========================================

// Variable para prevenir múltiples cambios simultáneos
let isChangingTheme = false;

// ==========================================
// Funciones de detección de página
// ==========================================

/**
 * Función para detectar si estamos en una página especial que maneja su propio botón de tema
 */
function isSpecialPage() {
    const isTechPage = detectTechPage();
    const isArtePage = detectArtePage();
    const isEducacionPage = detectEducacionPage();
    const isAdminPage = detectAdminPage();
    const isDeportePage = detectDeportePage();
    
    return !!(isTechPage || isArtePage || isEducacionPage || isAdminPage || isDeportePage);
}

/**
 * Función para detectar página de Arte y Comunicación
 */
function detectArtePage() {
    const arteCSS = document.querySelector('link[href*="arte-comunicacion.css"]');
    const isArtePage = document.title.includes('Arte') || document.title.includes('Comunicación');
    const isArteURL = window.location.pathname.includes('arte') || 
                     window.location.pathname.includes('comunicacion') ||
                     window.location.href.includes('arte-comunicacion');
    
    return !!(arteCSS || isArtePage || isArteURL);
}

/**
 * Función para detectar página de Tecnología y Computación
 */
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

/**
 * Función para detectar página de Educación Media Básica
 */
function detectEducacionPage() {
    const educacionCSS = document.querySelector('link[href*="educacion-media-basica.css"]');
    const isEducacionPage = document.title.includes('Educación Media Básica - UTU Rocha') ||
        (document.title.includes('Educación') && document.title.includes('Básica')) ||
        (document.title.includes('EducaciÓn') && document.title.includes('Básica'));
    const isEducacionURL = window.location.pathname.includes('educacion-media-basica') ||
        window.location.pathname.includes('educacion') ||
        window.location.href.includes('educacion-media-basica');
    const rootStyles = getComputedStyle(document.documentElement);
    const hasEducacionVars = rootStyles.getPropertyValue('--primary-green').trim() !== '' ||
        rootStyles.getPropertyValue('--primary-blue').trim() !== '';

    return !!(educacionCSS || isEducacionPage || isEducacionURL || hasEducacionVars);
}

/**
 * Función para detectar página de Administración (robusta y con log)
 */
function detectAdminPage() {
    // Normalizar pathname y título para evitar problemas de mayúsculas/tildes
    const pathname = window.location.pathname.toLowerCase();
    const href = window.location.href.toLowerCase();
    const title = document.title.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const adminCSS = document.querySelector('link[href*="administracion.css"]');
    const isAdminPage = title.includes('administracion') || title.includes('administración');
    const isAdminURL = pathname.includes('area-educativa-administracion') || href.includes('area-educativa-administracion');
    const result = !!(adminCSS || isAdminPage || isAdminURL);
    return result;
}

/**
 * Función para detectar página de Deporte y Recreación
 */
function detectDeportePage() {
    const deporteCSS = document.querySelector('link[href*="deporte-recreacion.css"]');
    const title = document.title.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
    const isDeportePage = title.includes('deporte') || title.includes('recreacion') || title.includes('recreación');
    const isDeporteURL = window.location.pathname.includes('area-educativa-deporte-recreacion') || window.location.href.includes('area-educativa-deporte-recreacion');
    return !!(deporteCSS || isDeportePage || isDeporteURL);
}

// ==========================================
// Sistema principal de tema
// ==========================================

/**
 * Función principal para inicializar el sistema de temas
 */
function initializeThemeSystem() {
    setTimeout(() => {
        const isTechPage = detectTechPage();
        const isArtePage = detectArtePage();
        const isEducacionPage = detectEducacionPage();
        const isAdminPage = detectAdminPage();
        const isDeportePage = detectDeportePage();
        if (isTechPage) {
            hideStandardButton();
            setTimeout(createTechThemeButton, 100);
        } else if (isArtePage) {
            hideStandardButton();
            setTimeout(createArtisticThemeButton, 100);
        } else if (isEducacionPage) {
            hideStandardButton();
            setTimeout(createEducationalThemeButton, 100);
        } else if (isAdminPage) {
            hideStandardButton();
            setTimeout(createAdminThemeButton, 100);
        } else if (isDeportePage) {
            hideStandardButton();
            setTimeout(createDeporteThemeButton, 100);
        } else {
            // Lógica original para páginas estándar
            initializeStandardThemeToggle();
        }
    }, 100);
}

/**
 * Función para ocultar el botón estándar
 */
function hideStandardButton() {
    const container = document.getElementById('theme-toggle-placeholder');
    if (container) container.style.display = 'none';
}

/**
 * Función para inicializar el botón estándar
 */
function initializeStandardThemeToggle() {
    let attempts = 0;
    const maxAttempts = 5;
    
    const tryInitialize = () => {
        attempts++;
        const button = document.getElementById('boton-tema');
        
        if (button) {
            initializeThemeToggle(button);
        } else if (attempts < maxAttempts) {
            setTimeout(tryInitialize, 200 * attempts);
        } else {
            console.error('⚠️ No se pudo inicializar el botón después de múltiples intentos');
        }
    };
    
    setTimeout(tryInitialize, 100);
}

/**
 * Función para inicializar la funcionalidad del botón de tema estándar
 */
function initializeThemeToggle(themeToggle) {
    if (!themeToggle) {
        console.warn('⚠ No se encontró el botón de tema');
        return;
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
        cambiarTema(this);
    });

    // Mantener aria-checked siempre sincronizado
    themeToggle.addEventListener('input', function() {
        this.setAttribute('aria-checked', String(this.checked));
    });

    // Aplicar tema guardado al cargar
    setTimeout(() => {
        colocarTema();
    }, 100);
}

/**
 * Función principal para cambiar el tema
 */
function cambiarTema(checkbox) {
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
        if (typeof actualizarLogoNav === 'function') {
            actualizarLogoNav();
        }
        if (typeof adjustIcons === 'function') {
            adjustIcons();
        }
        isChangingTheme = false;
    }, 150);
}

/**
 * API pública para cambiar tema programáticamente
 */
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

    // Si no se pasó nada -> toggle
    if (!param) {
        checkbox.checked = !checkbox.checked;
        checkbox.setAttribute('aria-checked', String(checkbox.checked));
        cambiarTema(checkbox);
        return;
    }

    // Caso por defecto
    checkbox.setAttribute('aria-checked', String(checkbox.checked));
    cambiarTema(checkbox);
}

/**
 * Función para aplicar el tema guardado
 */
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
        checkbox.checked = true;
        checkbox.setAttribute("aria-checked", "true");
    } else {
        html.setAttribute("data-bs-theme", "claro");
        body.setAttribute("data-bs-theme", "claro");
        html.classList.remove("tema-oscuro");
        body.classList.remove("tema-oscuro");
        checkbox.checked = false;
        checkbox.setAttribute("aria-checked", "false");
    }
}

/**
 * Función para ajustar iconos según el tema actual
 */
function adjustIcons() {
    const isDarkMode = document.documentElement.getAttribute('data-bs-theme') === 'oscuro';
    
    // Ajustar logos principales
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

    // Ajustar iconos sociales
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

// ==========================================
// Botón de tema tecnológico
// ==========================================

/**
 * Función para crear el botón tecnológico
 */
function createTechThemeButton() {
    if (document.querySelector('.tech-theme-container')) {
        return;
    }
    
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
    
    const circularButton = document.createElement('div');
    circularButton.className = 'tech-circular-button';
    circularButton.id = 'theme-button';
    
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'boton-tema';
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', 'Cambiar tema de la página');
    input.setAttribute('aria-checked', 'false');
    // Hacer el input invisible pero cubriendo todo el botón para que sea clickeable
    input.style.cssText = 'opacity: 0; position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: pointer; z-index: 2;';
    
    const themeSVG = createTechThemeSVG();
    const sunGroup = themeSVG.querySelector('.sun-icon');
    const moonPath = themeSVG.querySelector('.moon-icon');
    
    circularButton.appendChild(input);
    circularButton.appendChild(themeSVG);
    buttonContainer.appendChild(circularButton);
    document.body.appendChild(buttonContainer);
    
    // Event listener para cambio de tema
    input.addEventListener('change', function(event) {
        event.stopPropagation();
        this.setAttribute('aria-checked', String(this.checked));
        
        cambiarTema(this);
        updateTechButtonIcons(this.checked, sunGroup, moonPath, circularButton);
        createTechThemeChangeEffect(circularButton);
    });
    
    // Animación de entrada
    setTimeout(() => {
        buttonContainer.style.animation = 'techButtonAppear 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    }, 500);
    
    // Sincronizar estado inicial y observar cambios
    setupThemeObserver(input, (shouldBeChecked) => {
        updateTechButtonIcons(shouldBeChecked, sunGroup, moonPath, circularButton);
    });
    
    addTechButtonStyles();
}

/**
 * Función para crear el SVG del botón tecnológico
 */
function createTechThemeSVG() {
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
    
    const sunCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    sunCircle.setAttribute('cx', '12');
    sunCircle.setAttribute('cy', '12');
    sunCircle.setAttribute('r', '4');
    sunCircle.setAttribute('fill', 'currentColor');
    
    const sunRays = [
        'M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41',
        'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41'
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
    sunGroup.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Crear icono de la luna
    const moonPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    moonPath.setAttribute('class', 'moon-icon');
    moonPath.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
    moonPath.setAttribute('fill', 'currentColor');
    moonPath.style.opacity = '0';
    moonPath.style.transform = 'rotate(-90deg) scale(0.8)';
    moonPath.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    
    themeSVG.appendChild(sunGroup);
    themeSVG.appendChild(moonPath);
    
    return themeSVG;
}

/**
 * Función para actualizar los iconos del botón tecnológico
 */
function updateTechButtonIcons(isDarkMode, sunGroup, moonPath, circularButton) {
    if (isDarkMode) {
        circularButton.classList.add('dark-mode');
        sunGroup.style.opacity = '0';
        sunGroup.style.transform = 'rotate(90deg) scale(0.8)';
        moonPath.style.opacity = '1';
        moonPath.style.transform = 'rotate(0deg) scale(1)';
    } else {
        circularButton.classList.remove('dark-mode');
        sunGroup.style.opacity = '1';
        sunGroup.style.transform = 'rotate(0deg) scale(1)';
        moonPath.style.opacity = '0';
        moonPath.style.transform = 'rotate(-90deg) scale(0.8)';
    }
}

/**
 * Función para crear efecto de partículas en botón tecnológico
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
 * Función para agregar estilos CSS del botón tecnológico
 */
function addTechButtonStyles() {
    const styleId = 'tech-theme-button-styles';
    
    if (document.getElementById(styleId)) {
        return;
    }
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        @keyframes techButtonAppear {
            0% { opacity: 0; transform: scale(0.5) rotate(180deg); }
            50% { opacity: 0.8; transform: scale(1.1) rotate(90deg); }
            100% { opacity: 1; transform: scale(1) rotate(0deg); }
        }
        
        @keyframes pulseGlow {
            0%, 100% {
                box-shadow: 0 0 20px rgba(0, 212, 255, 0.4), 0 0 40px rgba(0, 212, 255, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.1);
            }
            50% {
                box-shadow: 0 0 30px rgba(0, 212, 255, 0.6), 0 0 60px rgba(0, 212, 255, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.2);
            }
        }
        
        @keyframes sunRotate {
            from { transform: rotate(0deg) scale(1); }
            to { transform: rotate(360deg) scale(1); }
        }
        
        @keyframes moonPulse {
            0%, 100% { opacity: 1; transform: rotate(0deg) scale(1); }
            50% { opacity: 0.8; transform: rotate(5deg) scale(1.05); }
        }
        
        .tech-theme-container {
            position: fixed !important;
            top: 2rem !important;
            right: 2rem !important;
            z-index: 10000 !important;
            opacity: 0;
            animation: techButtonAppear 1s ease 0.5s forwards;
        }
        
        .tech-circular-button {
            width: 60px; height: 60px; border-radius: 50%;
            background: linear-gradient(135deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 50%, rgba(15, 23, 42, 0.9) 100%);
            border: 2px solid rgba(0, 212, 255, 0.5); cursor: pointer; position: relative; overflow: hidden;
            transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1); display: flex; align-items: center; justify-content: center;
            user-select: none; box-shadow: 0 0 20px rgba(0, 212, 255, 0.4), 0 0 40px rgba(0, 212, 255, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.1);
        }
        
        .tech-circular-button input[type="checkbox"] {
            position: absolute; opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; z-index: 2;
        }
        
        .tech-circular-button .theme-icon {
            width: 28px; height: 28px; transition: all 400ms ease;
            filter: drop-shadow(0 0 8px rgba(253, 184, 19, 0.6)); z-index: 1;
        }
        
        .tech-circular-button .sun-icon,
        .tech-circular-button .moon-icon {
            transition: all 400ms cubic-bezier(0.4, 0, 0.2, 1);
            transform-origin: center;
        }
        
        .tech-circular-button .sun-icon {
            opacity: 1; transform: rotate(0deg) scale(1);
        }
        
        .tech-circular-button .sun-icon circle {
            fill: #FDB813; transition: fill 300ms ease;
        }
        
        .tech-circular-button .sun-icon path {
            stroke: #FDB813; stroke-width: 2; stroke-linecap: round; transition: stroke 300ms ease;
        }
        
        .tech-circular-button .moon-icon {
            opacity: 0; transform: rotate(-90deg) scale(0.8); fill: #E2E8F0;
        }
        
        .tech-circular-button:hover {
            transform: scale(1.1); border-color: rgba(0, 212, 255, 0.8); animation: pulseGlow 2s infinite;
        }
        
        .tech-circular-button:hover .theme-icon { transform: scale(1.1); }
        .tech-circular-button:hover .sun-icon circle { fill: #ffffff; }
        .tech-circular-button:hover .sun-icon path { stroke: #ffffff; }
        .tech-circular-button:hover .moon-icon { fill: #ffffff; }
        .tech-circular-button:hover .sun-icon { animation: sunRotate 2s linear infinite; }
        
        .tech-circular-button.dark-mode {
            background: linear-gradient(135deg, rgba(30, 27, 75, 0.9) 0%, rgba(88, 28, 135, 0.9) 50%, rgba(30, 27, 75, 0.9) 100%);
            border-color: rgba(255, 0, 128, 0.6);
            box-shadow: 0 0 20px rgba(255, 0, 128, 0.4), 0 0 40px rgba(255, 0, 128, 0.2), inset 0 2px 4px rgba(255, 255, 255, 0.1);
        }
        
        .tech-circular-button.dark-mode .theme-icon {
            fill: #ffffff; filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
        }
        
        .tech-circular-button.dark-mode .moon-icon { fill: #E2E8F0; }
        .tech-circular-button.dark-mode:hover .moon-icon { animation: moonPulse 2s ease-in-out infinite; }
        
        .tech-circular-button::after {
            content: ''; position: absolute; inset: -8px; border-radius: 50%;
            background: conic-gradient(rgba(0, 212, 255, 0.1), rgba(124, 58, 237, 0.1), rgba(255, 0, 128, 0.1), rgba(0, 212, 255, 0.1));
            opacity: 0; transition: opacity 400ms ease; z-index: -1; animation: sunRotate 8s linear infinite;
        }
        
        .tech-circular-button:hover::after { opacity: 1; }
        
        .tech-circular-button::before {
            content: ''; position: absolute; inset: 0; border-radius: 50%;
            background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            opacity: 0; transition: opacity 200ms ease;
        }
        
        .tech-circular-button:active::before { opacity: 1; }
        
        @media (max-width: 768px) {
            .tech-theme-container { top: 1.5rem !important; right: 1.5rem !important; }
            .tech-circular-button { width: 50px; height: 50px; }
            .tech-circular-button .theme-icon { width: 24px; height: 24px; }
        }
        
        @media (prefers-reduced-motion: reduce) {
            .tech-circular-button .sun-icon, .tech-circular-button .moon-icon {
                transition: opacity 200ms ease !important; transform: none !important;
            }
            .tech-circular-button:hover .sun-icon { animation: none !important; }
            .tech-circular-button.dark-mode:hover .moon-icon { animation: none !important; }
            .tech-circular-button::after { animation: none !important; }
            @keyframes techButtonAppear { 0% { opacity: 0; } 100% { opacity: 1; } }
        }
    `;
    
    document.head.appendChild(style);
}

// ==========================================
// Botón de tema artístico
// ==========================================

/**
 * Función para crear el botón de tema artístico
 */
function createArtisticThemeButton() {
    if (document.querySelector('.artistic-theme-container')) {
        return;
    }
    
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'artistic-theme-container container-boton-cambiar-tema';
    buttonContainer.style.cssText = `
        position: fixed; top: 2rem; right: 2rem; z-index: 9999;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); width: 90px; height: 35px;
        display: flex; align-items: center; justify-content: center;
        filter: drop-shadow(0 8px 32px rgba(0, 179, 179, 0.25));
        animation: artisticFloat 6s ease-in-out infinite;
    `;
    
    const toggleSwitch = document.createElement('div');
    toggleSwitch.className = 'toggle-switch artistic-theme';
    toggleSwitch.style.cssText = `
        position: relative; display: inline-block; width: 90px; height: 35px; cursor: pointer; user-select: none;
        transition: all 0.3s ease; background: linear-gradient(135deg, #f8f6f3 0%, rgba(248, 246, 243, 0.9) 50%, #f8f6f3 100%);
        border: 2px solid transparent; background-clip: padding-box; border-radius: 50px; overflow: hidden;
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.1), 0 4px 16px rgba(0, 179, 179, 0.2), 0 0 0 1px rgba(255, 62, 142, 0.1);
    `;
    
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'boton-tema';
    input.setAttribute('role', 'switch');
    input.setAttribute('aria-label', 'Cambiar tema de la página');
    input.setAttribute('aria-checked', 'false');
    // Hacer el input invisible pero cubriendo todo el botón para que sea clickeable
    input.style.cssText = 'opacity: 0; position: absolute; top: 0; left: 0; width: 100%; height: 100%; cursor: pointer; z-index: 2;';
    
    const slider = document.createElement('div');
    slider.className = 'slider';
    slider.style.cssText = `
        position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0;
        background: linear-gradient(135deg, rgba(248, 246, 243, 0.9) 0%, rgba(226, 232, 240, 0.8) 50%, rgba(248, 246, 243, 0.9) 100%);
        box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.1); transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        border-radius: 50px; overflow: hidden;
    `;
    
    toggleSwitch.appendChild(input);
    toggleSwitch.appendChild(slider);
    buttonContainer.appendChild(toggleSwitch);
    document.body.appendChild(buttonContainer);
    
    addArtisticButtonStyles();
    
    // Event listener para cambio de tema
    input.addEventListener('change', function(event) {
        event.stopPropagation();
        this.setAttribute('aria-checked', String(this.checked));
        createArtisticThemeExplosion(buttonContainer);
        cambiarTema(this);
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
    
    // Sincronizar estado inicial y observar cambios
    setupThemeObserver(input, (shouldBeChecked) => {
        updateArtisticButtonAppearance(shouldBeChecked, toggleSwitch, slider);
    });
    
    createOrbitalParticles(buttonContainer);
}

/**
 * Función para actualizar la apariencia del botón artístico
 */
function updateArtisticButtonAppearance(isDarkMode, toggleSwitch, slider) {
    if (isDarkMode) {
        toggleSwitch.style.background = `linear-gradient(135deg, #2d2d2d 0%, rgba(45, 45, 45, 0.9) 50%, #2d2d2d 100%)`;
        toggleSwitch.style.boxShadow = `inset 0 2px 8px rgba(0, 0, 0, 0.3), 0 4px 20px rgba(255, 62, 142, 0.4), 0 2px 12px rgba(123, 97, 255, 0.3), 0 0 0 2px rgba(255, 62, 142, 0.3), 0 0 15px rgba(255, 62, 142, 0.2)`;
        slider.style.background = `linear-gradient(135deg, #2d2d2d 0%, rgba(45, 45, 45, 0.9) 50%, #2d2d2d 100%)`;
        updateSliderIcon(slider, '🌙', isDarkMode);
    } else {
        toggleSwitch.style.background = `linear-gradient(135deg, #f8f6f3 0%, rgba(248, 246, 243, 0.9) 50%, #f8f6f3 100%)`;
        toggleSwitch.style.boxShadow = `inset 0 2px 8px rgba(0, 0, 0, 0.1), 0 4px 16px rgba(0, 179, 179, 0.2), 0 0 0 1px rgba(255, 62, 142, 0.1)`;
        slider.style.background = `linear-gradient(135deg, rgba(248, 246, 243, 0.9) 0%, rgba(226, 232, 240, 0.8) 50%, rgba(248, 246, 243, 0.9) 100%)`;
        updateSliderIcon(slider, '🎨', isDarkMode);
    }
}

/**
 * Función para actualizar el icono del slider
 */
function updateSliderIcon(slider, icon, isDarkMode) {
    const existingIcon = slider.querySelector('.theme-icon');
    if (existingIcon) {
        existingIcon.remove();
    }
    
    const iconElement = document.createElement('div');
    iconElement.className = 'theme-icon';
    iconElement.textContent = icon;
    iconElement.style.cssText = `
        position: absolute; top: 4px; left: ${isDarkMode ? '35px' : '4px'}; width: 27px; height: 27px;
        display: flex; align-items: center; justify-content: center; font-size: 12px; z-index: 3;
        transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); opacity: ${isDarkMode ? '0.9' : '0.8'};
        pointer-events: none; transform-origin: center;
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
        position: absolute; top: 50%; left: 50%; width: 90px; height: 90px;
        transform: translate(-50%, -50%); pointer-events: none; border-radius: 50%; z-index: 1;
    `;
    
    container.appendChild(particleContainer);
    
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff'];
    for (let i = 0; i < 4; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute; width: 4px; height: 4px; background: ${colors[i]}; border-radius: 50%;
            top: 50%; left: 50%; transform: translate(-50%, -50%); opacity: 0.6; z-index: 2;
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
 * Función para crear onda en hover artístico
 */
function createArtisticHoverWave(container) {
    const wave = document.createElement('div');
    wave.style.cssText = `
        position: absolute; top: 50%; left: 50%; width: 60px; height: 60px;
        border: 2px solid #00B3B3; border-radius: 50%; opacity: 0.5; pointer-events: none;
        transform: translate(-50%, -50%); z-index: 1;
    `;
    
    container.appendChild(wave);
    
    wave.animate([{
        transform: 'translate(-50%, -50%) scale(1)', opacity: 0.5, borderWidth: '3px'
    }, {
        transform: 'translate(-50%, -50%) scale(1.4)', opacity: 0.4, borderWidth: '2px'
    }, {
        transform: 'translate(-50%, -50%) scale(1.8)', opacity: 0, borderWidth: '1px'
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
 * Función para crear explosión artística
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
            position: fixed; left: ${centerX}px; top: ${centerY}px; width: ${size}px; height: ${size}px;
            background: ${color}; border-radius: 50%; pointer-events: none; z-index: 10000;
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
 * Función para agregar estilos CSS del botón artístico
 */
function addArtisticButtonStyles() {
    const styleId = 'artistic-theme-button-styles';
    
    if (document.getElementById(styleId)) {
        return;
    }
    
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
        @keyframes artisticFloat {
            0%, 100% { transform: translateY(0px) translateX(-20px) rotate(0deg); }
            25% { transform: translateY(-5px) translateX(20px) rotate(0.5deg); }
            50% { transform: translateY(-3px) translateX(-20px) rotate(-0.5deg); }
            75% { transform: translateY(-4px) translateX(20px) rotate(0.3deg); }
        }
        
        @keyframes artisticBorderFlow {
            0%, 100% { background-position: 0% 50%; opacity: 0.6; }
            50% { background-position: 100% 50%; opacity: 0.8; }
        }
        
        .artistic-theme::before {
            content: ''; position: absolute; top: -1px; left: -1px; right: -1px; bottom: -1px;
            background: linear-gradient(45deg, #00B3B3 0%, #ff3e8e 25%, #ff7a00 50%, #7b61ff 75%, #00B3B3 100%);
            background-size: 300% 300%; border-radius: 50px; z-index: -1;
            animation: artisticBorderFlow 8s ease-in-out infinite; opacity: 0.6;
        }
        
        .artistic-theme .slider:before {
            content: ''; position: absolute; height: 27px; width: 27px; left: 4px; bottom: 4px;
            background: linear-gradient(135deg, #ffffff 0%, #f8f6f3 50%, #ffffff 100%);
            box-shadow: 0 4px 16px rgba(0, 179, 179, 0.3), 0 2px 8px rgba(255, 62, 142, 0.2), inset 0 1px 3px rgba(255, 255, 255, 0.8), 0 0 0 2px rgba(0, 179, 179, 0.1);
            transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); border-radius: 50%;
        }
        
        .artistic-theme input:checked + .slider:before {
            transform: translateX(35px);
            background: linear-gradient(135deg, #2d2d2d 0%, #1f2937 50%, #2d2d2d 100%);
            box-shadow: 0 4px 20px rgba(255, 62, 142, 0.4), 0 2px 12px rgba(123, 97, 255, 0.3), inset 0 1px 3px rgba(255, 255, 255, 0.1), 0 0 0 2px rgba(255, 62, 142, 0.3), 0 0 15px rgba(255, 62, 142, 0.2);
        }
        
        @media (max-width: 768px) {
            .artistic-theme-container { bottom: 20px !important; right: 20px !important; width: 65px !important; height: 32px !important; }
            .artistic-theme { width: 65px !important; height: 32px !important; }
            .artistic-theme input:checked + .slider:before { transform: translateX(31px) !important; }
        }
    `;
    
    document.head.appendChild(style);
}

// ==========================================
// Botón de tema educativo
// ==========================================

/**
 * Función para crear el botón de tema educativo
 */
function createEducationalThemeButton() {
    if (document.querySelector('.educational-theme-container')) {
        return;
    }
    
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'educational-theme-container';
    buttonContainer.style.cssText = `
        position: fixed; top: 2rem; right: 2rem; z-index: 9999;
        opacity: 0; transform: scale(0.8); transition: all 0.5s ease;
    `;
    
    const button = document.createElement('button');
    button.className = 'educational-theme-button';
    button.id = 'boton-tema';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', 'Cambiar tema de la página');
    button.setAttribute('aria-checked', 'false');
    button.style.cssText = `
        width: 60px; height: 60px; border-radius: 50%; border: none; cursor: pointer;
        background: linear-gradient(135deg, #10b981 0%, #059669 100%);
        box-shadow: 0 4px 20px rgba(16, 185, 129, 0.3), 0 0 0 3px rgba(16, 185, 129, 0.1);
        transition: all 0.3s ease; display: flex; align-items: center; justify-content: center;
        font-size: 24px; position: relative; overflow: hidden;
    `;
    
    // Agregar icono inicial
    button.textContent = '☀️';
    
    buttonContainer.appendChild(button);
    document.body.appendChild(buttonContainer);
    
    // Event listener
    button.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'oscuro' ? 'claro' : 'oscuro';

        // Simular checkbox para mantener compatibilidad
        const mockCheckbox = {
            checked: newTheme === 'oscuro',
            setAttribute: () => {}
        };

        // Animación de giro rápida al cambiar de icono
        button.classList.remove('rotate-theme');
        // Forzar reflow para reiniciar animación si se hace click varias veces rápido
        void button.offsetWidth;
        button.classList.add('rotate-theme');

        createEducationalThemeChangeParticles();
        cambiarTema(mockCheckbox);
        updateEducationalButtonAppearance(newTheme === 'oscuro');
    });
    
    // Animación de entrada
    setTimeout(() => {
        buttonContainer.style.opacity = '1';
        buttonContainer.style.transform = 'scale(1)';
    }, 300);
    
    // Sincronizar estado inicial
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        updateEducationalButtonAppearance(currentTheme === 'oscuro');
    }, 100);

    // Eliminar la clase de giro al terminar la animación
    button.addEventListener('animationend', function(e) {
        if (e.animationName === 'eduThemeRotate') {
            button.classList.remove('rotate-theme');
        }
    });

    // Agregar estilos de giro si no existen
    if (!document.getElementById('edu-theme-rotate-style')) {
        const style = document.createElement('style');
        style.id = 'edu-theme-rotate-style';
        style.textContent = `
            @keyframes eduThemeRotate {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            .educational-theme-button.rotate-theme {
                animation: eduThemeRotate 0.38s cubic-bezier(0.4,0,0.2,1);
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Función para actualizar apariencia del botón educativo
 */
function updateEducationalButtonAppearance(isDarkMode) {
    const button = document.querySelector('.educational-theme-button');
    if (!button) return;
    
    if (isDarkMode) {
        button.style.background = 'linear-gradient(135deg, #1e40af 0%, #1d4ed8 100%)';
        button.style.boxShadow = '0 4px 20px rgba(30, 64, 175, 0.4), 0 0 0 3px rgba(30, 64, 175, 0.2)';
        button.textContent = '🌙';
        button.setAttribute('aria-checked', 'true');
    } else {
        button.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        button.style.boxShadow = '0 4px 20px rgba(16, 185, 129, 0.3), 0 0 0 3px rgba(16, 185, 129, 0.1)';
        button.textContent = '☀️';
        button.setAttribute('aria-checked', 'false');
    }
}

/**
 * Función para crear partículas del cambio de tema educativo
 */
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
            position: fixed; left: ${centerX}px; top: ${centerY}px;
            font-size: ${Math.random() * 10 + 12}px; pointer-events: none; z-index: 10001;
            opacity: 0.8; transform: translate(-50%, -50%);
        `;

        document.body.appendChild(particle);

        const angle = (i / 6) * Math.PI * 2;
        const velocity = 80 + Math.random() * 40;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        particle.animate([{
            left: centerX + 'px', top: centerY + 'px', opacity: 0.8, transform: 'translate(-50%, -50%) scale(0.5)'
        }, {
            left: (centerX + vx * 0.6) + 'px', top: (centerY + vy * 0.6) + 'px', opacity: 0, transform: 'translate(-50%, -50%) scale(1.5)'
        }], {
            duration: 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => {
            particle.remove();
        };
    }
}

// ==========================================
// Funciones auxiliares y efectos
// ==========================================

/**
 * Función para configurar observador de tema
 */
function setupThemeObserver(input, updateCallback) {
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const shouldBeChecked = currentTheme === 'oscuro';
        input.checked = shouldBeChecked;
        input.setAttribute('aria-checked', String(shouldBeChecked));
        
        if (updateCallback) {
            updateCallback(shouldBeChecked);
        }
    }, 100);
    
    const themeObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'data-bs-theme') {
                const currentTheme = document.documentElement.getAttribute('data-bs-theme');
                const shouldBeChecked = currentTheme === 'oscuro';
                
                if (input.checked !== shouldBeChecked) {
                    input.checked = shouldBeChecked;
                    input.setAttribute('aria-checked', String(shouldBeChecked));
                    if (updateCallback) {
                        updateCallback(shouldBeChecked);
                    }
                }
            }
        });
    });
    
    themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-bs-theme']
    });
}

/**
 * Función para crear efectos artísticos en botón estándar
 */
function createArtisticThemeEffects(themeToggle) {
    const container = themeToggle.closest('.container-boton-cambiar-tema');
    if (!container) {
        console.warn('No se encontró el contenedor del botón');
        return;
    }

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

    // Efectos hover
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
                    0% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
                    100% { transform: translate(-50%, -50%) scale(1.8); opacity: 0; }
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

    // Redefinir el manejador de eventos con explosión de partículas
    const themeChangeHandler = function(event) {
        createThemeChangeExplosion(container);
        
        if (window.originalCambiarTema) {
            window.originalCambiarTema(this);
        } else {
            cambiarTema(this);
        }
    };

    themeToggle.removeEventListener("change", themeChangeHandler);
    themeToggle.addEventListener("change", themeChangeHandler);

    // Exponer la función original en el ámbito global
    window.originalCambiarTema = window.cambiarTema;
}

/**
 * Función para crear explosión de partículas en cambio de tema
 */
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

// ==========================================
// Botón de tema personalizado para Administración
// ==========================================

/**
 * Botón de tema personalizado para Administración
 */
function createAdminThemeButton() {
    if (document.querySelector('.admin-theme-container')) {
        return;
    }
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'admin-theme-container';
    buttonContainer.style.cssText = `
        position: fixed; top: 2rem; right: 2rem; z-index: 9999;
        display: flex; align-items: center; gap: 0.8rem;
        opacity: 0; transition: opacity 0.5s ease;
    `;
    const button = document.createElement('button');
    button.className = 'admin-theme-button';
    button.id = 'boton-tema';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', 'Cambiar tema de la página');
    button.setAttribute('aria-checked', 'false');
    button.style.cssText = `
        width: 54px; height: 54px; border-radius: 50%; border: none; cursor: pointer;
        background: #f3f4f6; box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        display: flex; align-items: center; justify-content: center; position: relative;
        transition: background 0.5s cubic-bezier(0.4,0,0.2,1);
        overflow: hidden;
    `;
    // Iconos SVG
    const iconMoon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    iconMoon.setAttribute('viewBox', '0 0 24 24');
    iconMoon.setAttribute('width', '28');
    iconMoon.setAttribute('height', '28');
    iconMoon.style.cssText = 'position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); opacity:1; transition:opacity 0.35s cubic-bezier(0.4,0,0.2,1);';
    iconMoon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="#374151"/>';
    const iconSun = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    iconSun.setAttribute('viewBox', '0 0 24 24');
    iconSun.setAttribute('width', '28');
    iconSun.setAttribute('height', '28');
    iconSun.style.cssText = 'position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); opacity:0; transition:opacity 0.35s cubic-bezier(0.4,0,0.2,1);';
    // Sol con círculo y rayos en color oscuro para contraste
    iconSun.innerHTML = '<circle cx="12" cy="12" r="5" fill="#fbbf24"/><g stroke="#f59e0b" stroke-width="2"><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.22" y1="4.22" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.78" y2="19.78"/><line x1="4.22" y1="19.78" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.78" y2="4.22"/></g>';
    button.appendChild(iconMoon);
    button.appendChild(iconSun);
    // Etiqueta
    const label = document.createElement('span');
    label.className = 'admin-theme-label';
    label.textContent = 'Modo Oscuro';
    label.style.cssText = 'font-family: "Inter", "Segoe UI", Arial, sans-serif; font-size: 1rem; color: #374151; font-weight: 400; letter-spacing: 0.01em; transition: color 0.5s cubic-bezier(0.4,0,0.2,1);';
    buttonContainer.appendChild(button);
    buttonContainer.appendChild(label);
    document.body.appendChild(buttonContainer);
    // Animación de entrada
    setTimeout(() => { buttonContainer.style.opacity = '1'; }, 300);
    // Event listener
    button.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'oscuro' ? 'claro' : 'oscuro';
        // Simular checkbox para compatibilidad
        const mockCheckbox = { checked: newTheme === 'oscuro', setAttribute: () => {} };
        // Animación de fade icons y fondo
        if (newTheme === 'oscuro') {
            iconMoon.style.opacity = '1';
            iconSun.style.opacity = '0';
            button.style.background = '#1a1a1a';
            label.textContent = 'Modo Claro';
            label.style.color = '#f3f4f6';
        } else {
            iconMoon.style.opacity = '0';
            iconSun.style.opacity = '1';
            button.style.background = '#f3f4f6';
            label.textContent = 'Modo Oscuro';
            label.style.color = '#374151';
        }
        cambiarTema(mockCheckbox);
    });
    // Sincronizar estado inicial
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        if (currentTheme === 'oscuro') {
            iconMoon.style.opacity = '1';
            iconSun.style.opacity = '0';
            button.style.background = '#1a1a1a';
            label.textContent = 'Modo Claro';
            label.style.color = '#f3f4f6';
        } else {
            iconMoon.style.opacity = '0';
            iconSun.style.opacity = '1';
            button.style.background = '#f3f4f6';
            label.textContent = 'Modo Oscuro';
            label.style.color = '#374151';
        }
    }, 100);
    // Agregar estilos si no existen
    if (!document.getElementById('admin-theme-button-style')) {
        const style = document.createElement('style');
        style.id = 'admin-theme-button-style';
        style.textContent = `
            .admin-theme-button { box-shadow: 0 2px 8px rgba(0,0,0,0.08); transition: background 0.5s cubic-bezier(0.4,0,0.2,1); }
            .admin-theme-label { font-family: "Inter", "Segoe UI", Arial, sans-serif; font-size: 1rem; color: #374151; font-weight: 400; letter-spacing: 0.01em; transition: color 0.5s cubic-bezier(0.4,0,0.2,1); }
            .admin-theme-button svg { transition: opacity 0.35s cubic-bezier(0.4,0,0.2,1); }
            @media (max-width: 768px) {
                .admin-theme-container { top: 1rem !important; right: 1rem !important; gap: 0.5rem !important; }
                .admin-theme-label { font-size: 0.95rem !important; }
                .admin-theme-button { width: 44px !important; height: 44px !important; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ==========================================
// Botón de tema personalizado para Deporte y Recreación
// ==========================================

/**
 * Botón de tema personalizado para Deporte y Recreación
 */
function createDeporteThemeButton() {
    if (document.querySelector('.deporte-theme-container')) {
        return;
    }
    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'deporte-theme-container';
    buttonContainer.style.cssText = `
        position: fixed; top: 2rem; right: 2rem; z-index: 9999;
        display: flex; align-items: center; opacity: 0; transition: opacity 0.5s ease;
    `;
    const button = document.createElement('button');
    button.className = 'deporte-theme-button';
    button.id = 'boton-tema';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-label', 'Cambiar tema de la página');
    button.setAttribute('aria-checked', 'false');
    button.style.cssText = `
        width: 54px; height: 54px; border-radius: 50%; border: none; cursor: pointer;
        background: #22c55e; box-shadow: 0 2px 8px rgba(34,197,94,0.15);
        display: flex; align-items: center; justify-content: center; position: relative;
        transition: background 0.5s cubic-bezier(0.4,0,0.2,1);
        overflow: hidden;
    `;
    // SVG icono montaña y sol/estrellas
    const iconSVG = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    iconSVG.setAttribute('viewBox', '0 0 32 32');
    iconSVG.setAttribute('width', '28');
    iconSVG.setAttribute('height', '28');
    iconSVG.style.cssText = 'position:absolute; left:50%; top:50%; transform:translate(-50%,-50%) rotate(0deg); transition:transform 0.5s cubic-bezier(0.4,0,0.2,1);';
    // Estado claro: montaña verde y sol blanco
    iconSVG.innerHTML = `
        <g class="montana-dia">
            <path d="M6 26L16 10L26 26Z" fill="#166534" stroke="#166534" stroke-width="2"/>
            <circle cx="22" cy="8" r="4" fill="#fff"/>
        </g>
        <g class="montana-noche" style="opacity:0;">
            <path d="M6 26L16 10L26 26Z" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
            <circle cx="22" cy="8" r="0" fill="#fff"/>
            <circle cx="20" cy="6" r="1" fill="#fbbf24"/>
            <circle cx="24" cy="10" r="1" fill="#fbbf24"/>
            <circle cx="18" cy="12" r="1" fill="#fbbf24"/>
        </g>
    `;
    button.appendChild(iconSVG);
    buttonContainer.appendChild(button);
    document.body.appendChild(buttonContainer);
    // Animación de entrada
    setTimeout(() => { buttonContainer.style.opacity = '1'; }, 300);
    // Event listener
    button.addEventListener('click', function() {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'oscuro' ? 'claro' : 'oscuro';
        // Animación de giro y transición de icono
        iconSVG.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
        iconSVG.style.transform = 'translate(-50%,-50%) rotate(180deg)';
        setTimeout(() => {
            iconSVG.style.transform = 'translate(-50%,-50%) rotate(0deg)';
        }, 500);
        // Transición de icono y fondo
        if (newTheme === 'oscuro') {
            button.style.background = '#0f172a';
            button.style.boxShadow = '0 2px 12px rgba(30,41,59,0.25)';
            iconSVG.querySelector('.montana-dia').style.opacity = '0';
            iconSVG.querySelector('.montana-noche').style.opacity = '1';
        } else {
            button.style.background = '#22c55e';
            button.style.boxShadow = '0 2px 8px rgba(34,197,94,0.15)';
            iconSVG.querySelector('.montana-dia').style.opacity = '1';
            iconSVG.querySelector('.montana-noche').style.opacity = '0';
        }
        // Simular checkbox para compatibilidad
        const mockCheckbox = { checked: newTheme === 'oscuro', setAttribute: () => {} };
        cambiarTema(mockCheckbox);
    });
    // Sincronizar estado inicial
    setTimeout(() => {
        const currentTheme = document.documentElement.getAttribute('data-bs-theme');
        if (currentTheme === 'oscuro') {
            button.style.background = '#0f172a';
            button.style.boxShadow = '0 2px 12px rgba(30,41,59,0.25)';
            iconSVG.querySelector('.montana-dia').style.opacity = '0';
            iconSVG.querySelector('.montana-noche').style.opacity = '1';
        } else {
            button.style.background = '#22c55e';
            button.style.boxShadow = '0 2px 8px rgba(34,197,94,0.15)';
            iconSVG.querySelector('.montana-dia').style.opacity = '1';
            iconSVG.querySelector('.montana-noche').style.opacity = '0';
        }
    }, 100);
    // Agregar estilos si no existen
    if (!document.getElementById('deporte-theme-button-style')) {
        const style = document.createElement('style');
        style.id = 'deporte-theme-button-style';
        style.textContent = `
            .deporte-theme-button { box-shadow: 0 2px 8px rgba(34,197,94,0.15); transition: background 0.5s cubic-bezier(0.4,0,0.2,1); }
            .deporte-theme-button svg { transition: transform 0.5s cubic-bezier(0.4,0,0.2,1); }
            @media (max-width: 768px) {
                .deporte-theme-container { top: 1rem !important; right: 1rem !important; }
                .deporte-theme-button { width: 44px !important; height: 44px !important; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ==========================================
// Exportar funciones para uso global
// ==========================================

window.initializeThemeSystem = initializeThemeSystem;
window.cambiarTema = cambiarTema;
window.cambiarColorDeTema = cambiarColorDeTema;
window.colocarTema = colocarTema;
window.adjustIcons = adjustIcons;
window.detectArtePage = detectArtePage;
window.detectTechPage = detectTechPage;
window.detectEducacionPage = detectEducacionPage;
window.createArtisticThemeEffects = createArtisticThemeEffects;

// Inicializar el sistema de temas al cargar el archivo
if (typeof initializeThemeSystem === 'function') {
    initializeThemeSystem();
}