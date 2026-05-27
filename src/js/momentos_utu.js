// Variables globales
let galleryData = {};
let galleryConfig = {};
let currentImageIndex = 0;
let currentCategory = '';
let currentImages = [];
let activeFilter = 'all';

// Clase principal para manejar la galería
class GalleryManager {
    constructor() {
        this.modal = document.getElementById('photo-modal');
        this.modalMediaContainer = this.modal.querySelector('.modal-media-container');
        this.modalTitle = this.modal.querySelector('.modal-image-title');
        this.modalDescription = this.modal.querySelector('.modal-image-description');
        this.closeBtn = this.modal.querySelector('.modal-close');
        this.prevBtn = this.modal.querySelector('.modal-prev');
        this.nextBtn = this.modal.querySelector('.modal-next');
        this.backdrop = this.modal.querySelector('.modal-backdrop');
        
        this.init();
    }

    async init() {
        try {
            await this.loadGalleryData();
            this.createFloatingParticles();
            this.createFilterMenu();
            this.populateGallery();
            this.setupEventListeners();
            this.animateOnScroll();
        } catch (error) {
            console.error('Error initializing gallery:', error);
            this.showErrorMessage('Error al cargar las imágenes de la galería');
        }
    }

    async loadGalleryData() {
        try {
            const response = await fetch('./data/gallery-data.json');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            
            galleryConfig = {
                metadata: data.metadata,
                settings: data.settings,
                categories: data.categories
            };
            
            galleryData = {};
            Object.keys(data.categories).forEach(categoryKey => {
                const category = data.categories[categoryKey];
                galleryData[categoryKey] = category.images.map(img => ({
                    id: img.id,
                    src: img.src,
                    title: img.title,
                    description: img.description,
                    type: this.detectMediaType(img),
                    date: img.date,
                    photographer: img.photographer,
                    thumbnail: img.thumbnail,
                    filename: img.filename
                }));
            });
            
            console.log('Gallery data loaded successfully:', galleryData);
            console.log('Gallery config loaded:', galleryConfig);
        } catch (error) {
            console.error('Error loading gallery data:', error);
            throw error;
        }
    }

    createFilterMenu() {
        const filterContainer = document.getElementById('filter-buttons');
        if (!filterContainer || !galleryConfig.categories) {
            console.warn('Filter container not found or no categories available');
            return;
        }

        filterContainer.innerHTML = '';

        const allButton = document.createElement('button');
        allButton.className = 'filter-btn active';
        allButton.setAttribute('data-filter', 'all');
        allButton.setAttribute('aria-pressed', 'true');
        
        const allCount = Object.values(galleryData).reduce((total, category) => total + category.length, 0);
        allButton.innerHTML = `
            <span class="filter-btn-icon">🏛️</span>
            Todas las categorías
            <span class="filter-count">${allCount}</span>
        `;
        
        filterContainer.appendChild(allButton);

        Object.keys(galleryConfig.categories).forEach(categoryKey => {
            const categoryData = galleryConfig.categories[categoryKey];
            const categoryImages = galleryData[categoryKey] || [];
            
            if (categoryImages.length === 0) return;

            const button = document.createElement('button');
            button.className = 'filter-btn';
            button.setAttribute('data-filter', categoryKey);
            button.setAttribute('aria-pressed', 'false');
            
            button.innerHTML = `
                <span class="filter-btn-icon">${categoryData.icon || '📁'}</span>
                ${categoryData.title}
                <span class="filter-count">${categoryImages.length}</span>
            `;
            
            filterContainer.appendChild(button);
        });

        this.setupFilterEvents();
    }

    setupFilterEvents() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleFilterClick(e.target.closest('.filter-btn'));
            });

            button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.handleFilterClick(button);
                }
            });
        });
    }

    handleFilterClick(button) {
        if (!button) return;

        const filterValue = button.getAttribute('data-filter');
        const previousActiveButton = document.querySelector('.filter-btn.active');
        
        if (activeFilter === filterValue) return;

        if (previousActiveButton) {
            previousActiveButton.classList.remove('active');
            previousActiveButton.setAttribute('aria-pressed', 'false');
        }
        
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        
        activeFilter = filterValue;

        this.applyFilter(filterValue);

        const firstVisibleSection = document.querySelector('.gallery-section:not(.hidden)');
        if (firstVisibleSection && filterValue !== 'all') {
            firstVisibleSection.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    }

    applyFilter(filterValue) {
        const sections = document.querySelectorAll('.gallery-section');
        
        sections.forEach(section => {
            const sectionCategory = section.getAttribute('data-category');
            
            if (filterValue === 'all') {
                this.showSection(section);
            } else if (sectionCategory === filterValue) {
                this.showSection(section);
            } else {
                this.hideSection(section);
            }
        });

        this.updateFilterIndicator(filterValue);
    }

    showSection(section) {
        section.classList.remove('hidden');
        section.style.display = 'block';
        
        setTimeout(() => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }, 10);
    }

    hideSection(section) {
        section.style.opacity = '0';
        section.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            section.classList.add('hidden');
        }, 300);
    }

    updateFilterIndicator(filterValue) {
        const filterMenu = document.querySelector('.filter-menu');
        if (filterMenu) {
            let activeTitle = 'Todas las categorías';
            if (filterValue !== 'all' && galleryConfig.categories[filterValue]) {
                activeTitle = galleryConfig.categories[filterValue].title;
            }
            
            filterMenu.setAttribute('data-active-filter', filterValue);
        }
    }

    detectMediaType(imageData) {
        if (imageData.type) return imageData.type;
        
        const src = imageData.src || '';
        const filename = imageData.filename || '';
        const videoExtensions = ['.mp4', '.webm', '.mov', '.avi', '.mkv'];
        
        const isVideo = videoExtensions.some(ext => {
            return src.toLowerCase().includes(ext) || filename.toLowerCase().includes(ext);
        });
        
        return isVideo ? 'video' : 'image';
    }

    buildVideoUrl(imageData) {
        return imageData.src;
    }

    handleGitHubVideo(imageData) {
        const container = document.createElement('div');
        container.className = 'github-video-placeholder';
        container.innerHTML = `
            <div class="video-download-info">
                <div class="download-icon">🎹</div>
                <h3>${imageData.title}</h3>
                <p>${imageData.description}</p>
                <a href="${imageData.src}" target="_blank" class="download-btn">
                    Descargar Video (Archivo Grande)
                </a>
                <p class="file-info">Este video es demasiado grande para reproducir en línea</p>
            </div>
        `;
        return container;
    }

    isGitHubReleaseVideo(imageData) {
        return imageData.src && 
               imageData.src.includes('github.com') && 
               imageData.src.includes('releases/download');
    }

    showErrorMessage(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ef4444;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            z-index: 1001;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    createFloatingParticles() {
        const enableAnimations = galleryConfig.settings?.enableAnimations !== false;
        if (!enableAnimations) return;

        const particlesContainer = document.createElement('div');
        particlesContainer.classList.add('floating-particles');
        document.body.appendChild(particlesContainer);

        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            
            const colors = ['var(--primary-color)', 'var(--secondary-color)', 'var(--accent-color)'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            particlesContainer.appendChild(particle);
        }
    }

    populateGallery() {
        if (!galleryData || Object.keys(galleryData).length === 0) {
            console.warn('No gallery data available');
            return;
        }

        Object.keys(galleryData).forEach(category => {
            const container = document.getElementById(category);
            if (container && galleryData[category]) {
                this.renderCategory(container, galleryData[category], category);
            } else {
                console.warn(`Container not found for category: ${category}`);
            }
        });
    }

    renderCategory(container, images, category) {
        container.innerHTML = '';
        
        if (!images || !Array.isArray(images)) {
            console.warn(`No valid images found for category: ${category}`);
            return;
        }
        
        images.forEach((image, index) => {
            const galleryItem = this.createGalleryItem(image, index, category);
            container.appendChild(galleryItem);
        });

        this.animateGalleryItems(container);
    }

    createGalleryItem(imageData, index, category) {
        if (!imageData) {
            console.warn('Invalid image data:', imageData);
            return document.createElement('div');
        }

        const item = document.createElement('div');
        item.classList.add('gallery-item');
        item.setAttribute('data-index', index);
        item.setAttribute('data-category', category);
        
        const mediaType = this.detectMediaType(imageData);
        item.setAttribute('data-type', mediaType);
        
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Ver ${mediaType === 'video' ? 'video' : 'imagen'}: ${imageData.title || 'Sin título'}`);

        const img = document.createElement('img');
        img.alt = imageData.title || `${mediaType === 'video' ? 'Video' : 'Imagen'} de la galería`;
        img.loading = 'lazy';

        if (mediaType === 'video') {
            if (imageData.thumbnail) {
                img.src = imageData.thumbnail;
            } else {
                img.src = this.createPlaceholderImage(300, 225);
                console.warn(`Video ${imageData.src} should have a thumbnail for better UX`);
            }
            
            const playIcon = document.createElement('div');
            playIcon.classList.add('video-play-icon');
            
            if (this.isGitHubReleaseVideo(imageData)) {
                playIcon.innerHTML = '⬇️';
                playIcon.title = 'Descargar video';
            }
            
            item.appendChild(playIcon);
        } else {
            img.src = imageData.src;
            
            img.onerror = () => {
                console.warn(`Failed to load image: ${imageData.src}`);
                const errorImage = galleryConfig.settings?.errorImage || 'img/placeholder-error.webp';
                img.src = errorImage;
                img.alt = 'Imagen no disponible';
            };
        }

        const overlay = document.createElement('div');
        overlay.classList.add('gallery-overlay');
        
        let overlayContent = `
            <h3>${imageData.title || 'Sin título'}</h3>
            <p>${imageData.description || 'Sin descripción disponible'}</p>
        `;
        
        if (imageData.date) {
            const formattedDate = formatDate(new Date(imageData.date));
            overlayContent += `<p class="image-date">${formattedDate}</p>`;
        }
        
        if (imageData.photographer) {
            const creditLabel = mediaType === 'video' ? 'Autor' : 'Fotógrafo';
            overlayContent += `<p class="image-photographer">${creditLabel}: ${imageData.photographer}</p>`;
        }
        
        overlay.innerHTML = overlayContent;

        item.appendChild(img);
        item.appendChild(overlay);

        item.addEventListener('click', () => this.openModal(imageData, index, category));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.openModal(imageData, index, category);
            }
        });

        return item;
    }

    createPlaceholderImage(width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#e2e8f0');
        gradient.addColorStop(1, '#cbd5e1');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);
        
        ctx.fillStyle = '#64748b';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Cargando...', width/2, height/2);
        
        return canvas.toDataURL();
    }

    animateGalleryItems(container) {
        const enableAnimations = galleryConfig.settings?.enableAnimations !== false;
        if (!enableAnimations) return;

        const items = container.querySelectorAll('.gallery-item');
        items.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px) scale(0.9)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                item.style.opacity = '1';
                item.style.transform = 'translateY(0) scale(1)';
            }, index * 100);
        });
    }

    setupEventListeners() {
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.backdrop.addEventListener('click', () => this.closeModal());
        this.prevBtn.addEventListener('click', () => this.navigateImage(-1));
        this.nextBtn.addEventListener('click', () => this.navigateImage(1));

        document.addEventListener('keydown', (e) => {
            if (this.modal.classList.contains('active')) {
                switch(e.key) {
                    case 'Escape':
                        this.closeModal();
                        break;
                    case 'ArrowLeft':
                        this.navigateImage(-1);
                        break;
                    case 'ArrowRight':
                        this.navigateImage(1);
                        break;
                }
            }
        });

        window.addEventListener('scroll', throttle(() => this.animateOnScroll(), 100));
        
        this.setupTouchNavigation();
    }

    setupTouchNavigation() {
        let startX = 0;
        let startY = 0;

        this.modalMediaContainer.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        this.modalMediaContainer.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;

            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;

            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    this.navigateImage(1);
                } else {
                    this.navigateImage(-1);
                }
            }

            startX = 0;
            startY = 0;
        });
    }

    openModal(imageData, index, category) {
        if (!imageData || !galleryData[category]) {
            console.warn('Invalid data for modal:', { imageData, category });
            return;
        }

        currentImageIndex = index;
        currentCategory = category;
        currentImages = galleryData[category];

        this.modalMediaContainer.innerHTML = '';

        const mediaType = this.detectMediaType(imageData);

        let mediaElement;
        if (mediaType === 'video') {
            if (this.isGitHubReleaseVideo(imageData)) {
                mediaElement = this.handleGitHubVideo(imageData);
            } else {
                mediaElement = document.createElement('video');
                mediaElement.className = 'modal-video';
                mediaElement.src = this.buildVideoUrl(imageData);
                mediaElement.controls = true;
                mediaElement.preload = 'metadata';
                mediaElement.alt = imageData.title || 'Video de la galería';
                
                mediaElement.addEventListener('error', (e) => {
                    console.error('Error loading video:', e);
                    console.error('Video URL:', mediaElement.src);
                    
                    const placeholder = this.handleGitHubVideo(imageData);
                    this.modalMediaContainer.innerHTML = '';
                    this.modalMediaContainer.appendChild(placeholder);
                });
                
                mediaElement.addEventListener('loadedmetadata', () => {
                    console.log(`Video cargado: ${mediaElement.videoWidth}x${mediaElement.videoHeight}`);
                });
                
                mediaElement.addEventListener('pause', () => {
                    console.log('Video pausado');
                });
            }
        } else {
            mediaElement = document.createElement('img');
            mediaElement.className = 'modal-image';
            mediaElement.src = imageData.src;
            mediaElement.alt = imageData.title || 'Imagen de la galería';
        }

        this.modalMediaContainer.appendChild(mediaElement);
        
        const modalInfo = this.modal.querySelector('.modal-info');
        modalInfo.innerHTML = `
            <h3 id="modal-title" class="modal-image-title">${imageData.title || 'Sin título'}</h3>
            <p class="modal-image-description">${imageData.description || 'Sin descripción disponible'}</p>
            <div class="modal-image-meta">
                ${imageData.date ? `<p><strong>Fecha:</strong> ${formatDate(new Date(imageData.date))}</p>` : ''}
                ${imageData.photographer ? `<p><strong>${mediaType === 'video' ? 'Autor' : 'Fotografía'}:</strong> ${imageData.photographer}</p>` : ''}
                ${mediaType === 'video' ? '<p><strong>Tipo:</strong> Video</p>' : '<p><strong>Tipo:</strong> Imagen</p>'}
            </div>
        `;

        this.modal.classList.add('active');
        this.modal.setAttribute('aria-hidden', 'false');
        
        this.closeBtn.focus();
        
        document.body.style.overflow = 'hidden';

        this.updateNavigationButtons();
    }

    closeModal() {
        const video = this.modalMediaContainer.querySelector('.modal-video');
        if (video) {
            video.pause();
            video.currentTime = 0;
        }

        this.modal.classList.remove('active');
        this.modal.setAttribute('aria-hidden', 'true');
        
        document.body.style.overflow = '';
        
        const activeItem = document.querySelector(`[data-category="${currentCategory}"][data-index="${currentImageIndex}"]`);
        if (activeItem) {
            activeItem.focus();
        }
    }

    navigateImage(direction) {
        if (!currentImages || currentImages.length === 0) {
            console.warn('No images available for navigation');
            return;
        }

        const newIndex = currentImageIndex + direction;
        
        if (newIndex >= 0 && newIndex < currentImages.length) {
            currentImageIndex = newIndex;
            const imageData = currentImages[currentImageIndex];
            
            if (!imageData) {
                console.warn('Invalid image data at index:', currentImageIndex);
                return;
            }
            
            const currentVideo = this.modalMediaContainer.querySelector('.modal-video');
            if (currentVideo) {
                currentVideo.pause();
                currentVideo.currentTime = 0;
            }
            
            this.modalMediaContainer.style.opacity = '0';
            this.modalMediaContainer.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                this.modalMediaContainer.innerHTML = '';

                const mediaType = this.detectMediaType(imageData);

                let mediaElement;
                if (mediaType === 'video') {
                    if (this.isGitHubReleaseVideo(imageData)) {
                        mediaElement = this.handleGitHubVideo(imageData);
                    } else {
                        mediaElement = document.createElement('video');
                        mediaElement.className = 'modal-video';
                        mediaElement.src = this.buildVideoUrl(imageData);
                        mediaElement.controls = true;
                        mediaElement.preload = 'metadata';
                        mediaElement.alt = imageData.title || 'Video de la galería';
                        
                        mediaElement.addEventListener('error', (e) => {
                            console.error('Error loading video:', e);
                            const placeholder = this.handleGitHubVideo(imageData);
                            this.modalMediaContainer.innerHTML = '';
                            this.modalMediaContainer.appendChild(placeholder);
                        });
                        
                        mediaElement.addEventListener('loadedmetadata', () => {
                            console.log(`Video cargado: ${mediaElement.videoWidth}x${mediaElement.videoHeight}`);
                        });
                    }
                } else {
                    mediaElement = document.createElement('img');
                    mediaElement.className = 'modal-image';
                    mediaElement.src = imageData.src;
                    mediaElement.alt = imageData.title || 'Imagen de la galería';
                }

                this.modalMediaContainer.appendChild(mediaElement);
                
                const modalInfo = this.modal.querySelector('.modal-info');
                modalInfo.innerHTML = `
                    <h3 id="modal-title" class="modal-image-title">${imageData.title || 'Sin título'}</h3>
                    <p class="modal-image-description">${imageData.description || 'Sin descripción disponible'}</p>
                    <div class="modal-image-meta">
                        ${imageData.date ? `<p><strong>Fecha:</strong> ${formatDate(new Date(imageData.date))}</p>` : ''}
                        ${imageData.photographer ? `<p><strong>${mediaType === 'video' ? 'Autor' : 'Fotografía'}:</strong> ${imageData.photographer}</p>` : ''}
                        ${mediaType === 'video' ? '<p><strong>Tipo:</strong> Video</p>' : '<p><strong>Tipo:</strong> Imagen</p>'}
                    </div>
                `;
                
                this.modalMediaContainer.style.opacity = '1';
                this.modalMediaContainer.style.transform = 'scale(1)';
            }, 150);

            this.updateNavigationButtons();
        }
    }

    updateNavigationButtons() {
        if (!currentImages) return;
        
        this.prevBtn.style.display = currentImageIndex > 0 ? 'block' : 'none';
        this.nextBtn.style.display = currentImageIndex < currentImages.length - 1 ? 'block' : 'none';
    }

    animateOnScroll() {
        const sections = document.querySelectorAll('.gallery-section');
        const triggerBottom = window.innerHeight / 5 * 4;

        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop < triggerBottom) {
                section.classList.add('show');
            }
        });
    }

    filterGallery(category) {
        this.applyFilter(category);
        
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        
        const activeButton = document.querySelector(`[data-filter="${category}"]`);
        if (activeButton) {
            activeButton.classList.add('active');
            activeButton.setAttribute('aria-pressed', 'true');
        }
        
        activeFilter = category;
    }

    searchImages(query) {
        if (!galleryData) return;
        
        const sections = document.querySelectorAll('.gallery-section');
        const lowerQuery = query.toLowerCase();
        
        sections.forEach(section => {
            const category = section.dataset.category;
            const images = galleryData[category];
            const container = section.querySelector('.gallery-grid');
            
            if (!images) return;
            
            const filteredImages = images.filter(img => 
                (img.title && img.title.toLowerCase().includes(lowerQuery)) ||
                (img.description && img.description.toLowerCase().includes(lowerQuery)) ||
                (img.photographer && img.photographer.toLowerCase().includes(lowerQuery))
            );

            if (filteredImages.length > 0) {
                section.style.display = 'block';
                this.renderCategory(container, filteredImages, category);
            } else {
                section.style.display = 'none';
            }
        });
    }

    async refreshGalleryData() {
        try {
            await this.loadGalleryData();
            this.createFilterMenu();
            this.populateGallery();
            console.log('Gallery data refreshed successfully');
        } catch (error) {
            console.error('Error refreshing gallery data:', error);
            this.showErrorMessage('Error al actualizar las imágenes');
        }
    }

    getGalleryInfo() {
        return {
            metadata: galleryConfig.metadata,
            settings: galleryConfig.settings,
            totalImages: Object.values(galleryData).reduce((total, category) => total + category.length, 0),
            categories: Object.keys(galleryData).length,
            activeFilter: activeFilter
        };
    }

    getFilterStats() {
        const stats = {};
        Object.keys(galleryData).forEach(category => {
            stats[category] = galleryData[category].length;
        });
        return stats;
    }

    resetFilters() {
        this.applyFilter('all');
        
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        
        const allButton = document.querySelector('[data-filter="all"]');
        if (allButton) {
            allButton.classList.add('active');
            allButton.setAttribute('aria-pressed', 'true');
        }
        
        activeFilter = 'all';
    }
}

// Formatear fecha - FUNCIÓN LOCAL (no se globaliza, Ley 4: tiene nombre genérico pero es específica del contexto)
function formatDate(date) {
    return new Intl.DateTimeFormat('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(date);
}

// Debounce - ELIMINADO (será movido a core-utils.js)

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', () => {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.remove('lazy');
                        observer.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    const gallery = new GalleryManager();
    window.galleryManager = gallery;

    document.addEventListener('error', (e) => {
        if (e.target.tagName === 'IMG') {
            const parentItem = e.target.closest('.gallery-item');
            const isVideo = parentItem && parentItem.dataset.type === 'video';
            
            if (!isVideo) {
                const errorImage = galleryConfig.settings?.errorImage || 'img/placeholder-error.webp';
                e.target.src = errorImage;
                e.target.alt = 'Imagen no disponible';
            }
        }
    }, true);

    if ('requestIdleCallback' in window) {
        requestIdleCallback(() =>{if (window.galleryManager) {
                console.log('Gallery initialized successfully');
                console.log('Gallery info:', window.galleryManager.getGalleryInfo());
                console.log('Filter stats:', window.galleryManager.getFilterStats());
            }
        });
    }
});

// API externa para filtrado
window.GalleryAPI = {
    filter: (category) => {
        if (window.galleryManager) {
            window.galleryManager.filterGallery(category);
        }
    },
    
    resetFilters: () => {
        if (window.galleryManager) {
            window.galleryManager.resetFilters();
        }
    },
    
    getStats: () => {
        if (window.galleryManager) {
            return window.galleryManager.getFilterStats();
        }
        return {};
    },
    
    getInfo: () => {
        if (window.galleryManager) {
            return window.galleryManager.getGalleryInfo();
        }
        return {};
    }
};

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GalleryManager };
}