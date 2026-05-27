// Curso BT Producción Musical - JavaScript
(function() {
    'use strict';

    // Variables globales
    let animationFrameId;
    let observers = [];
    let isAnimating = false;
    let audioInstances = new Map(); // Para gestionar múltiples audios
    let proyectosData = null; // Datos cargados desde JSON

    // Configuración de animaciones
    const ANIMATION_CONFIG = {
        duration: 600,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
        stagger: 100,
        threshold: 0.1
    };

    // Elementos del DOM
    let elements = {};

    /**
     * Inicialización principal
     */
    function init() {
        console.log('🎵 Inicializando página de Producción Musical...');
        
        // Esperar a que el DOM esté completamente cargado
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initializeApp);
        } else {
            initializeApp();
        }
    }

    /**
     * Inicializar aplicación
     */
    async function initializeApp() {
        try {
            cacheElements();
            
            // Cargar datos de proyectos desde JSON
            await loadProyectosData();
            
            initializeAnimations();
            initializeInteractiveElements();
            initializeScrollAnimations();
            initializeAudioVisualizations();
            setupEventListeners();
            initializeModal(); // Nueva función para el modal
            
            console.log('✅ Página de Producción Musical inicializada correctamente');
        } catch (error) {
            console.error('❌ Error al inicializar la página:', error);
        }
    }

    /**
     * Cargar datos de proyectos desde archivo JSON
     */
    async function loadProyectosData() {
        try {
            console.log('📂 Cargando datos de proyectos...');
            
            const response = await fetch('./data/proyectos-musicales.json');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            proyectosData = data;
            
            console.log(`✅ Cargados ${data.proyectos.length} proyectos desde JSON`);
            console.log(`📊 Metadatos: Año académico ${data.metadata.año_academico}, versión ${data.metadata.version}`);
            
        } catch (error) {
            console.error('❌ Error al cargar proyectos desde JSON:', error);
            console.log('🔄 Usando datos de fallback...');
            
            // Datos de fallback en caso de error
            proyectosData = {
                proyectos: [
                    {
                        id: 1,
                        titulo: "Beats Urbanos 2024",
                        autor: "Carlos Mendoza",
                        fecha: "2024-03-15",
                        duracion: "3:45",
                        genero: "Hip-Hop/Electrónico",
                        descripcion: "Producción de hip-hop con elementos electrónicos",
                        audioSrc: "",
                        bpm: 90,
                        daw: "FL Studio",
                        tags: ["hip-hop", "electrónico"]
                    },
                    {
                        id: 2,
                        titulo: "Ambient Dreams",
                        autor: "Ana Rodríguez",
                        fecha: "2024-02-28",
                        duracion: "4:12",
                        genero: "Ambient/Experimental",
                        descripcion: "Composición ambient con sintetizadores analógicos",
                        audioSrc: "",
                        bpm: 65,
                        daw: "Ableton Live",
                        tags: ["ambient", "experimental"]
                    },
                    {
                        id: 3,
                        titulo: "Rock Fusión Experimental",
                        autor: "Diego Silva",
                        fecha: "2024-01-20",
                        duracion: "5:23",
                        genero: "Rock Progresivo/Jazz Fusion",
                        descripcion: "Mezcla de rock progresivo con elementos de jazz",
                        audioSrc: "",
                        bpm: 142,
                        daw: "Pro Tools",
                        tags: ["rock", "jazz"]
                    }
                ],
                metadata: {
                    total_proyectos: 3,
                    año_academico: "2024",
                    version: "fallback"
                }
            };
        }
    }

    /**
     * Cachear elementos del DOM
     */
    function cacheElements() {
        elements = {
            // Secciones principales
            heroSection: document.querySelector('.hero-section'),
            programSection: document.querySelector('.program-section'),
            skillsSection: document.querySelector('.skills-section'),
            techSection: document.querySelector('.technology-section'),
            ctaSection: document.querySelector('.cta-section'),
            
            // Elementos animados
            yearCards: document.querySelectorAll('.year-card'),
            skillCards: document.querySelectorAll('.skill-card'),
            techItems: document.querySelectorAll('.tech-item'),
            floatingNotes: document.querySelectorAll('.floating-note'),
            
            // Elementos interactivos
            faders: document.querySelectorAll('.fader'),
            eqBars: document.querySelectorAll('.eq-bar'),
            waveforms: document.querySelectorAll('.track-waveform'),
            equipmentUnits: document.querySelectorAll('.equipment-unit'),
            
            // Botones
            ctaButtons: document.querySelectorAll('.cta-actions button'),
            heroButtons: document.querySelectorAll('.hero-actions button'),
            
            // Modal elements
            escucharProyectosBtn: document.getElementById('escuchar-proyectos-btn'),
            modal: document.getElementById('proyectos-modal'),
            modalClose: null, // Se cacheará después
            modalBody: null // Se cacheará después
        };
    }

    /**
     * =========================================
     * FUNCIONALIDAD DEL MODAL DE PROYECTOS
     * =========================================
     */

    /**
     * Inicializar modal de proyectos
     */
    function initializeModal() {
        if (!elements.modal) {
            console.warn('Modal de proyectos no encontrado');
            return;
        }

        // Cachear elementos del modal
        elements.modalClose = elements.modal.querySelector('.modal-close');
        elements.modalBody = elements.modal.querySelector('.modal-body .proyectos-grid');

        if (!elements.modalBody) {
            console.warn('Contenedor de proyectos no encontrado en el modal');
            return;
        }

        // Event listener para abrir modal
        if (elements.escucharProyectosBtn) {
            elements.escucharProyectosBtn.addEventListener('click', openProyectosModal);
        }

        // Event listener para cerrar modal
        if (elements.modalClose) {
            elements.modalClose.addEventListener('click', closeProyectosModal);
        }

        // Cerrar modal al hacer click en overlay
        elements.modal.addEventListener('click', (e) => {
            if (e.target === elements.modal) {
                closeProyectosModal();
            }
        });

        // Cerrar modal con tecla ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && elements.modal.classList.contains('show')) {
                closeProyectosModal();
            }
        });

        console.log('✅ Modal de proyectos inicializado');
    }

    /**
     * Abrir modal de proyectos
     */
    function openProyectosModal() {
        if (!elements.modal || !elements.modalBody) return;

        console.log('🎧 Abriendo modal de proyectos...');

        // Limpiar contenido previo
        elements.modalBody.innerHTML = '';

        // Verificar que tenemos datos
        if (!proyectosData || !proyectosData.proyectos) {
            console.error('❌ No hay datos de proyectos disponibles');
            showErrorMessage();
            return;
        }

        // Generar proyectos desde datos JSON
        generateProyectos();

        // Mostrar modal
        elements.modal.classList.add('show');
        document.body.style.overflow = 'hidden';

        // Focus en el primer elemento interactivo
        setTimeout(() => {
            const firstPlayButton = elements.modal.querySelector('.play-button');
            if (firstPlayButton) {
                firstPlayButton.focus();
            }
        }, 300);
    }

    /**
     * Mostrar mensaje de error cuando no hay datos
     */
    function showErrorMessage() {
        elements.modalBody.innerHTML = `
            <div class="error-message" style="
                grid-column: 1 / -1;
                text-align: center;
                padding: 2rem;
                background: var(--bg-secondary, #f8f9fa);
                border-radius: 15px;
                border: 1px solid var(--border-soft, #e0e0e0);
                color: var(--text-secondary, #666);
            ">
                <div style="font-size: 2rem; margin-bottom: 1rem;">🎵</div>
                <h3 style="color: var(--accent-blue, #3A7BD5); margin-bottom: 1rem;">
                    Proyectos no disponibles
                </h3>
                <p>
                    No se pudieron cargar los proyectos musicales en este momento.
                    Por favor, intenta más tarde.
                </p>
                <button onclick="window.ProductionMusicalPage.closeProyectosModal()" 
                        style="
                            background: var(--accent-blue, #3A7BD5);
                            color: white;
                            border: none;
                            padding: 0.75rem 1.5rem;
                            border-radius: 25px;
                            cursor: pointer;
                            margin-top: 1rem;
                            font-weight: 600;
                        ">
                    Cerrar
                </button>
            </div>
        `;
    }

    /**
     * Cerrar modal de proyectos
     */
    function closeProyectosModal() {
        if (!elements.modal) return;

        console.log('❌ Cerrando modal de proyectos...');

        // Parar todos los audios activos
        stopAllAudios();

        // Ocultar modal
        elements.modal.classList.remove('show');
        document.body.style.overflow = '';

        // Devolver focus al botón que abrió el modal
        if (elements.escucharProyectosBtn) {
            elements.escucharProyectosBtn.focus();
        }
    }

    /**
     * Generar HTML de proyectos desde datos JSON
     */
    function generateProyectos() {
        if (!proyectosData.proyectos) return;

        proyectosData.proyectos.forEach(proyecto => {
            const proyectoCard = createProyectoCard(proyecto);
            elements.modalBody.appendChild(proyectoCard);
        });

        console.log(`📝 Generados ${proyectosData.proyectos.length} proyectos musicales desde JSON`);
    }

    /**
     * Crear tarjeta de proyecto individual con datos JSON
     */
    function createProyectoCard(proyecto) {
        const card = document.createElement('div');
        card.className = 'proyecto-card';
        card.dataset.proyectoId = proyecto.id;

        const fecha = new Date(proyecto.fecha);
        const fechaFormateada = fecha.toLocaleDateString('es-UY', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        // Construir HTML con todos los datos disponibles
        let metaInfo = `
            <span><span class="icon">👤</span> ${proyecto.autor}</span>
            <span><span class="icon">📅</span> ${fechaFormateada}</span>
            <span><span class="icon">⏱️</span> ${proyecto.duracion}</span>
        `;

        // Agregar información adicional si está disponible
        if (proyecto.genero) {
            metaInfo += `<span><span class="icon">🎼</span> ${proyecto.genero}</span>`;
        }
        
        if (proyecto.bpm) {
            metaInfo += `<span><span class="icon">🎵</span> ${proyecto.bpm} BPM</span>`;
        }
        
        if (proyecto.daw) {
            metaInfo += `<span><span class="icon">💻</span> ${proyecto.daw}</span>`;
        }

        card.innerHTML = `
            <div class="proyecto-info">
                <h4 class="proyecto-title">${proyecto.titulo}</h4>
                <div class="proyecto-meta">
                    ${metaInfo}
                    <span><span class="icon">📝</span> ${proyecto.descripcion}</span>
                </div>
                ${proyecto.tags ? `
                    <div class="proyecto-tags" style="
                        display: flex; 
                        gap: 0.5rem; 
                        flex-wrap: wrap; 
                        margin-top: 0.75rem;
                    ">
                        ${proyecto.tags.map(tag => `
                            <span style="
                                background: rgba(58, 123, 213, 0.1);
                                color: var(--accent-blue, #3A7BD5);
                                padding: 0.25rem 0.5rem;
                                border-radius: 15px;
                                font-size: 0.8rem;
                                font-weight: 500;
                            ">#${tag}</span>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
            <div class="audio-controls">
                <button class="play-button" aria-label="Reproducir ${proyecto.titulo}">
                    ▶️
                </button>
                <div class="audio-progress">
                    <div class="audio-info">
                        <span class="current-time">0:00</span>
                        <span class="total-time">${proyecto.duracion}</span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-bar-audio"></div>
                    </div>
                </div>
                <div class="volume-control">
                    <span class="volume-icon">🔊</span>
                    <input type="range" class="volume-slider" 
                           min="0" max="100" value="50" 
                           aria-label="Control de volumen">
                </div>
            </div>
        `;

        // Agregar event listeners a los controles
        setupAudioControls(card, proyecto);

        return card;
    }

    /**
     * Configurar controles de audio para una tarjeta
     */
    function setupAudioControls(card, proyecto) {
        const playButton = card.querySelector('.play-button');
        const progressContainer = card.querySelector('.progress-container');
        const progressBar = card.querySelector('.progress-bar-audio');
        const currentTimeSpan = card.querySelector('.current-time');
        const volumeSlider = card.querySelector('.volume-slider');

        // Simular audio (en una implementación real, aquí crearías un elemento Audio)
        const audioState = {
            isPlaying: false,
            currentTime: 0,
            duration: parseTimeToSeconds(proyecto.duracion),
            volume: 0.5,
            interval: null
        };

        // Guardar referencia del estado del audio
        audioInstances.set(proyecto.id, audioState);

        // Event listener para play/pause
        playButton.addEventListener('click', () => {
            togglePlayback(proyecto.id, playButton, audioState, currentTimeSpan, progressBar);
        });

        // Event listener para progreso
        progressContainer.addEventListener('click', (e) => {
            const rect = progressContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newProgress = (clickX / rect.width);
            seekAudio(proyecto.id, newProgress, audioState, currentTimeSpan, progressBar);
        });

        // Event listener para volumen
        volumeSlider.addEventListener('input', (e) => {
            audioState.volume = e.target.value / 100;
            updateVolumeIcon(card, audioState.volume);
        });

        // Actualizar icono de volumen inicial
        updateVolumeIcon(card, audioState.volume);
    }

    /**
     * Toggle play/pause del audio
     */
    function togglePlayback(proyectoId, playButton, audioState, currentTimeSpan, progressBar) {
        if (audioState.isPlaying) {
            // Pausar
            pauseAudio(proyectoId, playButton, audioState);
        } else {
            // Parar otros audios primero
            stopOtherAudios(proyectoId);
            // Reproducir
            playAudio(proyectoId, playButton, audioState, currentTimeSpan, progressBar);
        }
    }

    /**
     * Reproducir audio (simulado)
     */
    function playAudio(proyectoId, playButton, audioState, currentTimeSpan, progressBar) {
        console.log(`▶️ Reproduciendo: Proyecto ${proyectoId}`);
        
        audioState.isPlaying = true;
        playButton.innerHTML = '⏸️';
        playButton.classList.add('playing');
        playButton.setAttribute('aria-label', 'Pausar');

        // Simular reproducción con interval
        audioState.interval = setInterval(() => {
            audioState.currentTime += 0.1;
            
            // Si llegó al final
            if (audioState.currentTime >= audioState.duration) {
                stopAudio(proyectoId, playButton, audioState);
                return;
            }

            // Actualizar UI
            updateAudioUI(audioState, currentTimeSpan, progressBar);
        }, 100);
    }

    /**
     * Pausar audio
     */
    function pauseAudio(proyectoId, playButton, audioState) {
        console.log(`⏸️ Pausando: Proyecto ${proyectoId}`);
        
        audioState.isPlaying = false;
        playButton.innerHTML = '▶️';
        playButton.classList.remove('playing');
        playButton.setAttribute('aria-label', 'Reproducir');

        if (audioState.interval) {
            clearInterval(audioState.interval);
            audioState.interval = null;
        }
    }

    /**
     * Detener audio completamente
     */
    function stopAudio(proyectoId, playButton, audioState) {
        console.log(`⏹️ Deteniendo: Proyecto ${proyectoId}`);
        
        pauseAudio(proyectoId, playButton, audioState);
        audioState.currentTime = 0;
        
        // Resetear UI
        const card = document.querySelector(`[data-proyecto-id="${proyectoId}"]`);
        if (card) {
            const currentTimeSpan = card.querySelector('.current-time');
            const progressBar = card.querySelector('.progress-bar-audio');
            updateAudioUI(audioState, currentTimeSpan, progressBar);
        }
    }

    /**
     * Buscar posición específica en el audio
     */
    function seekAudio(proyectoId, progress, audioState, currentTimeSpan, progressBar) {
        audioState.currentTime = progress * audioState.duration;
        updateAudioUI(audioState, currentTimeSpan, progressBar);
        console.log(`⏩ Buscando en Proyecto ${proyectoId}: ${Math.round(progress * 100)}%`);
    }

    /**
     * Actualizar interfaz de usuario del audio
     */
    function updateAudioUI(audioState, currentTimeSpan, progressBar) {
        // Actualizar tiempo actual
        currentTimeSpan.textContent = formatTime(audioState.currentTime);
        
        // Actualizar barra de progreso
        const progress = (audioState.currentTime / audioState.duration) * 100;
        progressBar.style.width = `${progress}%`;
    }

    /**
     * Parar otros audios (solo uno puede reproducirse a la vez)
     */
    function stopOtherAudios(currentProyectoId) {
        audioInstances.forEach((audioState, proyectoId) => {
            if (proyectoId !== currentProyectoId && audioState.isPlaying) {
                const card = document.querySelector(`[data-proyecto-id="${proyectoId}"]`);
                if (card) {
                    const playButton = card.querySelector('.play-button');
                    stopAudio(proyectoId, playButton, audioState);
                }
            }
        });
    }

    /**
     * Parar todos los audios
     */
    function stopAllAudios() {
        audioInstances.forEach((audioState, proyectoId) => {
            if (audioState.isPlaying) {
                const card = document.querySelector(`[data-proyecto-id="${proyectoId}"]`);
                if (card) {
                    const playButton = card.querySelector('.play-button');
                    stopAudio(proyectoId, playButton, audioState);
                }
            }
        });
        console.log('🔇 Todos los audios detenidos');
    }

    /**
     * Actualizar icono de volumen según el nivel
     */
    function updateVolumeIcon(card, volume) {
        const volumeIcon = card.querySelector('.volume-icon');
        if (!volumeIcon) return;

        if (volume === 0) {
            volumeIcon.textContent = '🔇';
        } else if (volume < 0.3) {
            volumeIcon.textContent = '🔈';
        } else if (volume < 0.7) {
            volumeIcon.textContent = '🔉';
        } else {
            volumeIcon.textContent = '🔊';
        }
    }

    /**
     * Utilidades de formato de tiempo
     */
    function parseTimeToSeconds(timeString) {
        const [minutes, seconds] = timeString.split(':').map(Number);
        return (minutes * 60) + seconds;
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    /**
     * =========================================
     * FUNCIONES ORIGINALES DE LA PÁGINA
     * =========================================
     */

    /**
     * Inicializar animaciones de entrada
     */
    function initializeAnimations() {
        // Animar elementos al cargar la página
        if (elements.heroSection) {
            animateHeroElements();
        }
        
        // Aplicar clases de carga inicial
        const loadingElements = document.querySelectorAll('.year-card, .skill-card, .tech-item');
        loadingElements.forEach(element => {
            element.classList.add('loading');
        });
    }

    /**
     * Animar elementos del hero
     */
    function animateHeroElements() {
        const heroTitle = elements.heroSection?.querySelector('.hero-title');
        const heroDescription = elements.heroSection?.querySelector('.hero-description');
        const heroActions = elements.heroSection?.querySelector('.hero-actions');
        const heroVisual = elements.heroSection?.querySelector('.hero-visual');

        const timeline = [
            { element: heroTitle, delay: 0 },
            { element: heroDescription, delay: 200 },
            { element: heroActions, delay: 400 },
            { element: heroVisual, delay: 600 }
        ];

        timeline.forEach(({ element, delay }) => {
            if (element) {
                setTimeout(() => {
                    element.style.animation = 'fadeInUp 0.8s ease-out forwards';
                }, delay);
            }
        });
    }

    /**
     * Inicializar elementos interactivos
     */
    function initializeInteractiveElements() {
        // Animar faders de la consola
        animateFaders();
        
        // Animar barras del ecualizador
        animateEqualizer();
        
        // Efectos hover en cards
        initializeCardEffects();
        
        // Botones con efectos especiales
        initializeButtonEffects();
    }

    /**
     * Animar faders de la consola de mezclas
     */
    function animateFaders() {
        elements.faders.forEach((fader, index) => {
            const level = parseInt(fader.dataset.level) || 50;
            
            // Animación inicial
            setTimeout(() => {
                fader.style.setProperty('--level', `${level}%`);
                fader.classList.add('animated');
            }, index * 100);
            
            // Efecto hover
            fader.addEventListener('mouseenter', () => {
                fader.style.transform = 'scale(1.05)';
                fader.style.filter = 'drop-shadow(0 0 10px var(--primary-color))';
            });
            
            fader.addEventListener('mouseleave', () => {
                fader.style.transform = 'scale(1)';
                fader.style.filter = 'none';
            });
        });
    }

    /**
     * Animar barras del ecualizador
     */
    function animateEqualizer() {
        if (elements.eqBars.length === 0) return;
        
        let animationIndex = 0;
        
        function animateBars() {
            elements.eqBars.forEach((bar, index) => {
                const baseHeight = parseInt(bar.dataset.height) || 50;
                const variation = Math.sin((animationIndex + index) * 0.1) * 20;
                const newHeight = Math.max(20, baseHeight + variation);
                
                bar.style.height = `${newHeight}px`;
            });
            
            animationIndex++;
            animationFrameId = requestAnimationFrame(animateBars);
        }
        
        animateBars();
    }

    /**
     * Inicializar efectos de las tarjetas
     */
    function initializeCardEffects() {
        // Efecto parallax en year cards
        elements.yearCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (!isAnimating) {
                    createParticleEffect(card);
                }
            });
        });
        
        // Efecto glow en skill cards
        elements.skillCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.boxShadow = '0 20px 40px rgba(0, 212, 255, 0.3)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.boxShadow = '';
            });
        });
    }

    /**
     * Crear efecto de partículas
     */
    function createParticleEffect(element) {
        if (!element) return;
        
        const rect = element.getBoundingClientRect();
        const particles = [];
        
        // Crear partículas
        for (let i = 0; i < 5; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: var(--primary-color);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top + Math.random() * rect.height}px;
                opacity: 1;
                animation: particleFloat 2s ease-out forwards;
            `;
            
            document.body.appendChild(particle);
            particles.push(particle);
        }
        
        // Limpiar partículas después de la animación
        setTimeout(() => {
            particles.forEach(particle => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            });
        }, 2000);
    }

    /**
     * Inicializar efectos de botones
     */
    function initializeButtonEffects() {
        // Efecto ripple en botones CTA
        elements.ctaButtons.forEach(button => {
            button.addEventListener('click', createRippleEffect);
        });
        
        elements.heroButtons.forEach(button => {
            // Solo agregar ripple si no es el botón de proyectos (que ya tiene su propia funcionalidad)
            if (button.id !== 'escuchar-proyectos-btn') {
                button.addEventListener('click', createRippleEffect);
            }
        });
    }

    /**
     * Crear efecto ripple
     */
    function createRippleEffect(event) {
        const button = event.currentTarget;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
    }

    /**
     * Inicializar animaciones de scroll
     */
    function initializeScrollAnimations() {
        // Observer para year cards
        const yearCardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    entry.target.classList.remove('loading');
                }
            });
        }, { threshold: ANIMATION_CONFIG.threshold });
        
        elements.yearCards.forEach(card => {
            yearCardObserver.observe(card);
        });
        observers.push(yearCardObserver);
        
        // Observer para skill cards
        const skillCardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                        entry.target.classList.remove('loading');
                        animateProgressBars(entry.target);
}, index * ANIMATION_CONFIG.stagger);
}
});
}, { threshold: ANIMATION_CONFIG.threshold });
    elements.skillCards.forEach(card => {
        skillCardObserver.observe(card);
    });
    observers.push(skillCardObserver);
    
    // Observer para tech items
    const techItemObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                entry.target.classList.remove('loading');
            }
        });
    }, { threshold: ANIMATION_CONFIG.threshold });
    
    elements.techItems.forEach(item => {
        techItemObserver.observe(item);
    });
    observers.push(techItemObserver);
}

/**
 * Animar barras de progreso
 */
function animateProgressBars(skillCard) {
    const progressBar = skillCard.querySelector('.progress-bar');
    if (progressBar) {
        const progress = progressBar.dataset.progress;
        setTimeout(() => {
            progressBar.style.width = `${progress}%`;
        }, 200);
    }
}

/**
 * Inicializar visualizaciones de audio
 */
function initializeAudioVisualizations() {
    // Animar ondas de audio
    animateAudioWaves();
    
    // Efecto de scanline en pantalla
    initializeScanline();
    
    // Animación de equipment units
    animateEquipmentUnits();
}

/**
 * Animar ondas de audio
 */
function animateAudioWaves() {
    const waves = document.querySelectorAll('.wave');
    waves.forEach((wave, index) => {
        wave.style.animationDelay = `${index * 0.2}s`;
    });
}

/**
 * Inicializar scanline
 */
function initializeScanline() {
    const screens = document.querySelectorAll('.console-screen');
    screens.forEach(screen => {
        // La animación CSS ya está definida, solo necesitamos activarla
        screen.classList.add('active');
    });
}

/**
 * Animar equipment units
 */
function animateEquipmentUnits() {
    elements.equipmentUnits.forEach((unit, index) => {
        unit.addEventListener('mouseenter', () => {
            unit.style.transform = 'scale(1.05)';
            unit.style.backgroundColor = 'rgba(0, 212, 255, 0.1)';
        });
        
        unit.addEventListener('mouseleave', () => {
            unit.style.transform = 'scale(1)';
            unit.style.backgroundColor = '';
        });
    });
}

/**
 * Configurar event listeners
 */
function setupEventListeners() {
    // Listener de resize para optimizar animaciones
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResize, 250);
    });
    
    // Listener de visibility change para pausar animaciones
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Listener de scroll para parallax
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (!scrollTimeout) {
            scrollTimeout = setTimeout(() => {
                handleScroll();
                scrollTimeout = null;
            }, 16); // ~60fps
        }
    });
}

/**
 * Manejar redimensionamiento de ventana
 */
function handleResize() {
    // Recalcular posiciones si es necesario
    console.log('📐 Ventana redimensionada, reajustando elementos...');
    
    // Reinicializar algunos efectos si es necesario
    if (window.innerWidth < 768) {
        // Pausar algunas animaciones en móvil para mejor rendimiento
        pauseHeavyAnimations();
    } else {
        resumeAnimations();
    }
}

/**
 * Manejar cambio de visibilidad
 */
function handleVisibilityChange() {
    if (document.hidden) {
        pauseAllAnimations();
        // También pausar audios cuando la página no es visible
        stopAllAudios();
    } else {
        resumeAnimations();
    }
}

/**
 * Manejar scroll para efectos parallax
 */
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Efecto parallax en floating notes
    elements.floatingNotes.forEach((note, index) => {
        const speed = 0.5 + (index * 0.1);
        note.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.1}deg)`;
    });
    
    // Efecto parallax en hero visual
    const heroVisual = elements.heroSection?.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.style.transform = `translateY(${scrollY * 0.3}px)`;
    }
}

/**
 * Pausar animaciones pesadas
 */
function pauseHeavyAnimations() {
    isAnimating = false;
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
}

/**
 * Pausar todas las animaciones
 */
function pauseAllAnimations() {
    pauseHeavyAnimations();
    document.body.style.animationPlayState = 'paused';
}

/**
 * Reanudar animaciones
 */
function resumeAnimations() {
    isAnimating = true;
    document.body.style.animationPlayState = 'running';
    
    // Reiniciar animación del ecualizador
    if (elements.eqBars.length > 0) {
        animateEqualizer();
    }
}

/**
 * Limpieza de recursos
 */
function cleanup() {
    // Parar todos los audios antes de limpiar
    stopAllAudios();
    
    // Limpiar observers
    observers.forEach(observer => {
        observer.disconnect();
    });
    observers = [];
    
    // Cancelar animaciones pendientes
    if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
    }
    
    // Limpiar instancias de audio
    audioInstances.forEach((audioState) => {
        if (audioState.interval) {
            clearInterval(audioState.interval);
        }
    });
    audioInstances.clear();
    
    // Remover event listeners
    window.removeEventListener('resize', handleResize);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    
    console.log('🧹 Recursos de Producción Musical limpiados');
}

// Agregar estilos CSS dinámicos para animaciones
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-50px) scale(0);
            }
        }
        
        @keyframes ripple {
            0% {
                transform: scale(0);
                opacity: 1;
            }
            100% {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .particle {
            will-change: transform, opacity;
        }
        
        .fader {
            transition: all 0.3s ease;
            will-change: transform, filter;
        }
        
        .eq-bar {
            will-change: height;
            transition: height 0.1s ease-out;
        }
        
        .skill-card, .year-card, .tech-item {
            will-change: transform, opacity;
        }
        
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Verificar si el dispositivo prefiere movimiento reducido
 */
function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Optimizar para dispositivos de bajo rendimiento
 */
function optimizeForLowEndDevices() {
    const hardwareConcurrency = navigator.hardwareConcurrency || 1;
    const memory = navigator.deviceMemory || 1;
    
    // Si el dispositivo tiene pocos núcleos o poca memoria, reducir animaciones
    if (hardwareConcurrency < 4 || memory < 4) {
        console.log('🚀 Optimizando para dispositivo de bajo rendimiento...');
        
        // Reducir frecuencia de animaciones
        ANIMATION_CONFIG.stagger = 200;
        
        // Deshabilitar algunas animaciones pesadas
        elements.floatingNotes.forEach(note => {
            note.style.animation = 'none';
        });
        
        // Simplificar efectos de partículas
        return true;
    }
    
    return false;
}

/**
 * Monitorear rendimiento
 */
function monitorPerformance() {
    if ('performance' in window && 'PerformanceObserver' in window) {
        try {
            const observer = new PerformanceObserver((list) => {
                const entries = list.getEntries();
                entries.forEach(entry => {
                    // Si las animaciones están tomando demasiado tiempo, optimizar
                    if (entry.duration > 16.67) { // > 60fps
                        console.warn('⚠️ Animación lenta detectada:', entry.name, entry.duration + 'ms');
                        
                        if (entry.duration > 33.33) { // > 30fps
                            pauseHeavyAnimations();
                            console.log('⏸️ Animaciones pesadas pausadas por rendimiento');
                        }
                    }
                });
            });
            
            observer.observe({ entryTypes: ['measure'] });
            observers.push(observer);
            
        } catch (error) {
            console.log('📊 PerformanceObserver no disponible');
        }
    }
}

/**
 * Crear efectos de celebración
 */
function createCelebrationEffect(element) {
    if (!element || prefersReducedMotion()) return;
    
    const colors = ['#00d4ff', '#ff0080', '#39ff14'];
    const shapes = ['♪', '♫', '♬', '🎵', '🎶'];
    
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            const rect = element.getBoundingClientRect();
            const color = colors[Math.floor(Math.random() * colors.length)];
            const shape = shapes[Math.floor(Math.random() * shapes.length)];
            
            confetti.innerHTML = shape;
            confetti.style.cssText = `
                position: fixed;
                left: ${rect.left + Math.random() * rect.width}px;
                top: ${rect.top}px;
                color: ${color};
                font-size: ${Math.random() * 20 + 10}px;
                pointer-events: none;
                z-index: 10000;
                animation: confetti 3s ease-out forwards;
            `;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, 3000);
        }, i * 100);
    }
}

/**
 * Agregar animaciones de confetti
 */
function addConfettiStyles() {
    if (document.querySelector('#confetti-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'confetti-styles';
    style.textContent = `
        @keyframes confetti {
            0% {
                transform: translateY(0) rotate(0deg) scale(1);
                opacity: 1;
            }
            100% {
                transform: translateY(300px) rotate(720deg) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Gestión de eventos de teclado para accesibilidad
 */
function setupKeyboardNavigation() {
    // Navegación por teclado en cards
    const focusableCards = document.querySelectorAll('.year-card, .skill-card, .subject-card');
    
    focusableCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                createCelebrationEffect(card);
                
                // Anunciar para lectores de pantalla
                const announcement = document.createElement('div');
                announcement.setAttribute('aria-live', 'polite');
                announcement.setAttribute('aria-atomic', 'true');
                announcement.style.cssText = 'position: absolute; left: -9999px;';
                announcement.textContent = 'Tarjeta activada';
                document.body.appendChild(announcement);
                
                setTimeout(() => {
                    document.body.removeChild(announcement);
                }, 1000);
            }
        });
        
        card.addEventListener('focus', () => {
            card.style.outline = '3px solid var(--primary-color)';
            card.style.outlineOffset = '2px';
        });
        
        card.addEventListener('blur', () => {
            card.style.outline = 'none';
        });
    });
}

/**
 * Configurar lazy loading para imágenes
 */
function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
        observers.push(imageObserver);
    }
}

/**
 * Inicializar efectos de audio simulados
 */
function initializeAudioEffects() {
    // Simular niveles de audio en tiempo real
    const audioElements = document.querySelectorAll('[data-audio-level]');
    let audioAnimationId;
    
    function updateAudioLevels() {
        audioElements.forEach(element => {
            const baseLevel = parseInt(element.dataset.audioLevel) || 50;
            const variation = (Math.sin(Date.now() * 0.01) + 1) * 25;
            const newLevel = Math.max(10, Math.min(100, baseLevel + variation));
            
            element.style.setProperty('--audio-level', `${newLevel}%`);
        });
        
        audioAnimationId = requestAnimationFrame(updateAudioLevels);
    }
    
    if (audioElements.length > 0) {
        updateAudioLevels();
    }
    
    // Limpiar animación cuando no sea visible
    const audioObserver = new IntersectionObserver((entries) => {
        const isVisible = entries.some(entry => entry.isIntersecting);
        
        if (!isVisible && audioAnimationId) {
            cancelAnimationFrame(audioAnimationId);
            audioAnimationId = null;
        } else if (isVisible && !audioAnimationId && audioElements.length > 0) {
            updateAudioLevels();
        }
    });
    
    audioElements.forEach(element => {
        audioObserver.observe(element);
    });
    
    if (audioElements.length > 0) {
        observers.push(audioObserver);
    }
}

// Event listener para limpieza antes de salir de la página
window.addEventListener('beforeunload', cleanup);

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        addDynamicStyles();
        addConfettiStyles();
        init();
    });
} else {
    addDynamicStyles();
    addConfettiStyles();
    init();
}

// Exponer funciones útiles globalmente para debug
if (typeof window !== 'undefined') {
    window.ProductionMusicalPage = {
        init,
        cleanup,
        createCelebrationEffect,
        pauseAllAnimations,
        resumeAnimations,
        elements: () => elements,
        config: ANIMATION_CONFIG,
        // Funciones del modal de proyectos
        openProyectosModal,
        closeProyectosModal,
        stopAllAudios,
        audioInstances: () => audioInstances,
        // Funciones para datos JSON
        loadProyectosData,
        getProyectosData: () => proyectosData,
        reloadProyectos: async () => {
            await loadProyectosData();
            console.log('🔄 Datos de proyectos recargados');
        }
    };
}})(); // <- CIERRE DE LA FUNCIÓN ANÓNIMA AUTOEJECUTABLE
/**

=========================================
FUNCIONES PARA FILTRAR Y BUSCAR PROYECTOS (FUTURAS MEJORAS)
=========================================
*/

/**

Filtrar proyectos por género (función futura)
*/
function filterProyectosByGenre(genero) {
if (!window.ProductionMusicalPage || !window.ProductionMusicalPage.getProyectosData()) {
console.warn('Datos de proyectos no disponibles');
return [];
}
const data = window.ProductionMusicalPage.getProyectosData();
return data.proyectos.filter(proyecto =>
proyecto.genero && proyecto.genero.toLowerCase().includes(genero.toLowerCase())
);
}

/**

Filtrar proyectos por DAW (función futura)
*/
function filterProyectosByDAW(daw) {
if (!window.ProductionMusicalPage || !window.ProductionMusicalPage.getProyectosData()) {
console.warn('Datos de proyectos no disponibles');
return [];
}
const data = window.ProductionMusicalPage.getProyectosData();
return data.proyectos.filter(proyecto =>
proyecto.daw && proyecto.daw.toLowerCase().includes(daw.toLowerCase())
);
}

/**

Buscar proyectos por término (función futura)
*/
function searchProyectos(termino) {
if (!window.ProductionMusicalPage || !window.ProductionMusicalPage.getProyectosData()) {
console.warn('Datos de proyectos no disponibles');
return [];
}
const data = window.ProductionMusicalPage.getProyectosData();
const terminoLower = termino.toLowerCase();
return data.proyectos.filter(proyecto =>
proyecto.titulo.toLowerCase().includes(terminoLower) ||
proyecto.autor.toLowerCase().includes(terminoLower) ||
proyecto.descripcion.toLowerCase().includes(terminoLower) ||
(proyecto.tags && proyecto.tags.some(tag => tag.toLowerCase().includes(terminoLower)))
);
}

// Exponer funciones de búsqueda globalmente
if (typeof window !== 'undefined') {
window.ProyectosUtils = {
filterByGenre: filterProyectosByGenre,
filterByDAW: filterProyectosByDAW,
search: searchProyectos
};
}