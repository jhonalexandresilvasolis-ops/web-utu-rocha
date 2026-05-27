// ==========================================
// COMPATIBILIDAD-NAVEGADORES.JS - VERSIÓN MEJORADA
// Previene errores de extensiones, bloqueos y asegura compatibilidad total
// ==========================================

(function() {
    'use strict';

    // ==========================================
    // POLYFILLS ESENCIALES
    // ==========================================

    // Polyfill para Object.assign (IE11, navegadores antiguos)
    if (typeof Object.assign !== 'function') {
        Object.defineProperty(Object, 'assign', {
            value: function assign(target) {
                if (target == null) {
                    throw new TypeError('Cannot convert undefined or null to object');
                }
                const to = Object(target);
                for (let index = 1; index < arguments.length; index++) {
                    const nextSource = arguments[index];
                    if (nextSource != null) {
                        for (const nextKey in nextSource) {
                            if (Object.prototype.hasOwnProperty.call(nextSource, nextKey)) {
                                to[nextKey] = nextSource[nextKey];
                            }
                        }
                    }
                }
                return to;
            },
            writable: true,
            configurable: true
        });
    }

    // Polyfill para Array.from (IE11, Samsung Internet antiguo)
    if (!Array.from) {
        Array.from = (function() {
            const toStr = Object.prototype.toString;
            const isCallable = function(fn) {
                return typeof fn === 'function' || toStr.call(fn) === '[object Function]';
            };
            const toInteger = function(value) {
                const number = Number(value);
                if (isNaN(number)) return 0;
                if (number === 0 || !isFinite(number)) return number;
                return (number > 0 ? 1 : -1) * Math.floor(Math.abs(number));
            };
            const maxSafeInteger = Math.pow(2, 53) - 1;
            const toLength = function(value) {
                const len = toInteger(value);
                return Math.min(Math.max(len, 0), maxSafeInteger);
            };

            return function from(arrayLike) {
                const C = this;
                const items = Object(arrayLike);
                if (arrayLike == null) {
                    throw new TypeError('Array.from requires an array-like object - not null or undefined');
                }
                const mapFn = arguments.length > 1 ? arguments[1] : void undefined;
                let T;
                if (typeof mapFn !== 'undefined') {
                    if (!isCallable(mapFn)) {
                        throw new TypeError('Array.from: when provided, the second argument must be a function');
                    }
                    if (arguments.length > 2) {
                        T = arguments[2];
                    }
                }
                const len = toLength(items.length);
                const A = isCallable(C) ? Object(new C(len)) : new Array(len);
                let k = 0;
                let kValue;
                while (k < len) {
                    kValue = items[k];
                    if (mapFn) {
                        A[k] = typeof T === 'undefined' ? mapFn(kValue, k) : mapFn.call(T, kValue, k);
                    } else {
                        A[k] = kValue;
                    }
                    k += 1;
                }
                A.length = len;
                return A;
            };
        }());
    }

    // Polyfill para Element.closest (IE11, Edge antiguo)
    if (!Element.prototype.closest) {
        Element.prototype.closest = function(s) {
            let el = this;
            do {
                if (el.matches(s)) return el;
                el = el.parentElement || el.parentNode;
            } while (el !== null && el.nodeType === 1);
            return null;
        };
    }

    // Polyfill para Element.matches (IE11)
    if (!Element.prototype.matches) {
        Element.prototype.matches = Element.prototype.msMatchesSelector || 
                                     Element.prototype.webkitMatchesSelector;
    }

    // Polyfill para NodeList.forEach (IE11, Edge antiguo)
    if (window.NodeList && !NodeList.prototype.forEach) {
        NodeList.prototype.forEach = Array.prototype.forEach;
    }

    // Polyfill para String.prototype.includes (IE11)
    if (!String.prototype.includes) {
        String.prototype.includes = function(search, start) {
            if (typeof start !== 'number') {
                start = 0;
            }
            if (start + search.length > this.length) {
                return false;
            } else {
                return this.indexOf(search, start) !== -1;
            }
        };
    }

    // Polyfill para Array.prototype.includes (IE11, Samsung Internet antiguo)
    if (!Array.prototype.includes) {
        Object.defineProperty(Array.prototype, 'includes', {
            value: function(searchElement, fromIndex) {
                if (this == null) {
                    throw new TypeError('"this" is null or not defined');
                }
                const o = Object(this);
                const len = o.length >>> 0;
                if (len === 0) return false;
                const n = fromIndex | 0;
                let k = Math.max(n >= 0 ? n : len - Math.abs(n), 0);
                while (k < len) {
                    if (o[k] === searchElement) return true;
                    k++;
                }
                return false;
            }
        });
    }

    // Polyfill para CustomEvent (IE11)
    (function() {
        if (typeof window.CustomEvent === 'function') return false;
        
        function CustomEvent(event, params) {
            params = params || { bubbles: false, cancelable: false, detail: null };
            const evt = document.createEvent('CustomEvent');
            evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
            return evt;
        }
        window.CustomEvent = CustomEvent;
    })();

    // ==========================================
    // DETECCIÓN DE NAVEGADORES
    // ==========================================

    const detectBrowser = () => {
        const ua = window.navigator.userAgent;
        const vendor = window.navigator.vendor;
        
        return {
            isBrave: (navigator.brave && navigator.brave.isBrave?.name === 'isBrave') || ua.includes('Brave'),
            isOpera: (!!window.opr && !!window.opr.addons) || !!window.opera || ua.includes('OPR') || ua.includes('Opera'),
            isEdge: ua.includes('Edg/'),
            isChrome: ua.includes('Chrome') && !ua.includes('Edg') && !ua.includes('OPR') && !ua.includes('Samsung'),
            isSamsung: ua.includes('SamsungBrowser') || ua.includes('Samsung'),
            isUCBrowser: ua.includes('UCBrowser') || ua.includes('UCWEB'),
            isSafari: /Safari/.test(ua) && /Apple Computer/.test(vendor) && !/Chrome/.test(ua),
            isFirefox: ua.includes('Firefox'),
            isIE: ua.includes('MSIE') || ua.includes('Trident/')
        };
    };

    const browser = detectBrowser();

    // ==========================================
    // SUPRIMIR ERRORES DE EXTENSIONES Y BLOQUEOS
    // ==========================================

    const suppressConsoleErrors = () => {
        const originalError = console.error;
        const originalWarn = console.warn;
        
        console.error = function(...args) {
            const errorMsg = args.join(' ');
            
            const errorsToSuppress = [
                'runtime.lastError',
                'message port closed',
                'Could not establish connection',
                'Receiving end does not exist',
                'ERR_BLOCKED_BY_CLIENT',
                'gen_204',
                'Extension context invalidated',
                'Extension manifest',
                'chrome-extension://',
                'moz-extension://',
                'safari-extension://',
                'edge-extension://',
                'Failed to load resource',
                'net::ERR',
                'googleapis.com',
                'gstatic.com',
                'doubleclick.net',
                'googlesyndication.com'
            ];
            
            if (errorsToSuppress.some(err => errorMsg.includes(err))) {
                return;
            }
            
            originalError.apply(console, args);
        };

        console.warn = function(...args) {
            const warnMsg = args.join(' ');
            
            const warningsToSuppress = [
                'Deprecated',
                'chrome-extension',
                'extension'
            ];
            
            if (warningsToSuppress.some(warn => warnMsg.includes(warn))) {
                return;
            }
            
            originalWarn.apply(console, args);
        };

        // Capturar errores de recursos bloqueados
        window.addEventListener('error', (e) => {
            if (e.message && (
                e.message.includes('ERR_BLOCKED_BY_CLIENT') ||
                e.message.includes('gen_204') ||
                e.message.includes('googleapis.com') ||
                e.message.includes('Could not establish connection') ||
                e.message.includes('Extension context') ||
                e.message.includes('chrome-extension') ||
                e.message.includes('moz-extension')
            )) {
                e.stopImmediatePropagation();
                e.preventDefault();
            }
        }, true);

        // Capturar errores no manejados de promesas
        window.addEventListener('unhandledrejection', (e) => {
            if (e.reason && (
                e.reason.message?.includes('runtime.lastError') ||
                e.reason.message?.includes('Could not establish connection') ||
                e.reason.message?.includes('Extension context')
            )) {
                e.preventDefault();
            }
        });
    };

    // ==========================================
    // INTERCEPTAR LLAMADAS A chrome.runtime
    // ==========================================

    const patchChromeRuntime = () => {
        if (typeof chrome !== 'undefined' && chrome.runtime) {
            const originalSendMessage = chrome.runtime.sendMessage;
            
            chrome.runtime.sendMessage = function(...args) {
                try {
                    if (originalSendMessage) {
                        return originalSendMessage.apply(this, args);
                    }
                } catch (error) {
                    if (error.message?.includes('Could not establish connection') ||
                        error.message?.includes('Extension context invalidated')) {
                        return;
                    }
                    throw error;
                }
            };
        }
    };

    // ==========================================
    // PREVENIR CARGA DE GOOGLE MAPS IFRAME
    // ==========================================

    const preventMapsIframeLoad = () => {
        const mapContainer = document.querySelector('.map-container');
        const mapIframe = mapContainer?.querySelector('iframe');
        
        if (!mapIframe || !mapContainer) return;

        console.log('Navegador con bloqueo detectado - Previniendo carga de Google Maps iframe');
        
        mapIframe.remove();
        showMapsFallback(mapContainer);
    };

    // ==========================================
    // MOSTRAR FALLBACK DE MAPA
    // ==========================================

    const showMapsFallback = (container) => {
        console.log('Mostrando alternativa de Google Maps');
        
        const fallback = document.createElement('div');
        fallback.className = 'map-fallback';
        fallback.setAttribute('role', 'region');
        fallback.setAttribute('aria-label', 'Información de ubicación alternativa');
        
        fallback.innerHTML = `
            <div class="map-fallback-content">
                <svg class="map-fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <h3>Escuela Técnica Rocha</h3>
                <p><strong>Dirección:</strong> Batlle y Ordóñez y Orosman de los Santos</p>
                <p><strong>Teléfonos:</strong> 598 4472 2237 - 4472 2787</p>
                <div class="map-fallback-actions">
                    <a href="https://www.google.com/maps/search/?api=1&query=-34.477497,-54.360284" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="map-fallback-button">
                        Ver en Google Maps
                    </a>
                    <a href="https://www.openstreetmap.org/#map=17/-34.477497/-54.360284" 
                       target="_blank" 
                       rel="noopener noreferrer"
                       class="map-fallback-button secondary">
                        Ver en OpenStreetMap
                    </a>
                </div>
                <p class="map-fallback-notice">
                    <small>El mapa integrado no está disponible debido a configuraciones de privacidad de tu navegador.</small>
                </p>
            </div>
        `;
        
        container.appendChild(fallback);
    };

    // ==========================================
    // FIX PARA SAMSUNG INTERNET
    // ==========================================

    const fixSamsungInternetIssues = () => {
        if (!browser.isSamsung) return;
        
        // Fix para problemas de transform en Samsung Internet
        document.addEventListener('DOMContentLoaded', () => {
            const style = document.createElement('style');
            style.textContent = `
                * {
                    -webkit-backface-visibility: hidden;
                    -webkit-transform: translateZ(0);
                    -webkit-perspective: 1000;
                }
            `;
            document.head.appendChild(style);
        });
    };

    // ==========================================
    // FIX PARA UC BROWSER
    // ==========================================

    const fixUCBrowserIssues = () => {
        if (!browser.isUCBrowser) return;
        
        // UC Browser tiene problemas con position: sticky
        document.addEventListener('DOMContentLoaded', () => {
            const stickyElements = document.querySelectorAll('[style*="position: sticky"], [style*="position:sticky"]');
            stickyElements.forEach(el => {
                el.style.position = 'relative';
            });
        });
    };

    // ==========================================
    // FIX PARA SAFARI
    // ==========================================

    const fixSafariIssues = () => {
        if (!browser.isSafari) return;
        
        // Safari tiene problemas con backdrop-filter en algunos casos
        if (CSS.supports('backdrop-filter', 'blur(10px)') || CSS.supports('-webkit-backdrop-filter', 'blur(10px)')) {
            document.documentElement.classList.add('supports-backdrop-filter');
        }
    };

    // ==========================================
    // INICIALIZACIÓN
    // ==========================================

    const initializeCompatibility = () => {
        console.log('Inicializando compatibilidad para:', 
            Object.keys(browser).filter(k => browser[k])[0] || 'navegador desconocido');
        
        // Suprimir errores de consola
        suppressConsoleErrors();
        
        // Parchear chrome.runtime
        if (browser.isOpera || browser.isEdge || browser.isChrome) {
            patchChromeRuntime();
        }
        
        // Prevenir carga del iframe de Google Maps en navegadores con bloqueo
        if (browser.isBrave || browser.isOpera) {
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', preventMapsIframeLoad);
            } else {
                preventMapsIframeLoad();
            }
        }
        
        // Fixes específicos por navegador
        fixSamsungInternetIssues();
        fixUCBrowserIssues();
        fixSafariIssues();
        
        console.log('Compatibilidad inicializada correctamente');
    };

    // Ejecutar lo antes posible
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeCompatibility);
    } else {
        initializeCompatibility();
    }

})();