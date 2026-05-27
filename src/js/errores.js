// ====================================================================
// MANEJO ACCESIBLE DE ERRORES UTU ROCHA
// ====================================================================

(function() {
    'use strict';
    
    let errorShown = false;
    
    function showAccessibleError(message, type = 'error') {
        // Solo mostrar un error a la vez
        if (errorShown) return;
        errorShown = true;
        
        const colors = {
            error: { bg: '#d32f2f', text: 'white' },
            warning: { bg: '#f57c00', text: 'white' },
            network: { bg: '#1976d2', text: 'white' }
        };
        
        const color = colors[type] || colors.error;
        
        const errorAlert = document.createElement('div');
        errorAlert.id = 'utu-error-alert';
        errorAlert.setAttribute('role', 'alert');
        errorAlert.setAttribute('aria-live', 'assertive');
        
        errorAlert.style.cssText = `
            position: fixed; 
            top: 20px; 
            left: 50%; 
            transform: translateX(-50%);
            background: ${color.bg}; 
            color: ${color.text}; 
            padding: 16px 20px;
            border-radius: 8px; 
            z-index: 999999; 
            font-size: 16px;
            font-family: system-ui, sans-serif;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            max-width: 90vw;
            text-align: center;
            border: 2px solid ${color.bg === '#d32f2f' ? '#b71c1c' : 'rgba(255,255,255,0.3)'};
        `;
        
        errorAlert.innerHTML = `
            <div style="margin-bottom: 12px;">
                <strong>⚠️ ${message}</strong>
            </div>
            <div>
                <button id="reload-btn" 
                        style="margin-right: 8px; padding: 8px 16px; 
                               background: white; color: ${color.bg}; 
                               border: none; border-radius: 4px; 
                               cursor: pointer; font-weight: bold;
                               font-size: 14px;">
                    🔄 Recargar página
                </button>
                <button id="close-error-btn" 
                        style="padding: 8px 16px; 
                               background: transparent; color: ${color.text}; 
                               border: 2px solid ${color.text}; border-radius: 4px; 
                               cursor: pointer; font-size: 14px;">
                    ✕ Cerrar aviso
                </button>
            </div>
        `;
        
        // Insertar en el DOM
        document.body.insertBefore(errorAlert, document.body.firstChild);
        
        // Eventos de botones
        document.getElementById('reload-btn').addEventListener('click', () => {
            location.reload();
        });
        
        document.getElementById('close-error-btn').addEventListener('click', () => {
            errorAlert.remove();
            errorShown = false;
        });
        
        // Auto-cerrar después de 45 segundos
        setTimeout(() => {
            if (errorAlert.parentNode) {
                errorAlert.remove();
                errorShown = false;
            }
        }, 45000);
    }
    
    // Errores JavaScript generales
    window.addEventListener('error', (e) => {
        console.error('JavaScript Error:', e);
        showAccessibleError('Ha ocurrido un error en la página', 'error');
    });
    
    // Errores de promesas/async
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Promise Rejection:', e.reason);
        showAccessibleError('Error de conexión o carga de datos', 'network');
    });
    
    // Errores de recursos (scripts, imágenes críticas)
    window.addEventListener('error', (e) => {
        if (e.target && e.target !== window) {
            const tagName = e.target.tagName?.toLowerCase();
            if (tagName === 'script' || (tagName === 'link' && e.target.rel === 'stylesheet')) {
                console.error('Resource Error:', e.target.src || e.target.href);
                showAccessibleError('Error cargando recursos necesarios', 'warning');
            }
        }
    }, true);
    
})();