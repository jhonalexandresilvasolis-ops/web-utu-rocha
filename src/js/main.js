// ==========================================
// Main.js - Archivo principal de inicialización MEJORADO (CON SIDEBAR OPCIONAL)
// ==========================================


// Variable global para almacenar el tema actual
let temaActual;

// Configuración global para habilitar/deshabilitar sidebar
const SIDEBAR_CONFIG = {
    enabled: true, // Cambiar a false para deshabilitar completamente el sidebar
    autoLoad: true, // Carga automática con la página
    excludePages: [] // Páginas donde NO mostrar el sidebar
};

// ==========================================
// Funciones de utilidad para carga de componentes
// ==========================================

// Función para cargar los archivos HTML de manera asíncrona
async function cargarComponente(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Error al cargar el componente: ${response.statusText}`);
        }
        return await response.text();
    } catch (error) {
        console.error(`⚠️ Error al cargar ${url}:`, error);
        return null;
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

        // Ejecutar inicializaciones específicas según el componente
        await initializeComponentByType(elementId);

    } catch (error) {
        console.error(`Error al cargar el componente ${componentUrl}:`, error);
    }
}

// Función para inicializar componentes específicos
async function initializeComponentByType(elementId) {
    // Si es el header, ejecutamos los scripts específicos
    if (elementId === "header-placeholder") {
        loadScript('./js/buscador.js');
        setTimeout(() => {
            if (typeof actualizarLogoNav === 'function') {
                actualizarLogoNav();
                const observer = new MutationObserver(actualizarLogoNav);
                observer.observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: ['data-bs-theme']
                });
            }
        }, 100);
    }

    // Si es el footer, aplicamos los estilos específicos
    if (elementId === "footer-placeholder") {
        if (typeof initializeFooterIcons === 'function') {
            initializeFooterIcons();
        }
    }

    // Si es el botón de tema, inicializamos su funcionalidad
    if (elementId === "theme-toggle-placeholder") {
        if (typeof initializeThemeSystem === 'function') {
            setTimeout(initializeThemeSystem, 100);
        }
    }

    // Si es el preloader, inicializamos su funcionalidad
    if (elementId === "preloader-placeholder") {
        if (typeof initializePreloader === 'function') {
            initializePreloader();
        }
    }

    // Si es el botón flecha, inicializamos su funcionalidad
    if (elementId === "arrow-button-placeholder") {
        await loadScript('./js/boton-flecha.js');
        console.log('✅ Botón flecha inicializado automáticamente');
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

// Función CORREGIDA para cargar dinámicamente archivos de script
function loadScript(src) {
    return new Promise((resolve, reject) => {
        // Verificar si el script ya existe
        if (document.querySelector(`script[src="${src}"]`)) {
            resolve(true); // CORREGIDO: retornar true explícitamente
            return;
        }

        const script = document.createElement('script');
        script.src = src;
        script.onload = () => resolve(true); // CORREGIDO: retornar true al cargar
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`)); // CORREGIDO: error más descriptivo
        document.body.appendChild(script);
    });
}

// ==========================================
// Sistema de configuración del botón flecha
// ==========================================

// Configuración global del botón flecha
const ARROW_BUTTON_CONFIG = {
    // Habilitar/deshabilitar el botón flecha globalmente
    enabled: true,

    // Páginas donde NO mostrar el botón flecha (por URL o identificador)
    excludePages: [
        // Ejemplo: 'login.html', 'checkout.html'
    ],

    // Configuración del comportamiento
    behavior: {
        showAfterScroll: 300, // pixels
        scrollTarget: '#header-placeholder', // selector al que ir, null para top
        animationSpeed: 600, // ms
    },

    // Configuración de apariencia
    appearance: {
        position: 'bottom-right', // 'bottom-right', 'bottom-left', 'top-right', 'top-left'
        theme: 'auto', // 'auto', 'light', 'dark', 'custom'
        size: 'normal', // 'small', 'normal', 'large'
    }
};

// Función para verificar si el botón flecha debe mostrarse en la página actual
function shouldShowArrowButton() {
    // Verificar si está habilitado globalmente
    if (!ARROW_BUTTON_CONFIG.enabled) {
        return false;
    }

    // Verificar si la página está excluida
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop();

    for (const excludedPage of ARROW_BUTTON_CONFIG.excludePages) {
        if (currentPath.includes(excludedPage) || currentPage === excludedPage) {
            console.log(`🚫 Botón flecha deshabilitado para: ${excludedPage}`);
            return false;
        }
    }

    // Verificar si hay suficiente contenido para hacer scroll
    const bodyHeight = document.body.scrollHeight;
    const windowHeight = window.innerHeight;

    if (bodyHeight <= windowHeight + 100) {
        console.log('📏 Contenido insuficiente para mostrar botón flecha');
        return false;
    }

    return true;
}

// Función para verificar si el sidebar debe mostrarse en la página actual
function shouldShowSidebar() {
    // Verificar si está habilitado globalmente
    if (!SIDEBAR_CONFIG.enabled) {
        return false;
    }

    // Verificar si la página está excluida
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split('/').pop();

    for (const excludedPage of SIDEBAR_CONFIG.excludePages) {
        if (currentPath.includes(excludedPage) || currentPage === excludedPage) {
            console.log(`🚫 Sidebar deshabilitado para: ${excludedPage}`);
            return false;
        }
    }

    return true;
}

// Función para aplicar configuración personalizada al botón flecha
function applyArrowButtonConfig() {
    const container = document.getElementById('boton-flecha-inicio');
    if (!container) return;

    const config = ARROW_BUTTON_CONFIG;

    // Aplicar posición
    const positions = {
        'bottom-right': { bottom: '30px', right: '30px', top: 'auto', left: 'auto' },
        'bottom-left': { bottom: '30px', left: '30px', top: 'auto', right: 'auto' },
        'top-right': { top: '100px', right: '30px', bottom: 'auto', left: 'auto' },
        'top-left': { top: '100px', left: '30px', bottom: 'auto', right: 'auto' }
    };

    const pos = positions[config.appearance.position] || positions['bottom-right'];
    Object.assign(container.style, pos);

    // Aplicar tamaño
    const button = container.querySelector('.boton-flecha');
    if (button) {
        const sizes = {
            'small': { width: '48px', height: '48px' },
            'normal': { width: '56px', height: '56px' },
            'large': { width: '64px', height: '64px' }
        };

        const size = sizes[config.appearance.size] || sizes['normal'];
        Object.assign(button.style, size);

        // Ajustar icono proporcionalmente
        const icon = button.querySelector('.flecha-icono');
        if (icon) {
            const iconSizes = {
                'small': '18px',
                'normal': '24px',
                'large': '28px'
            };
            const iconSize = iconSizes[config.appearance.size] || iconSizes['normal'];
            icon.style.width = iconSize;
            icon.style.height = iconSize;
        }
    }
}

// ==========================================
// Función principal de inicialización MEJORADA
// ==========================================

async function initializeApp() {
    console.log('🚀 Inicializando aplicación...');
    console.log('📄 Página actual:', document.title);
    console.log('🔗 URL actual:', window.location.pathname);

    // Crear placeholders básicos
    createPlaceholder('preloader-placeholder', 'prepend');
    createPlaceholder('theme-toggle-placeholder');

    // Crear placeholder para botón flecha si debe mostrarse
    if (shouldShowArrowButton()) {
        createPlaceholder('arrow-button-placeholder');
        console.log('✅ Botón flecha habilitado para esta página');
    }

    // Lista de componentes a cargar básicos
    const componentsToLoad = [
        { id: "preloader-placeholder", url: "./componentes/preloader.html" },
        { id: "theme-toggle-placeholder", url: "./componentes/theme-toggle.html" },
        { id: "header-placeholder", url: "./componentes/header.html" },
        { id: "footer-placeholder", url: "./componentes/footer.html" }
    ];

    // Agregar botón flecha a la lista si debe mostrarse
    if (shouldShowArrowButton()) {
        componentsToLoad.push({
            id: "arrow-button-placeholder",
            url: "./componentes/boton-flecha.html"
        });
    }

    // Cargar componentes básicos
    try {
        await Promise.all(
            componentsToLoad.map(component =>
                loadComponent(component.id, component.url)
            )
        );
        console.log('✅ Componentes básicos cargados');

        // Aplicar configuración del botón flecha después de cargar
        if (shouldShowArrowButton()) {
            setTimeout(() => {
                applyArrowButtonConfig();
                console.log('⚙️ Configuración del botón flecha aplicada');
            }, 500);
        }

        // Inicializar sidebar si está habilitado
        if (shouldShowSidebar()) {
            await initializeSidebar();
        }

        // Verificación final después de que todo esté cargado
        setTimeout(() => {
            performFinalVerification();
        }, 1000);

    } catch (error) {
        console.error('⚠️ Error al cargar componentes:', error);
    }
}

// Función CORREGIDA para inicializar el sidebar
async function initializeSidebar() {
    try {
        console.log('🔧 Inicializando sidebar...');
        
        // Cargar CSS del sidebar
        await loadCSS('./css/sidebar-navigation.css');
        console.log('✅ CSS del sidebar cargado');

        // Cargar JavaScript del sidebar
        await loadScript('./js/sidebar-navigation.js');
        console.log('✅ JavaScript del sidebar cargado');

        console.log('✅ Sidebar inicializado correctamente');

    } catch (error) {
        console.error('⌐ Error al inicializar sidebar:', error);
    }
}

// Función CORREGIDA para cargar CSS dinámicamente
function loadCSS(href) {
    return new Promise((resolve, reject) => {
        // Verificar si el CSS ya existe
        if (document.querySelector(`link[href="${href}"]`)) {
            resolve(true); // CORREGIDO: retornar true explícitamente
            return;
        }

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve(true); // CORREGIDO: retornar true al cargar
        link.onerror = () => reject(new Error(`Failed to load CSS: ${href}`)); // CORREGIDO: error más descriptivo
        document.head.appendChild(link);
    });
}

// Función para verificación final de componentes
function performFinalVerification() {
    const isArtePage = typeof detectArtePage === 'function' && detectArtePage();
    const button = document.getElementById('boton-tema');
    const toggleSwitch = button?.closest('.toggle-switch');

    console.log('🔍 Verificación final:', {
        isArtePage,
        buttonExists: !!button,
        toggleSwitchExists: !!toggleSwitch,
        hasArtisticClass: toggleSwitch?.classList.contains('artistic-theme'),
        arrowButtonExists: !!document.getElementById('boton-flecha-inicio'),
        sidebarEnabled: SIDEBAR_CONFIG.enabled,
        sidebarExists: !!document.getElementById('sidebar-indicator')
    });

    // Si es página de arte pero el botón no tiene los estilos, aplicarlos
    if (isArtePage && toggleSwitch && !toggleSwitch.classList.contains('artistic-theme')) {
        console.log('🔧 Aplicando estilos artísticos en verificación final...');
        toggleSwitch.classList.add('artistic-theme');

        const container = button.closest('.container-boton-cambiar-tema');
        if (container) {
            container.classList.add('artistic-container');
        }

        if (typeof createArtisticThemeEffects === 'function') {
            createArtisticThemeEffects(button);
        }
    }

    // Verificación específica del botón flecha
    const arrowButton = document.getElementById('boton-flecha-inicio');
    if (shouldShowArrowButton() && !arrowButton) {
        console.warn('⚠️ El botón flecha debería estar presente pero no se encontró');
        // Intentar cargar manualmente como fallback
        setTimeout(() => {
            createPlaceholder('arrow-button-placeholder');
            loadComponent('arrow-button-placeholder', './componentes/boton-flecha.html');
        }, 100);
    }
}

// ==========================================
// API pública para control de componentes
// ==========================================

// Función para mostrar/ocultar manualmente el botón flecha
window.toggleArrowButton = function (show = null) {
    const container = document.getElementById('boton-flecha-inicio');
    if (!container) {
        console.warn('⚠️ Botón flecha no encontrado');
        return;
    }

    if (show === null) {
        // Toggle automático
        container.classList.toggle('visible');
    } else if (show) {
        container.classList.add('visible');
    } else {
        container.classList.remove('visible');
    }
};

// Función para cambiar la configuración del botón flecha dinámicamente
window.configureArrowButton = function (newConfig) {
    Object.assign(ARROW_BUTTON_CONFIG, newConfig);
    applyArrowButtonConfig();
    console.log('⚙️ Configuración del botón flecha actualizada:', newConfig);
};

// Función para obtener la configuración actual
window.getArrowButtonConfig = function () {
    return { ...ARROW_BUTTON_CONFIG };
};

// Función para cambiar configuración del sidebar
window.configureSidebar = function (newConfig) {
    Object.assign(SIDEBAR_CONFIG, newConfig);
    console.log('⚙️ Configuración del sidebar actualizada:', newConfig);
    
    // Si se deshabilitó, intentar cerrar el sidebar abierto
    if (!SIDEBAR_CONFIG.enabled && typeof window.closeSidebar === 'function') {
        window.closeSidebar();
    }
};

// Función para obtener configuración del sidebar
window.getSidebarConfig = function () {
    return { ...SIDEBAR_CONFIG };
};

// ==========================================
// Inicialización de la aplicación
// ==========================================

// Inicializar la aplicación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", initializeApp);

// También inicializar si el DOM ya está listo (por si este script se carga tarde)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Exportar funciones para uso global
window.loadComponent = loadComponent;
window.loadScript = loadScript;
window.shouldShowArrowButton = shouldShowArrowButton;
window.shouldShowSidebar = shouldShowSidebar;

