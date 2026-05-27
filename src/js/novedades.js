/**
 * NOVEDADES.JS - Funcionalidad mejorada para la página de noticias
 */

(function() {
    'use strict';

    // VARIABLES GLOBALES
    let intersectionObserver = null;
    const newsCards = document.querySelectorAll('.news-card');
    const shareButtons = document.querySelectorAll('.share-btn');

    // UTILIDADES

    function isWebShareSupported() {
        return 'share' in navigator && navigator.canShare;
    }

    function showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            padding: 12px 16px;
            border-radius: 8px;
            background: #FEE2E2;
            color: #991B1B;
            border: 2px solid #DC2626;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            max-width: 300px;
            word-wrap: break-word;
        `;
        errorDiv.textContent = message;
        errorDiv.setAttribute('role', 'alert');
        errorDiv.setAttribute('aria-live', 'assertive');

        document.body.appendChild(errorDiv);

        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.style.opacity = '0';
                errorDiv.style.transform = 'translateX(100%)';
                errorDiv.style.transition = 'all 0.3s ease';
                setTimeout(() => {
                    errorDiv.remove();
                }, 300);
            }
        }, 5000);
    }

    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            padding: 12px 16px;
            border-radius: 8px;
            background: #DCFCE7;
            color: #166534;
            border: 2px solid #16A34A;
            font-weight: 600;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideInRight 0.3s ease;
        `;
        successDiv.textContent = message;
        
        document.body.appendChild(successDiv);
        setTimeout(() => successDiv.remove(), 3000);
    }

    function extractNewsData(newsCard) {
        const shareBtn = newsCard.querySelector('.share-btn');
        const titleElement = newsCard.querySelector('.news-title');
        const summaryElement = newsCard.querySelector('.news-summary');
        const newsId = newsCard.getAttribute('id');
        
        const baseUrl = window.location.origin + window.location.pathname;
        const newsUrl = newsId ? `${baseUrl}#${newsId}` : baseUrl;
        
        return {
            title: shareBtn?.getAttribute('data-title') || titleElement?.textContent?.trim() || 'Noticia',
            text: shareBtn?.getAttribute('data-text') || summaryElement?.textContent?.trim() || '',
            url: newsUrl,
            id: newsId
        };
    }

    // FUNCIONALIDAD DE SCROLL A NOTICIAS

    function highlightNewsCard(newsCard) {
        newsCard.classList.add('news-highlighted');
        
        setTimeout(() => {
            newsCard.classList.remove('news-highlighted');
        }, 4000);
    }

    function scrollToNewsCard(newsId) {
        const targetCard = document.getElementById(newsId);
        
        if (!targetCard) {
            console.warn(`No se encontró la noticia con ID: ${newsId}`);
            return;
        }

        setTimeout(() => {
            const navbarHeight = 80;
            const extraPadding = 20;
            const targetPosition = targetCard.offsetTop - navbarHeight - extraPadding;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            setTimeout(() => {
                highlightNewsCard(targetCard);
            }, 800);

        }, 100);
    }

    function checkForNewsHash() {
        const hash = window.location.hash;
        
        if (hash && hash.startsWith('#news-')) {
            const newsId = hash.substring(1);
            console.log(`Detectado hash para noticia: ${newsId}`);
            scrollToNewsCard(newsId);
        }
    }

    // FUNCIONALIDAD DE COMPARTIR

    async function copyToClipboard(text) {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                return true;
            } else {
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.opacity = '0';
                document.body.appendChild(textArea);
                textArea.select();
                const success = document.execCommand('copy');
                document.body.removeChild(textArea);
                return success;
            }
        } catch (error) {
            console.error('Error al copiar:', error);
            return false;
        }
    }

    function showShareMenu(newsData, shareButton) {
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9998;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.2s ease;
        `;

        const menu = document.createElement('div');
        menu.style.cssText = `
            background: var(--bg-primary);
            border: 2px solid var(--border-soft);
            border-radius: 12px;
            padding: 20px;
            max-width: 400px;
            width: 90%;
            box-shadow: var(--shadow-soft);
            animation: slideIn 0.3s ease;
            position: relative;
        `;

        const shareUrl = `${newsData.title}\n\n${newsData.text}\n\n${newsData.url}`;
        const encodedUrl = encodeURIComponent(newsData.url);
        const encodedTitle = encodeURIComponent(newsData.title);
        const encodedText = encodeURIComponent(newsData.text);

        menu.innerHTML = `
            <h3 style="margin: 0 0 15px 0; color: var(--heading-color);">Compartir noticia</h3>
            <div style="display: grid; gap: 10px;">
                <button class="share-option" data-action="copy">
                    📋 Copiar enlace y texto
                </button>
                <button class="share-option" data-action="whatsapp" data-url="https://wa.me/?text=${encodeURIComponent(shareUrl)}">
                    📱 WhatsApp
                </button>
                <button class="share-option" data-action="telegram" data-url="https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}">
                    ✈️ Telegram
                </button>
                <button class="share-option" data-action="twitter" data-url="https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}">
                    🦅 Twitter
                </button>
                <button class="share-option" data-action="email" data-url="mailto:?subject=${encodedTitle}&body=${encodeURIComponent(shareUrl)}">
                    📧 Email
                </button>
                <button class="share-option" data-action="native" style="border-top: 1px solid var(--border-soft); margin-top: 10px; padding-top: 15px;">
                    📤 Compartir nativo (si está disponible)
                </button>
            </div>
            <button class="share-close" style="position: absolute; top: 10px; right: 10px; background: none; border: none; font-size: 24px; cursor: pointer; color: var(--text-muted);">×</button>
        `;

        const shareOptions = menu.querySelectorAll('.share-option');
        shareOptions.forEach(option => {
            option.style.cssText = `
                width: 100%;
                padding: 12px;
                border: 2px solid var(--border-soft);
                border-radius: 8px;
                background: var(--bg-secondary);
                color: var(--text-primary);
                cursor: pointer;
                transition: all 0.2s ease;
                text-align: left;
                font-size: 14px;
            `;
        });

        overlay.appendChild(menu);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeMenu();
        });

        menu.querySelector('.share-close').addEventListener('click', closeMenu);

        shareOptions.forEach(option => {
            option.addEventListener('click', async (e) => {
                const action = e.target.dataset.action;
                const url = e.target.dataset.url;

                switch (action) {
                    case 'copy':
                        const copied = await copyToClipboard(shareUrl);
                        if (copied) {
                            showSuccessMessage('¡Enlace copiado al portapapeles!');
                        } else {
                            showErrorMessage('No se pudo copiar');
                        }
                        break;
                    case 'native':
                        if (isWebShareSupported()) {
                            try {
                                await navigator.share({
                                    title: newsData.title,
                                    text: newsData.text,
                                    url: newsData.url
                                });
                                showSuccessMessage('¡Noticia compartida exitosamente!');
                            } catch (error) {
                                if (error.name !== 'AbortError') {
                                    showErrorMessage('Error al compartir');
                                }
                            }
                        } else {
                            showErrorMessage('Compartir nativo no disponible');
                        }
                        break;
                    default:
                        if (url) {
                            window.open(url, '_blank', 'noopener,noreferrer');
                            showSuccessMessage('¡Abriendo aplicación para compartir!');
                        }
                }
                closeMenu();
            });

            option.addEventListener('mouseenter', (e) => {
                e.target.style.background = 'var(--hover-bg)';
                e.target.style.borderColor = 'var(--accent-blue)';
            });

            option.addEventListener('mouseleave', (e) => {
                e.target.style.background = 'var(--bg-secondary)';
                e.target.style.borderColor = 'var(--border-soft)';
            });
        });

        function closeMenu() {
            overlay.style.animation = 'fadeOut 0.2s ease';
            setTimeout(() => overlay.remove(), 200);
        }
    }

    async function handleShare(event) {
        event.preventDefault();
        event.stopPropagation();
        
        const shareButton = event.currentTarget;
        const newsCard = shareButton.closest('.news-card');
        
        if (!newsCard) {
            console.error('No se pudo encontrar la tarjeta de noticia');
            showErrorMessage('Error: No se pudo acceder a los datos de la noticia');
            return;
        }

        const newsData = extractNewsData(newsCard);
        console.log('Compartiendo noticia:', newsData.title, 'URL:', newsData.url);
        showShareMenu(newsData, shareButton);
    }

    function initializeShareFunctionality() {
        shareButtons.forEach(button => {
            button.addEventListener('click', handleShare);
            
            button.setAttribute('tabindex', '0');
            
            button.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleShare(event);
                }
            });
        });

        console.log(`Funcionalidad de compartir inicializada para ${shareButtons.length} botones`);
    }

    // ANIMACIONES FADE-IN

    function applyFadeInAnimation(card, index) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.classList.add('fade-in-active');
        
        const delay = index * 0.1;
        card.style.animationDelay = `${delay}s`;
    }

    function handleIntersection(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && !entry.target.classList.contains('fade-in-active')) {
                const cardIndex = Array.from(newsCards).indexOf(entry.target);
                applyFadeInAnimation(entry.target, cardIndex);
                intersectionObserver.unobserve(entry.target);
            }
        });
    }

    function initializeFadeInAnimations() {
        if (!window.IntersectionObserver) {
            console.warn('Intersection Observer no soportado. Las animaciones no se aplicarán.');
            newsCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
            return;
        }

        const observerOptions = {
            root: null,
            rootMargin: '20px 0px -50px 0px',
            threshold: 0.1
        };

        intersectionObserver = new IntersectionObserver(handleIntersection, observerOptions);

        newsCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'opacity 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            
            intersectionObserver.observe(card);
        });

        console.log(`Animaciones fade-in inicializadas para ${newsCards.length} tarjetas`);
    }

    // NAVEGACIÓN DE TARJETAS

    function handleCardClick(event) {
        if (event.target.closest('.share-btn')) {
            return;
        }

        const card = event.currentTarget;
        const url = card.getAttribute('data-url');
        
        if (!url) {
            return;
        }

        try {
            card.style.transform = 'scale(0.98)';
            card.style.opacity = '0.8';
            
            setTimeout(() => {
                if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('//')) {
                    window.open(url, '_blank', 'noopener,noreferrer');
                } else {
                    window.location.href = url;
                }
                
                card.style.transform = '';
                card.style.opacity = '';
            }, 150);
            
        } catch (error) {
            console.error('Error al navegar:', error);
            showErrorMessage('Error al abrir la noticia');
            
            card.style.transform = '';
            card.style.opacity = '';
        }
    }

    function initializeCardNavigation() {
        newsCards.forEach(card => {
            if (card.hasAttribute('data-url')) {
                card.style.cursor = 'pointer';
                card.addEventListener('click', handleCardClick);
                
                card.setAttribute('tabindex', '0');
                card.setAttribute('role', 'link');
                
                const url = card.getAttribute('data-url');
                const title = card.querySelector('.news-title')?.textContent?.trim() || 'Noticia';
                card.setAttribute('aria-label', `Leer noticia completa: ${title}`);
                
                card.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleCardClick(event);
                    }
                });
            }
        });

        console.log(`Navegación de tarjetas inicializada para ${newsCards.length} elementos`);
    }

    // GESTIÓN DE RECURSOS

    function cleanup() {
        if (intersectionObserver) {
            intersectionObserver.disconnect();
            intersectionObserver = null;
        }
        
        shareButtons.forEach(button => {
            button.removeEventListener('click', handleShare);
        });
        
        newsCards.forEach(card => {
            card.removeEventListener('click', handleCardClick);
        });
    }

    // INICIALIZACIÓN

    function initialize() {
        if (newsCards.length === 0) {
            console.warn('No se encontraron tarjetas de noticias');
            return;
        }

        try {
            checkForNewsHash();
            
            initializeShareFunctionality();
            initializeFadeInAnimations();
            initializeCardNavigation();
            
            console.log('✅ novedades.js inicializado correctamente');
            
        } catch (error) {
            console.error('Error al inicializar novedades.js:', error);
            showErrorMessage('Error al cargar algunas funcionalidades de la página');
        }
    }

    // EVENTOS DEL DOCUMENTO

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }

    window.addEventListener('beforeunload', cleanup);
    
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#news-')) {
            const newsId = hash.substring(1);
            scrollToNewsCard(newsId);
        }
    });
    
    document.addEventListener('visibilitychange', () => {
        if (document.hidden && intersectionObserver) {
            intersectionObserver.disconnect();
        } else if (!document.hidden && intersectionObserver && newsCards.length > 0) {
            newsCards.forEach(card => {
                if (!card.classList.contains('fade-in-active')) {
                    intersectionObserver.observe(card);
                }
            });
        }
    });

})();

// ESTILOS CSS ADICIONALES
const additionalStyles = `
.news-card.fade-in-active {
    opacity: 1 !important;
    transform: translateY(0) !important;
}

.news-card[data-url] {
    transition: transform 0.15s ease, opacity 0.15s ease;
}

.news-card[data-url]:hover {
    transform: translateY(-6px) scale(1.02);
}

.error-message {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    animation: slideInRight 0.3s ease;
}

@keyframes slideInRight {
    from {
        opacity: 0;
        transform: translateX(100%);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes fadeOut {
    from { opacity: 1; }
    to { opacity: 0; }
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: scale(0.9) translateY(-20px);
    }
    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}

@media (prefers-reduced-motion: reduce) {
    .news-card {
        animation: none !important;
        transition: none !important;
        opacity: 1 !important;
        transform: none !important;
    }
    
    .error-message {
        animation: none;
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);