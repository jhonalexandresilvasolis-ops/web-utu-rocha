// ==========================================
// Header.js - Funcionalidad del encabezado
// ==========================================

/**
 * Función para actualizar el logo del navegador según el tema
 */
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

// Exportar funciones para uso global
window.actualizarLogoNav = actualizarLogoNav;