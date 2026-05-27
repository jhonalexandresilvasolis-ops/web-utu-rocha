// =====================================
// FILTRO-CURSOS.JS - Lógica mejorada para filtrar cursos con horarios detallados por año
// =====================================

document.addEventListener('DOMContentLoaded', () => {
    // Referencias a todos los elementos del DOM
    const courseCards = document.querySelectorAll('.curso-card');
    const allFilterButtons = document.querySelectorAll('.filter-btn');
    const horarioFilterButtonsContainer = document.querySelector('.course-filter-nav:first-of-type .filter-buttons');
    const duracionFilterButtonsContainer = document.querySelector('.course-filter-nav:last-of-type .filter-buttons');

    if (!courseCards.length || !horarioFilterButtonsContainer || !duracionFilterButtonsContainer) {
        console.error('⚠ Elementos de filtrado o tarjetas de cursos no encontrados.');
        return;
    }

    // Estado de los filtros
    const filters = {
        horario: 'all',
        duracion: 'all-duration'
    };

    // Variable para almacenar los datos de horarios por curso
    let cursosHorarios = {};
    let isDataLoaded = false;

    /**
     * Carga los datos de horarios desde el archivo JSON
     */
    const loadCoursesScheduleData = async () => {
        try {
            const response = await fetch('./data/cursosHorarios.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            cursosHorarios = await response.json();
            isDataLoaded = true;
            console.log('✅ Datos de horarios cargados correctamente:', cursosHorarios);
        } catch (error) {
            console.error('❌ Error cargando datos de horarios:', error);
            // Fallback: usar datos básicos desde los atributos HTML
            isDataLoaded = false;
        }
    };

    /**
     * Convierte número a texto de año
     * @param {string} yearNumber - Número del año
     * @returns {string} - Texto del año
     */
    const getYearText = (yearNumber) => {
        const yearTexts = {
            '1': '1er año',
            '2': '2do año', 
            '3': '3er año',
            '4': '4to año'
        };
        return yearTexts[yearNumber] || `${yearNumber}° año`;
    };

    /**
     * Convierte array de años a texto legible
     * @param {Array} years - Array de números de años
     * @returns {string} - Texto formateado
     */
    const formatYearsText = (years) => {
        if (years.length === 0) return '';
        if (years.length === 1) return getYearText(years[0]);
        
        // Ordenar años numéricamente
        const sortedYears = years.sort((a, b) => parseInt(a) - parseInt(b));
        
        if (years.length === 2) {
            return `${getYearText(sortedYears[0])} y ${getYearText(sortedYears[1])}`;
        }
        
        // Para 3 o más años
        const lastYear = sortedYears.pop();
        const yearsText = sortedYears.map(y => getYearText(y)).join(', ');
        return `${yearsText} y ${getYearText(lastYear)}`;
    };

    /**
     * Obtiene la clase CSS para el año (solo para un año)
     * @param {string} yearNumber - Número del año
     * @returns {string} - Clase CSS
     */
    const getYearClass = (yearNumber) => {
        const yearClasses = {
            '1': 'primer-ano',
            '2': 'segundo-ano',
            '3': 'tercer-ano',
            '4': 'cuarto-ano'
        };
        return yearClasses[yearNumber] || '';
    };

    /**
     * Obtiene los horarios por año para un curso específico
     * @param {string} courseId - ID del curso
     * @returns {Object} - Objeto con horarios por año
     */
    const getCourseScheduleData = (courseId) => {
        if (isDataLoaded && cursosHorarios[courseId]) {
            return cursosHorarios[courseId].horariosPorAno || {};
        }
        return {};
    };

    /**
     * Obtiene los años que coinciden con un horario específico
     * @param {string} courseId - ID del curso
     * @param {string} selectedHorario - Horario seleccionado
     * @returns {Array} - Array de años que tienen ese horario
     */
    const getMatchingYears = (courseId, selectedHorario) => {
        const horariosPorAno = getCourseScheduleData(courseId);
        const matchingYears = [];
        
        for (const [ano, horario] of Object.entries(horariosPorAno)) {
            if (horario === selectedHorario) {
                matchingYears.push(ano);
            }
        }
        
        return matchingYears;
    };

    /**
     * Actualiza la información de año en las tarjetas según el horario seleccionado
     * @param {string} selectedHorario - Horario seleccionado
     */
    const updateYearInfo = (selectedHorario) => {
        courseCards.forEach(card => {
            const yearInfoElement = card.querySelector('.year-info');
            
            if (!yearInfoElement) return;

            const courseId = card.getAttribute('data-course-id');
            const horariosAttr = card.getAttribute('data-horario') || '';
            
            // Mostrar información de año cuando se selecciona un horario específico
            if (selectedHorario && selectedHorario !== 'all') {
                const horariosGenerales = horariosAttr.split(',').map(h => h.trim());
                
                if (horariosGenerales.includes(selectedHorario)) {
                    if (isDataLoaded) {
                        // Usar datos detallados del JSON
                        const anosConEsteHorario = getMatchingYears(courseId, selectedHorario);
                        
                        if (anosConEsteHorario.length > 0) {
                            const yearsText = formatYearsText(anosConEsteHorario);
                            
                            // Aplicar clase CSS solo si es un solo año
                            let yearClass = '';
                            if (anosConEsteHorario.length === 1) {
                                yearClass = getYearClass(anosConEsteHorario[0]);
                            }
                            
                            yearInfoElement.textContent = yearsText;
                            yearInfoElement.className = `year-info ${yearClass}`.trim();
                            yearInfoElement.style.display = 'inline-block';
                            
                            // Agregar tooltip informativo más detallado
                            const horarioCapitalized = selectedHorario.charAt(0).toUpperCase() + selectedHorario.slice(1);
                            if (anosConEsteHorario.length > 1) {
                                yearInfoElement.title = `Disponible en: ${yearsText}`;
                                yearInfoElement.setAttribute('data-tooltip', `Años con turno ${selectedHorario}: ${yearsText}`);
                            } else {
                                yearInfoElement.title = `Disponible en: ${yearsText}`;
                                yearInfoElement.setAttribute('data-tooltip', `Año con turno ${selectedHorario}: ${yearsText}`);
                            }
                        } else {
                            yearInfoElement.style.display = 'none';
                        }
                    } else {
                        // Fallback: mostrar información básica
                        yearInfoElement.textContent = 'Disponible';
                        yearInfoElement.className = 'year-info';
                        yearInfoElement.style.display = 'inline-block';
                        
                        const horarioCapitalized = selectedHorario.charAt(0).toUpperCase() + selectedHorario.slice(1);
                        yearInfoElement.title = `Disponible en turno ${selectedHorario}`;
                        yearInfoElement.setAttribute('data-tooltip', `Información detallada de años no disponible`);
                    }
                } else {
                    yearInfoElement.style.display = 'none';
                }
            } else {
                // Para "Todos" ocultar información de año
                yearInfoElement.style.display = 'none';
                yearInfoElement.removeAttribute('title');
                yearInfoElement.removeAttribute('data-tooltip');
            }
        });
    };

    /**
     * Verifica si un curso tiene el horario especificado en algún año
     * @param {string} courseId - ID del curso
     * @param {string} horario - Horario a verificar
     * @returns {boolean} - True si el curso tiene ese horario
     */
    const courseHasSchedule = (courseId, horario) => {
        if (!isDataLoaded) {
            // Fallback: usar atributo data-horario
            const card = document.querySelector(`[data-course-id="${courseId}"]`);
            if (card) {
                const horariosAttr = card.getAttribute('data-horario') || '';
                return horariosAttr.split(',').map(h => h.trim()).includes(horario);
            }
            return false;
        }

        const courseData = cursosHorarios[courseId];
        if (!courseData || !courseData.horariosPorAno) {
            return false;
        }

        return Object.values(courseData.horariosPorAno).includes(horario);
    };

    /**
     * Verifica si un curso coincide con los filtros aplicados
     * @param {Element} card - La tarjeta del curso
     * @returns {boolean} - True si coincide con los filtros
     */
    const matchesFilters = (card) => {
        const courseId = card.getAttribute('data-course-id');
        const horariosAttr = card.getAttribute('data-horario') || '';
        const duracionesAttr = card.getAttribute('data-duracion') || '';
        
        // Convertir duraciones a array (separadas por comas)
        const duraciones = duracionesAttr.split(',').map(d => d.trim()).filter(d => d);
        
        // Verificar filtro de horario
        let matchesHorario = false;
        if (filters.horario === 'all') {
            matchesHorario = true;
        } else {
            // Usar datos detallados si están disponibles, sino usar atributo básico
            if (isDataLoaded) {
                matchesHorario = courseHasSchedule(courseId, filters.horario);
            } else {
                const horarios = horariosAttr.split(',').map(h => h.trim()).filter(h => h);
                matchesHorario = horarios.includes(filters.horario);
            }
        }
        
        // Verificar filtro de duración
        const matchesDuracion = filters.duracion === 'all-duration' || duraciones.includes(filters.duracion);
        
        return matchesHorario && matchesDuracion;
    };

    /**
     * Aplica la lógica de filtrado a las tarjetas de cursos.
     */
    const applyFilters = () => {
        let coursesFound = 0;
        
        courseCards.forEach(card => {
            if (matchesFilters(card)) {
                card.style.display = 'flex';
                coursesFound++;
                
                // Agregar clase para animación suave
                card.classList.add('filter-match');
                card.classList.remove('filter-no-match');
            } else {
                card.style.display = 'none';
                card.classList.add('filter-no-match');
                card.classList.remove('filter-match');
            }
        });

        // Actualizar información de año después de aplicar filtros
        updateYearInfo(filters.horario);

        // Mostrar/ocultar grupos de cursos basado en tarjetas visibles
        const courseGroups = document.querySelectorAll('.course-group');
        courseGroups.forEach(group => {
            const visibleCards = group.querySelectorAll('.curso-card[style*="display: flex"]');
            if (visibleCards.length === 0) {
                group.style.display = 'none';
                group.setAttribute('aria-hidden', 'true');
            } else {
                group.style.display = 'block';
                group.setAttribute('aria-hidden', 'false');
            }
        });

        // Mostrar mensaje si no hay resultados
        showNoResultsMessage(coursesFound === 0);

        // Actualizar el contador de resultados
        updateResultsCounter(coursesFound);
        
        // Anunciar cambios para lectores de pantalla
        announceFilterResults(coursesFound);
    };

    /**
     * Muestra u oculta el mensaje de "no hay resultados"
     * @param {boolean} show - True para mostrar el mensaje
     */
    const showNoResultsMessage = (show) => {
        let noResultsElement = document.querySelector('.no-results');
        
        if (show && !noResultsElement) {
            noResultsElement = document.createElement('div');
            noResultsElement.className = 'no-results';
            noResultsElement.innerHTML = `
                <h3>No se encontraron cursos</h3>
                <p>No hay cursos que coincidan con los filtros seleccionados. Prueba ajustar los criterios de búsqueda.</p>
            `;
            document.querySelector('.course-section').appendChild(noResultsElement);
        } else if (!show && noResultsElement) {
            noResultsElement.remove();
        }
    };

    /**
     * Actualiza un contador de resultados
     * @param {number} count - Número de cursos encontrados
     */
    const updateResultsCounter = (count) => {
        let counter = document.querySelector('#results-counter');
        if (!counter) {
            counter = document.createElement('div');
            counter.id = 'results-counter';
            counter.className = 'results-counter sr-only';
            document.querySelector('.course-section').insertBefore(counter, document.querySelector('.course-group'));
        }
        counter.textContent = `${count} curso${count !== 1 ? 's' : ''} encontrado${count !== 1 ? 's' : ''}`;
    };

    /**
     * Anuncia los resultados del filtrado para lectores de pantalla
     * @param {number} count - Número de cursos encontrados
     */
    const announceFilterResults = (count) => {
        const announcement = `Se ${count === 0 ? 'no ' : ''}encontr${count === 1 ? 'ó' : 'aron'} ${count} curso${count !== 1 ? 's' : ''}`;
        
        // Crear o actualizar región live para anuncios
        let liveRegion = document.querySelector('#filter-announcements');
        if (!liveRegion) {
            liveRegion = document.createElement('div');
            liveRegion.id = 'filter-announcements';
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'sr-only';
            document.body.appendChild(liveRegion);
        }
        
        // Limpiar y añadir nuevo anuncio
        liveRegion.textContent = announcement;
    };

    /**
     * Manejador de eventos para los botones de filtro.
     * @param {Event} event - El evento de clic.
     */
    const handleFilterClick = (event) => {
        const target = event.target;
        if (!target.matches('.filter-btn') || target.id === 'clear-filters-btn') {
            return;
        }

        // Determina qué contenedor de filtro se usó y actualiza el estado
        const parentContainer = target.closest('.filter-buttons');
        const filterType = parentContainer === horarioFilterButtonsContainer ? 'horario' : 'duracion';

        // Actualiza el estado visual de los botones del contenedor actual
        parentContainer.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.id !== 'clear-filters-btn') {
                btn.setAttribute('aria-checked', 'false');
                btn.classList.remove('active');
            }
        });
        target.setAttribute('aria-checked', 'true');
        target.classList.add('active');

        // Actualiza el valor del filtro en el estado
        if (filterType === 'horario') {
            const filterId = target.id;
            switch (filterId) {
                case 'filter-all':
                    filters.horario = 'all';
                    break;
                case 'filter-morning':
                    filters.horario = 'matutino';
                    break;
                case 'filter-afternoon':
                    filters.horario = 'vespertino';
                    break;
                case 'filter-night':
                    filters.horario = 'nocturno';
                    break;
            }
        } else { // filterType === 'duracion'
            if (target.id === 'filter-all-duration') {
                filters.duracion = 'all-duration';
            } else {
                filters.duracion = target.getAttribute('data-duracion-value');
            }
        }

        // Aplica los nuevos filtros con un pequeño delay para mejor UX
        setTimeout(applyFilters, 100);
    };

    /**
     * Limpia todos los filtros y resetea al estado inicial
     */
    const clearAllFilters = () => {
        filters.horario = 'all';
        filters.duracion = 'all-duration';
        
        // Resetear botones
        document.querySelectorAll('.filter-btn').forEach(btn => {
            if (btn.id !== 'clear-filters-btn') {
                btn.setAttribute('aria-checked', 'false');
                btn.classList.remove('active');
            }
        });
        
        // Activar botones "Todos"
        document.getElementById('filter-all').setAttribute('aria-checked', 'true');
        document.getElementById('filter-all').classList.add('active');
        document.getElementById('filter-all-duration').setAttribute('aria-checked', 'true');
        document.getElementById('filter-all-duration').classList.add('active');
        
        applyFilters();
    };

    /**
     * Añade un botón para limpiar todos los filtros
     */
    const addClearFiltersButton = () => {
        const existingClearBtn = document.querySelector('#clear-filters-btn');
        if (existingClearBtn) return;
        
        const clearBtn = document.createElement('button');
        clearBtn.id = 'clear-filters-btn';
        clearBtn.className = 'filter-btn clear-filters-btn';
        clearBtn.textContent = 'Limpiar Filtros';
        clearBtn.setAttribute('aria-label', 'Limpiar todos los filtros aplicados');
        
        clearBtn.addEventListener('click', clearAllFilters);
        
        // Añadir al final del primer contenedor de filtros
        horarioFilterButtonsContainer.appendChild(clearBtn);
    };

    /**
     * Inicializa el sistema de filtrado
     */
    const initializeFilters = async () => {
        // Mostrar estado de carga
        showLoadingState(true);
        
        // Cargar datos de horarios
        await loadCoursesScheduleData();
        
        // Ocultar estado de carga
        showLoadingState(false);
        
        // Marcar botones iniciales como activos
        document.getElementById('filter-all').classList.add('active');
        document.getElementById('filter-all-duration').classList.add('active');
        
        // Agregar el botón de limpiar filtros
        addClearFiltersButton();
        
        // Aplicar filtros iniciales
        applyFilters();
        
        // Debug: Mostrar información de los cursos en consola
        console.log('🎓 Sistema de filtrado inicializado');
        if (isDataLoaded) {
            console.log('📊 Datos detallados de horarios disponibles');
        } else {
            console.log('⚠ Usando datos básicos de atributos HTML');
        }
    };

    /**
     * Muestra u oculta el estado de carga
     * @param {boolean} show - True para mostrar el estado de carga
     */
    const showLoadingState = (show) => {
        let loadingElement = document.querySelector('.loading-state');
        
        if (show && !loadingElement) {
            loadingElement = document.createElement('div');
            loadingElement.className = 'loading-state';
            loadingElement.textContent = 'Cargando información de cursos...';
            document.querySelector('.course-section').appendChild(loadingElement);
        } else if (!show && loadingElement) {
            loadingElement.remove();
        }
    };

    // Event listeners
    document.querySelector('main').addEventListener('click', handleFilterClick);

    // Inicializar el sistema de filtrado
    initializeFilters();
});