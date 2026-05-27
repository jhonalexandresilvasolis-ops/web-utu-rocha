/* =====================================
   FLECHA.JS - Lógica del Botón Flecha al Inicio
   VERSIÓN CORREGIDA - Posicionamiento fijo garantizado
   ===================================== */

const CONFIG_FLECHA = {
    scrollThreshold: 300,
    animationDuration: 400,
    scrollThrottle: 16,
    
    selectors: {
        container: '#boton-flecha-inicio',
        button: '.boton-flecha',
        target: '#nav-buttons'
    },
    
    classes: {
        visible: 'visible',
        loading: 'loading'
    }
};

class BotonFlechaInicio {
    constructor(config = CONFIG_FLECHA) {
        this.config = config;
        this.elementos = {};
        this.estado = {
            visible: false,
            scrolling: false,
            ultimoScroll: 0,
            fixApplied: false
        };
        
        // CAMBIO: throttle ahora se importa desde core-utils.js
        this.handleScroll = throttle(this.handleScroll.bind(this), this.config.scrollThrottle);
        this.handleClick = this.handleClick.bind(this);
        this.handleKeydown = this.handleKeydown.bind(this);
        this.applyPositionFix = this.applyPositionFix.bind(this);
        
        this.init();
    }
    
    init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setup());
        } else {
            this.setup();
        }
    }
    
    setup() {
        try {
            this.obtenerElementos();
            this.aplicarFixCritico();
            this.configurarEventListeners();
            this.estadoInicial();
            this.setupMutationObserver();
            
            console.log('✅ Botón flecha inicializado correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar botón flecha:', error);
        }
    }
    
    obtenerElementos() {
        this.elementos.container = document.querySelector(this.config.selectors.container);
        
        if (!this.elementos.container) {
            throw new Error(`No se encontró el contenedor: ${this.config.selectors.container}`);
        }
        
        this.elementos.button = this.elementos.container.querySelector(this.config.selectors.button);
        
        if (!this.elementos.button) {
            throw new Error(`No se encontró el botón: ${this.config.selectors.button}`);
        }
        
        this.elementos.target = document.querySelector(this.config.selectors.target);
    }
    
    aplicarFixCritico() {
        this.applyPositionFix();
        this.estado.fixApplied = true;
        
        setTimeout(() => this.applyPositionFix(), 100);
        setTimeout(() => this.applyPositionFix(), 500);
        setTimeout(() => this.applyPositionFix(), 1000);
    }
    
    applyPositionFix() {
        const container = this.elementos.container;
        if (!container) return;
        
        if (container.parentElement !== document.body) {
            console.log('📦 Moviendo botón al final del body');
            document.body.appendChild(container);
        }
        
        container.style.cssText = `
            position: fixed !important;
            bottom: 30px !important;
            right: 30px !important;
            z-index: 2147483647 !important;
            pointer-events: auto !important;
            isolation: isolate !important;
            will-change: transform, opacity !important;
            transform: translate3d(0, 0, 0) !important;
            backface-visibility: hidden !important;
            margin: 0 !important;
            padding: 0 !important;
        `;
        
        if (this.elementos.button) {
            this.elementos.button.style.display = 'flex';
        }
        
        const bodyStyle = window.getComputedStyle(document.body);
        if (bodyStyle.position === 'relative') {
            document.body.style.position = 'static';
        }
        
        const styles = window.getComputedStyle(container);
        const isFixed = styles.position === 'fixed';
        const hasHighZIndex = parseInt(styles.zIndex) > 1000;
        
        if (isFixed && hasHighZIndex) {
            console.log('✅ Posicionamiento fijo aplicado correctamente');
            console.log(`   - position: ${styles.position}`);
            console.log(`   - z-index: ${styles.zIndex}`);
            console.log(`   - bottom: ${styles.bottom}`);
            console.log(`   - right: ${styles.right}`);
        } else {
            console.warn('⚠️ Posicionamiento no se aplicó completamente');
            console.warn(`   - position: ${styles.position} (esperado: fixed)`);
            console.warn(`   - z-index: ${styles.zIndex} (esperado: >1000)`);
        }
    }
    
    setupMutationObserver() {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && 
                    (mutation.attributeName === 'style' || mutation.attributeName === 'class')) {
                    
                    const container = this.elementos.container;
                    if (!container) return;
                    
                    const styles = window.getComputedStyle(container);
                    
                    if (styles.position !== 'fixed') {
                        console.warn('⚠️ Posición cambió, re-aplicando fix');
                        this.applyPositionFix();
                    }
                }
            });
        });
        
        if (this.elementos.container) {
            observer.observe(this.elementos.container, {
                attributes: true,
                attributeFilter: ['style', 'class']
            });
        }
        
        this.mutationObserver = observer;
    }
    
    configurarEventListeners() {
        window.addEventListener('scroll', this.handleScroll, { passive: true });
        
        if (this.elementos.button) {
            this.elementos.button.addEventListener('click', this.handleClick);
            this.elementos.button.addEventListener('keydown', this.handleKeydown);
        }
        
        // CAMBIO: throttle ahora se importa desde core-utils.js
        window.addEventListener('resize', throttle(() => {
            this.checkScrollPosition();
            this.applyPositionFix();
        }, 250), { passive: true });
        
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                this.applyPositionFix();
            }
        });
    }
    
    estadoInicial() {
        this.checkScrollPosition();
    }
    
    handleScroll() {
        this.checkScrollPosition();
    }
    
    checkScrollPosition() {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop;
        const shouldShow = scrollY > this.config.scrollThreshold;
        
        if (shouldShow !== this.estado.visible) {
            this.estado.visible = shouldShow;
            this.toggleVisibilidad(shouldShow);
        }
        
        this.estado.ultimoScroll = scrollY;
    }
    
    toggleVisibilidad(mostrar) {
        if (mostrar) {
            this.mostrarBoton();
        } else {
            this.ocultarBoton();
        }
    }
    
    mostrarBoton() {
        if (!this.elementos.container) return;
        
        this.elementos.container.classList.add(this.config.classes.visible);
        
        if (this.elementos.button) {
            this.elementos.button.setAttribute('tabindex', '0');
        }
        
        console.log('🔼 Botón flecha mostrado');
    }
    
    ocultarBoton() {
        if (!this.elementos.container) return;
        
        this.elementos.container.classList.remove(this.config.classes.visible);
        
        if (this.elementos.button) {
            this.elementos.button.setAttribute('tabindex', '-1');
        }
        
        console.log('🔽 Botón flecha oculto');
    }
    
    handleClick(event) {
        event.preventDefault();
        this.scrollToTop();
    }
    
    handleKeydown(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            this.scrollToTop();
        }
    }
    
    scrollToTop() {
        if (this.estado.scrolling) return;
        
        this.estado.scrolling = true;
        
        if (this.elementos.button) {
            this.elementos.button.classList.add(this.config.classes.loading);
        }
        
        if ('scrollTo' in window && typeof window.scrollTo === 'function') {
            try {
                window.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: 'smooth'
                });
                
                this.waitForScrollEnd(() => {
                    this.finalizarScroll();
                });
                
            } catch (error) {
                console.warn('Scroll suave no disponible, usando fallback');
                this.scrollToTopFallback();
            }
        } else {
            this.scrollToTopFallback();
        }
        
        console.log('🚀 Iniciando scroll al inicio');
    }
    
    scrollToTopFallback() {
        const startPosition = window.pageYOffset;
        const duration = this.config.animationDuration;
        let startTime = null;
        
        const animateScroll = (currentTime) => {
            if (startTime === null) startTime = currentTime;
            
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const easedProgress = this.easeInOutQuad(progress);
            
            const scrollPosition = startPosition * (1 - easedProgress);
            window.scrollTo(0, scrollPosition);
            
            if (progress < 1) {
                requestAnimationFrame(animateScroll);
            } else {
                this.finalizarScroll();
            }
        };
        
        requestAnimationFrame(animateScroll);
    }
    
    waitForScrollEnd(callback) {
        let scrollTimer = null;
        let lastScrollTop = window.pageYOffset;
        
        const checkScroll = () => {
            const currentScrollTop = window.pageYOffset;
            
            if (currentScrollTop === lastScrollTop || currentScrollTop === 0) {
                clearTimeout(scrollTimer);
                callback();
            } else {
                lastScrollTop = currentScrollTop;
                scrollTimer = setTimeout(checkScroll, 50);
            }
        };
        
        scrollTimer = setTimeout(checkScroll, 50);
        
        setTimeout(() => {
            if (scrollTimer) {
                clearTimeout(scrollTimer);
                callback();
            }
        }, this.config.animationDuration + 200);
    }
    
    finalizarScroll() {
        this.estado.scrolling = false;
        
        if (this.elementos.button) {
            this.elementos.button.classList.remove(this.config.classes.loading);
        }
        
        console.log('✅ Scroll al inicio completado');
    }
    
    easeInOutQuad(t) {
        return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    }
    
    destroy() {
        window.removeEventListener('scroll', this.handleScroll);
        
        if (this.elementos.button) {
            this.elementos.button.removeEventListener('click', this.handleClick);
            this.elementos.button.removeEventListener('keydown', this.handleKeydown);
        }
        
        if (this.mutationObserver) {
            this.mutationObserver.disconnect();
        }
        
        this.elementos = {};
        this.estado = {};
        
        console.log('🧹 Botón flecha destruido');
    }
}

let botonFlechaInstance = null;

function initBotonFlecha() {
    if (!botonFlechaInstance) {
        botonFlechaInstance = new BotonFlechaInicio();
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBotonFlecha);
} else {
    initBotonFlecha();
}

window.BotonFlechaInicio = BotonFlechaInicio;

window.reiniciarBotonFlecha = function() {
    if (botonFlechaInstance) {
        botonFlechaInstance.destroy();
        botonFlechaInstance = null;
    }
    initBotonFlecha();
};

function emergencyButtonFix() {
    const container = document.querySelector('#boton-flecha-inicio, .boton-flecha-container');
    if (!container) {
        console.warn('⚠️ Botón flecha no encontrado en el DOM');
        return;
    }
    
    if (container.parentElement !== document.body) {
        console.log('📦 Fix de emergencia: Moviendo botón al final del body');
        document.body.appendChild(container);
    }
    
    container.style.cssText = `
        position: fixed !important;
        bottom: 30px !important;
        right: 30px !important;
        z-index: 2147483647 !important;
        pointer-events: auto !important;
        isolation: isolate !important;
        will-change: transform, opacity !important;
        transform: translate3d(0, 0, 0) !important;
        display: block !important;
        backface-visibility: hidden !important;
        margin: 0 !important;
        padding: 0 !important;
    `;
    
    const styles = window.getComputedStyle(container);
    const isVisible = styles.position === 'fixed' && 
                     parseInt(styles.zIndex) > 1000;
    
    if (isVisible) {
        console.log('✅ Botón flecha: posicionamiento correcto');
    } else {
        console.error('❌ Botón flecha: error en posicionamiento');
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', emergencyButtonFix);
} else {
    emergencyButtonFix();
}

setTimeout(emergencyButtonFix, 100);
setTimeout(emergencyButtonFix, 500);
setTimeout(emergencyButtonFix, 1000);
setTimeout(emergencyButtonFix, 2000);

const domObserver = new MutationObserver(() => {
    const container = document.querySelector('#boton-flecha-inicio, .boton-flecha-container');
    if (container) {
        const styles = window.getComputedStyle(container);
        if (styles.position !== 'fixed') {
            emergencyButtonFix();
        }
    }
});

if (document.body) {
    domObserver.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
    });
}

window.debugBotonFlecha = emergencyButtonFix;

window.addEventListener('error', function(event) {
    if (event.error && event.error.message && event.error.message.includes('flecha')) {
        console.error('❌ Error en botón flecha:', event.error);
    }
});

console.log('📜 Script del botón flecha cargado correctamente');
console.log('💡 Ejecuta "debugBotonFlecha()" en consola si el botón no aparece');