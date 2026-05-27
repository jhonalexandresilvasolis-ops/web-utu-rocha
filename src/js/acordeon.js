/* Función de acordeón mejorada - Opción 2 (Recomendada) */
function muestraOcultaAcordeon(id, boton) {
    const bloqueActual = document.getElementById(id);
    if (!bloqueActual) {
        console.error(`No se encontró el elemento con ID: ${id}`);
        return;
    }
    
    const estaActivo = bloqueActual.classList.contains("activo");
    const statusRegion = createStatusRegion();
    const panelTitle = boton.textContent.trim();

    // Encontrar el contenedor acordeón más cercano
    const contenedorAcordeon = boton.closest('.acordeon');
    if (!contenedorAcordeon) {
        console.error('No se encontró el contenedor acordeón');
        return;
    }
    
    // Cerrar todos los paneles en este acordeón específico
    const bloquesEnEsteAcordeon = contenedorAcordeon.querySelectorAll('.bloque');
    const botonesEnEsteAcordeon = contenedorAcordeon.querySelectorAll('.titulo-acordeon');

    // Cerrar todos los bloques
    bloquesEnEsteAcordeon.forEach(bloque => {
        bloque.classList.remove("activo");
        bloque.setAttribute("inert", "");
        bloque.setAttribute("aria-hidden", "true");
    });

    // Resetear todos los botones
    botonesEnEsteAcordeon.forEach(btn => {
        btn.setAttribute("aria-expanded", "false");
    });

    // Si el bloque no estaba activo, activarlo
    if (!estaActivo) {
        bloqueActual.classList.add("activo");
        boton.setAttribute("aria-expanded", "true");
        bloqueActual.removeAttribute("inert");
        bloqueActual.setAttribute("aria-hidden", "false");
        
        // Gestión del foco mejorada
        setTimeout(() => {
            const firstFocusable = bloqueActual.querySelector('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
            if (firstFocusable) {
                firstFocusable.focus();
            } else {
                bloqueActual.setAttribute('tabindex', '0');
                bloqueActual.focus();
            }
        }, 150);
        
        statusRegion.textContent = `Sección "${panelTitle}" expandida`;
    } else {
        statusRegion.textContent = `Sección "${panelTitle}" colapsada`;
    }
}

function createStatusRegion() {
    if (!document.getElementById('accordion-status')) {
        const statusRegion = document.createElement('div');
        statusRegion.id = 'accordion-status';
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
    return document.getElementById('accordion-status');
}


// Función alternativa para expandir acordeón por ID específico
function expandirAcordeonPorId(buttonId) {
    setTimeout(() => {
        const botonAcordeon = document.getElementById(buttonId);
        
        if (botonAcordeon) {
            // Verificar si el acordeón no está ya expandido
            const isExpanded = botonAcordeon.getAttribute('aria-expanded') === 'true';
            
            if (!isExpanded) {
                botonAcordeon.click();
            }
            
            // Hacer scroll suave hasta el elemento
            botonAcordeon.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }, 100);
}

