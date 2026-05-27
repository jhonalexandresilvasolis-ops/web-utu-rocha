// ===== CARPENTRY COURSE PAGE CONTROLLER =====
class CarpinteriaCourse {
    constructor() {
        this.isInitialized = false;
        this.animationFrameId = null;
        this.scrollListeners = [];
        this.resizeTimeout = null;
        
        // Animation settings
        this.animationSettings = {
            observerOptions: {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            },
            cardAnimationDelay: 200,
            celebrationDuration: 2000
        };
        
        // DOM elements cache
        this.elements = {
            yearCards: null,
            toolItems: null,
            safetyItems: null,
            ctaButtons: null,
            floatingElements: null
        };
        
        this.init();
    }

    // ===== INITIALIZATION =====
    init() {
        if (this.isInitialized) return;
        
        try {
            this.cacheElements();
            this.setupEventListeners();
            this.initAnimations();
            this.setupScrollAnimations();
            this.initFloatingElements();
            this.isInitialized = true;
            
            console.log('🔨 Carpintería Course Page initialized successfully');
        } catch (error) {
            console.error('❌ Error initializing Carpintería Course:', error);
        }
    }

    // Cache DOM elements for performance
    cacheElements() {
        this.elements = {
            yearCards: document.querySelectorAll('.year-card'),
            toolItems: document.querySelectorAll('.tool-item'),
            safetyItems: document.querySelectorAll('.safety-item'),
            ctaButtons: document.querySelectorAll('[id*="cta"], .btn-primary-wood, .btn-secondary-wood'),
            floatingElements: document.querySelectorAll('.floating-element'),
            heroSection: document.querySelector('.hero-section'),
            workshopIcons: document.querySelectorAll('.workshop-icon')
        };
    }

    // ===== EVENT LISTENERS =====
    setupEventListeners() {
        // CTA Button interactions
        this.elements.ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleCTAClick(e));
            button.addEventListener('mouseenter', (e) => this.handleButtonHover(e));
        });

        // Year card interactions
        this.elements.yearCards.forEach((card, index) => {
            card.addEventListener('mouseenter', () => this.animateCard(card, 'enter'));
            card.addEventListener('mouseleave', () => this.animateCard(card, 'leave'));
            card.addEventListener('click', () => this.celebrateCard(card, index + 1));
        });

        // Window resize handling - USANDO UTILIDAD GLOBAL
        window.addEventListener('resize', debounce(() => {
            this.handleWindowResize();
        }, 250));

        // Scroll performance optimization - USANDO UTILIDAD GLOBAL
        window.addEventListener('scroll', throttle(() => {
            this.updateFloatingElements();
        }, 16)); // ~60fps

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyNavigation(e));

        console.log('🎯 Event listeners configured');
    }

    // ===== SCROLL ANIMATIONS =====
    setupScrollAnimations() {
        if (!('IntersectionObserver' in window)) {
            // Fallback for older browsers
            this.elements.yearCards.forEach(card => {
                card.classList.add('animate-fade-up');
            });
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    if (element.classList.contains('year-card')) {
                        this.animateYearCard(element);
                    } else if (element.classList.contains('tool-item')) {
                        this.animateToolItem(element);
                    } else if (element.classList.contains('safety-item')) {
                        this.animateSafetyItem(element);
                    }
                    
                    observer.unobserve(element);
                }
            });
        }, this.animationSettings.observerOptions);

        // Observe all animatable elements
        [...this.elements.yearCards, ...this.elements.toolItems, ...this.elements.safetyItems].forEach(element => {
            observer.observe(element);
        });
    }

    // ===== CARD ANIMATIONS =====
    animateYearCard(card) {
        const yearNum = card.getAttribute('data-year');
        const delay = parseInt(yearNum) * this.animationSettings.cardAnimationDelay;
        
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(50px)';
            card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        }, delay);
    }

    animateToolItem(item) {
        const icon = item.querySelector('.tool-icon');
        
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8) translateY(20px)';
        item.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        
        requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1) translateY(0)';
            
            // Animate tool icon
            if (icon) {
                setTimeout(() => {
                    icon.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        icon.style.transform = 'scale(1)';
                    }, 200);
                }, 400);
            }
        });
    }

    animateSafetyItem(item) {
        const icon = item.querySelector('i');
        
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.6s ease-out';
        
        requestAnimationFrame(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
            
            // Pulse safety icon
            if (icon) {
                setTimeout(() => {
                    icon.style.animation = 'safety-pulse 1s ease-in-out';
                }, 300);
            }
        });
    }

    // ===== INTERACTIVE ANIMATIONS =====
    animateCard(card, action) {
        const icon = card.querySelector('.year-icon i');
        const yearNumber = card.querySelector('.year-number');
        
        if (action === 'enter') {
            card.style.transition = 'all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.transition = 'transform 0.3s ease-out';
            }
            
            if (yearNumber) {
                yearNumber.style.transform = 'scale(1.1)';
                yearNumber.style.opacity = '0.5';
            }
        } else {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
            
            if (yearNumber) {
                yearNumber.style.transform = 'scale(1)';
                yearNumber.style.opacity = '0.3';
            }
        }
    }

    celebrateCard(card, yearNumber) {
        this.createCelebrationEffect(card, yearNumber);
        
        // Add temporary celebration class
        card.classList.add('celebrating');
        
        setTimeout(() => {
            card.classList.remove('celebrating');
        }, this.animationSettings.celebrationDuration);
    }

    createCelebrationEffect(card, yearNumber) {
        const rect = card.getBoundingClientRect();
        const colors = ['#8B4513', '#D2691E', '#228B22', '#F5DEB3'];
        
        // Create wood chips effect
        for (let i = 0; i < 12; i++) {
            const chip = document.createElement('div');
            chip.className = 'celebration-chip';
            chip.style.cssText = `
                position: fixed;
                width: 8px;
                height: 6px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50% 0;
                pointer-events: none;
                z-index: 9999;
                left: ${rect.left + rect.width / 2}px;
                top: ${rect.top + rect.height / 2}px;
                transform: rotate(${Math.random() * 360}deg);
                transition: all 2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            `;
            
            document.body.appendChild(chip);
            
            // Animate chips
            requestAnimationFrame(() => {
                const angle = (Math.PI * 2 * i) / 12;
                const distance = 100 + Math.random() * 50;
                chip.style.transform = `
                    translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px)
                    rotate(${Math.random() * 720}deg)
                    scale(0)
                `;
                chip.style.opacity = '0';
            });
            
            // Clean up
            setTimeout(() => {
                if (chip.parentNode) {
                    chip.parentNode.removeChild(chip);
                }
            }, 2000);
        }

        // Add celebration text
        const celebrationText = document.createElement('div');
        celebrationText.innerHTML = `¡Año ${yearNumber} Completado! 🔨`;
        celebrationText.style.cssText = `
            position: fixed;
            left: ${rect.left + rect.width / 2}px;
            top: ${rect.top + rect.height / 2 - 20}px;
            transform: translate(-50%, -50%);
            background: var(--primary-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: bold;
            font-size: 0.9rem;
            pointer-events: none;
            z-index: 10000;
            box-shadow: 0 4px 20px rgba(139, 69, 19, 0.3);
            animation: celebrationPop 2s ease-out forwards;
        `;
        
        document.body.appendChild(celebrationText);
        
        setTimeout(() => {
            if (celebrationText.parentNode) {
                celebrationText.parentNode.removeChild(celebrationText);
            }
        }, 2000);
    }

    // ===== FLOATING ELEMENTS =====
    initFloatingElements() {
        if (!this.elements.floatingElements.length) return;
        
        // Randomize initial positions and animations
        this.elements.floatingElements.forEach((element, index) => {
            const delay = Math.random() * 3;
            const duration = 6 + Math.random() * 4;
            
            element.style.animationDelay = `${delay}s`;
            element.style.animationDuration = `${duration}s`;
            
            // Add random movement variation
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            element.style.left = `${x}%`;
            element.style.top = `${y}%`;
        });
    }

    updateFloatingElements() {
        if (!this.elements.floatingElements.length) return;
        
        const scrollY = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        this.elements.floatingElements.forEach((element, index) => {
            const speed = 0.5 + (index % 3) * 0.2;
            const yOffset = scrollY * speed;
            
            element.style.transform = `translateY(${yOffset}px) rotate(${scrollY * 0.1 + index * 60}deg)`;
        });
    }

    // ===== BUTTON INTERACTIONS =====
    handleCTAClick(event) {
        const button = event.currentTarget;
        
        // USANDO UTILIDAD GLOBAL
        createRippleEffect(event, button);
        
        // Add click animation
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
        
        // Simulate form action (replace with actual functionality)
        setTimeout(() => {
            // USANDO UTILIDAD GLOBAL
            showTemporaryMessage('¡Solicitud enviada! Te contactaremos pronto 🔨', 'success');
        }, 500);
    }

    handleButtonHover(event) {
        const button = event.currentTarget;
        const icon = button.querySelector('i');
        
        if (icon) {
            icon.style.transform = 'scale(1.2) rotate(5deg)';
            icon.style.transition = 'transform 0.2s ease-out';
        }
        
        button.addEventListener('mouseleave', () => {
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        }, { once: true });
    }

    // ===== UTILITY FUNCTIONS =====
    handleWindowResize() {
        // Recalculate floating elements positions
        this.initFloatingElements();
        
        // Adjust hero section height on mobile
        if (window.innerWidth <= 768) {
            const heroSection = this.elements.heroSection;
            if (heroSection) {
                heroSection.style.minHeight = '90vh';
            }
        }
        
        console.log('📱 Window resized, layout adjusted');
    }

    handleKeyNavigation(event) {
        // ESC key to close any active states
        if (event.key === 'Escape') {
            document.querySelectorAll('.celebrating').forEach(el => {
                el.classList.remove('celebrating');
            });
        }
        
        // Enter/Space on focusable elements
        if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.year-card')) {
            event.preventDefault();
            const yearNum = event.target.getAttribute('data-year');
            this.celebrateCard(event.target, yearNum);
        }
    }

    // ===== CLEANUP =====
    destroy() {
        // Cancel animation frame
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        
        // Clear timeouts
        if (this.resizeTimeout) {
            clearTimeout(this.resizeTimeout);
        }
        
        // Remove event listeners
        this.scrollListeners.forEach(listener => {
            window.removeEventListener('scroll', listener);
        });
        
        // Clean up DOM
        document.querySelectorAll('.celebration-chip').forEach(chip => {
            if (chip.parentNode) {
                chip.parentNode.removeChild(chip);
            }
        });
        
        this.isInitialized = false;
        console.log('🧹 Carpintería Course cleaned up');
    }
}

// ===== ADDITIONAL ANIMATIONS & EFFECTS =====

// CSS Animation keyframes (injected via JS for dynamic control)
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes celebrationPop {
        0% {
            transform: translate(-50%, -50%) scale(0) rotate(-5deg);
            opacity: 0;
        }
        50% {
            transform: translate(-50%, -50%) scale(1.2) rotate(2deg);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(0) rotate(5deg);
            opacity: 0;
        }
    }
    
    .year-card.celebrating {
        animation: cardCelebration 0.6s ease-out;
    }
    
    @keyframes cardCelebration {
        0% { transform: scale(1); }
        50% { transform: scale(1.05) rotate(1deg); }
        100% { transform: scale(1) rotate(0deg); }
    }
    
    .hero-section .workshop-icon {
        transition: all 0.3s ease-out;
    }
    
    .hero-section:hover .workshop-icon {
        animation-play-state: paused;
        transform: scale(1.1) rotate(10deg);
    }
    
    /* Enhanced floating animation with wood physics */
    @keyframes woodFloat {
        0% { 
            transform: translateY(0) rotate(0deg); 
            filter: brightness(1);
        }
        25% { 
            transform: translateY(-15px) rotate(5deg); 
            filter: brightness(1.1);
        }
        50% { 
            transform: translateY(-8px) rotate(-3deg); 
            filter: brightness(0.9);
        }
        75% { 
            transform: translateY(-20px) rotate(8deg); 
            filter: brightness(1.05);
        }
        100% { 
            transform: translateY(0) rotate(0deg); 
            filter: brightness(1);
        }
    }
    
    .floating-element.wood-chip {
        animation-name: woodFloat;
    }
    
    /* Tool hover effects */
    .tool-item:hover .tool-icon {
        animation: toolBounce 0.6s ease-out;
    }
    
    @keyframes toolBounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3) rotate(5deg); }
    }
    
    /* Year card glow effect */
    .year-card:hover::after {
        content: '';
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: linear-gradient(45deg, var(--primary-color), var(--accent-color), var(--secondary-color));
        z-index: -1;
        border-radius: inherit;
        opacity: 0;
        animation: cardGlow 2s ease-in-out infinite;
    }
    
    @keyframes cardGlow {
        0%, 100% { opacity: 0; }
        50% { opacity: 0.3; }
    }
    
    /* Safety icon pulse enhancement */
    .safety-item:hover .safety-icon {
        animation: safetyAlert 1s ease-in-out infinite;
    }
    
    @keyframes safetyAlert {
        0%, 100% { 
            transform: scale(1); 
            color: var(--error-color);
        }
        50% { 
            transform: scale(1.2); 
            color: #FF6B6B;
            text-shadow: 0 0 10px rgba(255, 107, 107, 0.5);
        }
    }
    
    /* Wood grain animation for CTA section */
    .cta-section::before {
        animation: woodGrain 20s linear infinite;
    }
    
    @keyframes woodGrain {
        0% { background-position: 0% 0%; }
        100% { background-position: 100% 100%; }
    }
    
    /* Mobile optimizations */
    @media (max-width: 768px) {
        .celebration-chip {
            width: 6px !important;
            height: 4px !important;
        }
        
        .floating-element {
            animation-duration: 8s !important;
        }
    }
    
    /* Reduced motion support */
    @media (prefers-reduced-motion: reduce) {
        .floating-element {
            animation: none !important;
        }
        
        .year-card.celebrating {
            animation: none !important;
            transform: scale(1.02);
        }
        
        .celebration-chip {
            display: none !important;
        }
    }
`;

document.head.appendChild(styleSheet);

// ===== WORKSHOP SOUND EFFECTS (Optional Enhancement) =====
class WorkshopSounds {
    constructor() {
        this.context = null;
        this.enabled = false;
        this.initAudio();
    }
    
    initAudio() {
        try {
            this.context = new (window.AudioContext || window.webkitAudioContext)();
            this.enabled = true;
        } catch (e) {
            console.log('🔇 Audio context not available');
        }
    }
    
    playWoodChop() {
        if (!this.enabled) return;
        
        const oscillator = this.context.createOscillator();
        const gainNode = this.context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.context.destination);
        
        oscillator.frequency.setValueAtTime(200, this.context.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(50, this.context.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0, this.context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, this.context.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.1);
        
        oscillator.start(this.context.currentTime);
        oscillator.stop(this.context.currentTime + 0.1);
    }
    
    playHammerHit() {
        if (!this.enabled) return;
        
        const oscillator = this.context.createOscillator();
        const gainNode = this.context.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.context.destination);
        
        oscillator.frequency.setValueAtTime(150, this.context.currentTime);
        oscillator.type = 'square';
        
        gainNode.gain.setValueAtTime(0, this.context.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.05, this.context.currentTime + 0.005);
        gainNode.gain.exponentialRampToValueAtTime(0.001, this.context.currentTime + 0.05);
        
        oscillator.start(this.context.currentTime);
        oscillator.stop(this.context.currentTime + 0.05);
    }
}

// ===== PERFORMANCE MONITOR =====
class PerformanceMonitor {
    constructor() {
        this.metrics = {
            animations: 0,
            interactions: 0,
            loadTime: 0
        };
        this.startTime = performance.now();
    }
    
    logInteraction(type) {
        this.metrics.interactions++;
        console.log(`🎯 Interaction: ${type} (Total: ${this.metrics.interactions})`);
    }
    
    logAnimation(type) {
        this.metrics.animations++;
        if (this.metrics.animations % 10 === 0) {
            console.log(`🎬 Animations played: ${this.metrics.animations}`);
        }
    }
    
    getLoadTime() {
        this.metrics.loadTime = performance.now() - this.startTime;
        console.log(`⚡ Page load time: ${this.metrics.loadTime.toFixed(2)}ms`);
        return this.metrics.loadTime;
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('🔨 Initializing Carpintería Course Page...');
    
    // Initialize main controller
    const carpinteriaCourse = new CarpinteriaCourse();
    
    // Initialize optional enhancements
    const workshopSounds = new WorkshopSounds();
    const perfMonitor = new PerformanceMonitor();
    
    // Add sound effects to interactions
    document.addEventListener('click', (e) => {
        if (e.target.matches('.year-card, .year-card *')) {
            workshopSounds.playHammerHit();
            perfMonitor.logInteraction('year-card-click');
        } else if (e.target.matches('.btn-primary-wood, .btn-secondary-wood')) {
            workshopSounds.playWoodChop();
            perfMonitor.logInteraction('cta-button-click');
        }
    });
    
    // Log page load completion
    window.addEventListener('load', () => {
        perfMonitor.getLoadTime();
        console.log('🏠 Carpintería Course Page fully loaded and ready!');
    });
    
    // Expose to global scope for debugging
    window.CarpinteriaCourse = {
        instance: carpinteriaCourse,
        sounds: workshopSounds,
        monitor: perfMonitor,
        version: '1.0.0'
    };
});

// ===== ERROR HANDLING =====
window.addEventListener('error', (event) => {
    console.error('🚨 Carpintería Course Error:', event.error);
    
    // Graceful degradation
    document.querySelectorAll('.year-card, .tool-item, .safety-item').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
    });
});

// ===== ACCESSIBILITY ENHANCEMENTS =====
document.addEventListener('DOMContentLoaded', () => {
    // Add ARIA labels for better screen reader support
    const yearCards = document.querySelectorAll('.year-card');
    yearCards.forEach((card, index) => {
        const yearNum = card.getAttribute('data-year');
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', `Año ${yearNum} del programa de carpintería. Presiona para ver detalles.`);
    });
    
    // Add focus indicators for keyboard navigation
    const focusableElements = document.querySelectorAll('.year-card, .btn-primary-wood, .btn-secondary-wood');
    focusableElements.forEach(el => {
        el.addEventListener('focus', () => {
            el.style.outline = '3px solid var(--brass-color)';
            el.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', () => {
            el.style.outline = 'none';
        });
    });
    
    console.log('♿ Accessibility enhancements applied');
});

// ===== EXPORT FOR MODULE SYSTEMS =====
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CarpinteriaCourse;
}

if (typeof define === 'function' && define.amd) {
    define([], () => CarpinteriaCourse);
}