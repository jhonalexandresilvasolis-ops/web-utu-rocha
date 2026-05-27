// particulasCursor.js
// Centraliza cursores y partículas para cada área temática UTU - VERSIÓN COMPLETA CORREGIDA

(function(window) {
  'use strict';

  // Función de limpieza mejorada
  function cleanupCursors() {
    // Remover todos los cursores existentes
    document.querySelectorAll(
      '.artistic-cursor, #educational-cursor, .tech-cursor, .sport-cursor, ' +
      '.admin-cursor, .cursor-particle, .construction-cursor, .commerce-cursor, ' +
      '#culinary-cursor, .creative-particles, .tech-particles-bg, ' +
      '.construction-particles-bg, .cursor-inner, .cursor-trail, .tourism-cursor'
    ).forEach(el => el.remove());
    
    // Remover canvas de estelas
    const canvases = document.querySelectorAll('#sport-trail-canvas, #construction-trail-canvas');
    canvases.forEach(canvas => canvas.remove());
    
    // Remover el cursor follower si existe
    const cursorFollower = document.getElementById('cursor-follower');
    if (cursorFollower) cursorFollower.remove();
    
    // Restaurar cursor del sistema
    document.body.style.cursor = '';
    
    // Limpiar clases del body
    document.body.classList.remove(
      'artistic-cursor-active', 'tech-cursor-active', 'sport-cursor-active',
      'admin-cursor-active', 'construction-cursor-active', 'commerce-cursor-active',
      'culinary-cursor-active', 'tourism-cursor-active'
    );
    
    // Limpiar elementos flotantes de fondo
    document.querySelectorAll('[style*="floatSport"], [style*="floatCommerce"]').forEach(el => el.remove());
  }

  // =========================
  // ARTE Y COMUNICACIÓN
  // =========================
  function initArtisticCursorAndParticles() {
    cleanupCursors();

    // Cursor artístico
    const cursor = document.createElement('div');
    cursor.className = 'artistic-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    Object.assign(cursor.style, {
      position: 'fixed', top: '0', left: '0', width: '20px', height: '20px', 
      pointerEvents: 'none', zIndex: '9999', mixBlendMode: 'difference', 
      borderRadius: '50%', background: 'linear-gradient(45deg, var(--turquoise, #00B3B3), var(--fuchsia, #ff3e8e))', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.2s, height 0.2s, opacity 0.2s', 
      opacity: '0'
    });
    document.body.appendChild(cursor);
    
    let cursorX = 0, cursorY = 0, isVisible = false, lastParticleTime = 0;
    
    function createCursorParticle(x, y) {
      const particle = document.createElement('div');
      particle.className = 'cursor-particle';
      const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = Math.random() * 8 + 4;
      Object.assign(particle.style, { 
        position: 'fixed', left: `${x}px`, top: `${y}px`, width: `${size}px`, 
        height: `${size}px`, background: color, borderRadius: '50%', 
        pointerEvents: 'none', zIndex: '9997', transform: 'translate(-50%, -50%)', 
        opacity: '0.8' 
      });
      document.body.appendChild(particle);
      particle.animate([
        { opacity: 0.8, transform: 'translate(-50%, -50%) scale(1)' },
        { opacity: 0, transform: `translate(-50%, -50%) scale(0.3) rotate(${Math.random() * 360}deg)` }
      ], { duration: 1000 + Math.random() * 500, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { 
        particle.remove(); 
      };
    }
    
    function updateCursor(e) {
      cursorX = e.clientX; 
      cursorY = e.clientY;
      cursor.style.left = `${cursorX}px`; 
      cursor.style.top = `${cursorY}px`;
      const now = Date.now();
      if (now - lastParticleTime > 100 && isVisible) { 
        createCursorParticle(cursorX, cursorY); 
        lastParticleTime = now; 
      }
    }
    
    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() { isVisible = true; cursor.style.opacity = '1'; });
    document.addEventListener('mouseleave', function() { isVisible = false; cursor.style.opacity = '0'; });
    document.addEventListener('mousedown', function() { 
      cursor.style.transform = 'translate(-50%, -50%) scale(0.8)'; 
      for (let i = 0; i < 6; i++) { 
        setTimeout(() => { 
          const offsetX = (Math.random() - 0.5) * 30; 
          const offsetY = (Math.random() - 0.5) * 30; 
          createCursorParticle(cursorX + offsetX, cursorY + offsetY); 
        }, i * 50); 
      } 
    });
    document.addEventListener('mouseup', function() { cursor.style.transform = 'translate(-50%, -50%) scale(1)'; });
    document.body.classList.add('artistic-cursor-active');
    
    // Partículas creativas de fondo
    const particleContainer = document.createElement('div');
    particleContainer.className = 'creative-particles';
    Object.assign(particleContainer.style, { 
      position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '-1', overflow: 'hidden' 
    });
    document.body.appendChild(particleContainer);
    const colors = ['#00B3B3', '#ff3e8e', '#ff7a00', '#7b61ff', '#10b981'];
    const particleCount = 20;
    for (let i = 0; i < particleCount; i++) createArtisticParticle(particleContainer, colors);
    setInterval(() => { 
      if (particleContainer.children.length < particleCount) createArtisticParticle(particleContainer, colors); 
    }, 3000);
    
    function createArtisticParticle(container, colors) {
      const particle = document.createElement('div');
      const size = Math.random() * 6 + 2;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * window.innerWidth;
      const startY = window.innerHeight + 20;
      Object.assign(particle.style, { 
        position: 'absolute', width: `${size}px`, height: `${size}px`, 
        background: color, borderRadius: '50%', left: `${startX}px`, 
        top: `${startY}px`, opacity: Math.random() * 0.6 + 0.2, 
        filter: 'blur(0.5px)', transform: `rotate(${Math.random() * 360}deg)` 
      });
      container.appendChild(particle);
      const duration = 8000 + Math.random() * 4000;
      const drift = (Math.random() - 0.5) * 200;
      particle.animate([
        { transform: `translateY(0px) translateX(0px) rotate(0deg)`, opacity: particle.style.opacity },
        { transform: `translateY(-${window.innerHeight + 100}px) translateX(${drift}px) rotate(360deg)`, opacity: 0 }
      ], { duration: duration, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', fill: 'forwards' }).onfinish = () => { 
        particle.remove(); 
      };
    }
  }

  // =========================
  // EDUCACIÓN MEDIA BÁSICA - CORREGIDO: Seguimiento fluido del ratón
  // =========================
  function initEducationalCursorAndParticles() {
    cleanupCursors();
    
    // Ocultar cursor del sistema
    document.body.style.cursor = 'none';

    // Cursor educativo con seguimiento directo (sin retraso)
    let educationalCursor = document.createElement('div');
    educationalCursor.id = 'educational-cursor';
    Object.assign(educationalCursor.style, { 
      position: 'fixed', left: '0', top: '0', width: '24px', height: '24px', 
      borderRadius: '50%', background: '#4ade80', pointerEvents: 'none', 
      zIndex: '9999', opacity: '0.85', transform: 'translate(-50%, -50%)', 
      transition: 'width 0.2s, height 0.2s, opacity 0.2s'
    });
    document.body.appendChild(educationalCursor);
    
    let cursorX = 0, cursorY = 0, isClicking = false;
    
    // Seguimiento directo sin interpolación para eliminar retraso
    function updateCursorPosition(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      educationalCursor.style.left = cursorX + 'px';
      educationalCursor.style.top = cursorY + 'px';
      if (Math.random() < 0.15) createEducationalParticle(cursorX, cursorY);
    }
    
    document.addEventListener('mousemove', updateCursorPosition);
    document.addEventListener('mousedown', function() { 
      isClicking = true; 
      educationalCursor.classList.add('click'); 
      createClickExplosion(cursorX, cursorY); 
    });
    document.addEventListener('mouseup', function() { 
      isClicking = false; 
      educationalCursor.classList.remove('click'); 
    });
    
    function createEducationalParticle(x, y) { 
      const particle = document.createElement('div'); 
      const colors = ['#4ade80', '#60a5fa', '#fbbf24', '#fb923c', '#a78bfa']; 
      const icons = ['📚', '✏️', '💡', '⭐', '🌟']; 
      const isIcon = Math.random() < 0.3; 
      if (isIcon) { 
        particle.textContent = icons[Math.floor(Math.random() * icons.length)]; 
        particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; font-size: ${Math.random() * 8 + 12}px; pointer-events: none; z-index: 9998; opacity: 0.8; transform: translate(-50%, -50%);`; 
      } else { 
        const color = colors[Math.floor(Math.random() * colors.length)]; 
        const size = Math.random() * 4 + 2; 
        particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: ${size}px; height: ${size}px; background: ${color}; border-radius: 50%; pointer-events: none; z-index: 9998; opacity: 0.7; transform: translate(-50%, -50%); box-shadow: 0 0 10px ${color};`; 
      } 
      document.body.appendChild(particle); 
      setTimeout(() => { particle.remove(); }, 1200); 
    }
    
    function createClickExplosion(x, y) { 
      const particleCount = 12; 
      const colors = ['#4ade80', '#60a5fa', '#fbbf24', '#fb923c', '#a78bfa']; 
      for (let i = 0; i < particleCount; i++) { 
        const particle = document.createElement('div'); 
        const color = colors[Math.floor(Math.random() * colors.length)]; 
        const size = Math.random() * 6 + 3; 
        const angle = (i / particleCount) * Math.PI * 2; 
        particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: ${size}px; height: ${size}px; background: ${color}; border-radius: 50%; pointer-events: none; z-index: 9998; transform: translate(-50%, -50%); box-shadow: 0 0 15px ${color};`; 
        document.body.appendChild(particle); 
        const velocity = 80 + Math.random() * 40; 
        const vx = Math.cos(angle) * velocity; 
        const vy = Math.sin(angle) * velocity; 
        particle.animate([
          { left: x + 'px', top: y + 'px', opacity: 1, transform: 'translate(-50%, -50%) scale(1)' }, 
          { left: (x + vx * 0.5) + 'px', top: (y + vy * 0.5) + 'px', opacity: 0, transform: 'translate(-50%, -50%) scale(0.3)' }
        ], { duration: 800, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { particle.remove(); }; 
      } 
    }
  }

  // =========================
  // DEPORTE Y RECREACIÓN - CORREGIDO: Cursor visible
  // =========================
  function initSportCursorAndParticles() {
    cleanupCursors();
    
    // Ocultar cursor predeterminado
    document.body.style.cursor = 'none';

    // Cursor deportivo SVG - CORREGIDO: Ahora será visible
    const sportCursor = document.createElement('div');
    sportCursor.className = 'sport-cursor';
    sportCursor.setAttribute('aria-hidden', 'true');
    
    // Ícono SVG: balón de fútbol - mejorado para visibilidad
    const ballIcon = `<svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <circle cx="11" cy="11" r="10" stroke="#fff" stroke-width="2" fill="#1e90ff"/>
      <circle cx="11" cy="11" r="4" fill="#ffeb3b"/>
      <path d="M11 7L9 11L13 11Z" fill="#fff"/>
    </svg>`;
    sportCursor.innerHTML = ballIcon;
    
    Object.assign(sportCursor.style, {
      position: 'fixed', top: '0', left: '0', width: '32px', height: '32px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '50%', 
      background: 'radial-gradient(circle at 60% 40%, #1e90ff 70%, #ffeb3b 100%)', 
      boxShadow: '0 0 18px #1e90ff, 0 0 8px #ffeb3b inset', 
      border: '2px solid #fff', filter: 'drop-shadow(0 0 8px #1e90ff)', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.18s, height 0.18s, opacity 0.18s', 
      opacity: '0.92', display: 'flex', alignItems: 'center', justifyContent: 'center'
    });
    document.body.appendChild(sportCursor);
    
    let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2;
    
    // Seguimiento directo del cursor para mejor responsividad
    function updateCursor(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      sportCursor.style.left = `${cursorX}px`;
      sportCursor.style.top = `${cursorY}px`;
    }
    
    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() {
      sportCursor.style.opacity = '0.92';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      sportCursor.style.opacity = '0';
      document.body.style.cursor = '';
    });
    document.addEventListener('mousedown', function() { 
      sportCursor.style.transform = 'translate(-50%, -50%) scale(0.8)'; 
    });
    document.addEventListener('mouseup', function() { 
      sportCursor.style.transform = 'translate(-50%, -50%) scale(1)'; 
    });
    
    document.body.classList.add('sport-cursor-active');
    
    // Partículas de energía en hover de tarjetas
    const cards = document.querySelectorAll('.curso-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => { addEnergyParticles(card); });
    });
    
    function addEnergyParticles(element) {
      const rect = element.getBoundingClientRect();
      const particleCount = 3;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `position: fixed; width: 6px; height: 6px; background: radial-gradient(circle, #00d4aa, transparent); border-radius: 50%; pointer-events: none; z-index: 1000; left: ${rect.left + Math.random() * rect.width}px; top: ${rect.top + Math.random() * rect.height}px; animation: particleFloat 2s ease-out forwards;`;
        document.body.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 2000);
      }
    }
    
    // Fondo dinámico de emojis deportivos
    const sportEmojis = ['⚽', '🏀', '🏈', '🎾', '🏐', '🏓', '🏸', '🏑'];
    for (let i = 0; i < 5; i++) {
      const floatingElement = document.createElement('div');
      floatingElement.textContent = sportEmojis[Math.floor(Math.random() * sportEmojis.length)];
      floatingElement.style.cssText = `position: fixed; font-size: ${30 + Math.random() * 40}px; opacity: 0.03; pointer-events: none; z-index: 0; left: ${Math.random() * 100}vw; top: ${Math.random() * 100}vh; animation: floatSport ${8 + Math.random() * 4}s ease-in-out infinite; animation-delay: ${Math.random() * 3}s;`;
      document.body.appendChild(floatingElement);
    }
  }

  // =========================
  // DEPORTE Y RECREACIÓN - PARTÍCULAS INTERACTIVAS
  // =========================
  function initSportInteractiveParticles() {
    cleanupCursors();

    // Fondo oscuro para resaltar partículas
    document.body.style.background = '#181c24';
    // Iconos SVG minimalistas
    const icons = [
      // Balón de fútbol
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="#fff" stroke-width="2" fill="#1e90ff"/><path d="M12 2L8.5 6.5L12 8L15.5 6.5L12 2Z" fill="#fff"/><circle cx="12" cy="12" r="3" fill="#ffeb3b" stroke="#fff" stroke-width="2"/></svg>`,
      // Raqueta de tenis
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="8" rx="6" ry="8" stroke="#fff" stroke-width="2" fill="#e91e63"/><rect x="11" y="16" width="2" height="6" fill="#fff"/><circle cx="12" cy="8" r="2" fill="#ffeb3b"/></svg>`,
      // Trofeo
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="7" y="16" width="10" height="4" rx="2" fill="#fff"/><path d="M12 2C15 2 17 5 17 8C17 11 15 14 12 14C9 14 7 11 7 8C7 5 9 2 12 2Z" fill="#ffeb3b" stroke="#fff" stroke-width="2"/><rect x="4" y="8" width="2" height="6" rx="1" fill="#1e90ff"/><rect x="18" y="8" width="2" height="6" rx="1" fill="#e91e63"/></svg>`,
      // Medalla de oro
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="14" r="6" fill="#ffeb3b" stroke="#fff" stroke-width="2"/><rect x="10" y="2" width="4" height="8" rx="2" fill="#1e90ff"/><rect x="8" y="2" width="2" height="8" rx="1" fill="#e91e63"/><rect x="14" y="2" width="2" height="8" rx="1" fill="#e91e63"/></svg>`
    ];
    const colors = ['#e91e63', '#1e90ff', '#ffeb3b', '#fff'];
    let particles = [];
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, vx: 0, vy: 0 };
    let lastMove = Date.now();
    
    // Canvas para estelas
    let trailCanvas = document.getElementById('sport-trail-canvas');
    if (!trailCanvas) {
      trailCanvas = document.createElement('canvas');
      trailCanvas.id = 'sport-trail-canvas';
      trailCanvas.style.position = 'fixed';
      trailCanvas.style.top = '0';
      trailCanvas.style.left = '0';
      trailCanvas.style.width = '100vw';
      trailCanvas.style.height = '100vh';
      trailCanvas.style.pointerEvents = 'none';
      trailCanvas.style.zIndex = '0';
      document.body.appendChild(trailCanvas);
    }
    
    function resizeCanvas() {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Limitar cantidad máxima de partículas simultáneas
    const MAX_PARTICLES = 32;
    
    // Crear partículas cerca del cursor
    function spawnParticle() {
      if (particles.length >= MAX_PARTICLES) return;
      const icon = icons[Math.floor(Math.random() * icons.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const px = mouse.x + (Math.random() - 0.5) * 24;
      const py = mouse.y + (Math.random() - 0.5) * 24;
      const particle = {
        x: px, y: py, vx: mouse.vx * 0.5 + (Math.random() - 0.5) * 1.5, vy: mouse.vy * 0.5 + (Math.random() - 0.5) * 1.5,
        icon, color, size: 24 + Math.random() * 8, angle: Math.random() * 360, rotationSpeed: (Math.random() - 0.5) * 2,
        opacity: 1, state: 'float', bounce: 0, glow: 1, created: Date.now()
      };
      particles.push(particle);
      // Destello inicial
      showGlow(px, py, color);
    }
    
    // Glow/destello
    function showGlow(x, y, color) {
      const ctx = trailCanvas.getContext('2d');
      ctx.save();
      ctx.globalAlpha = 0.7;
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
    
    // Animación principal
    function animateParticles() {
      const ctx = trailCanvas.getContext('2d');
      ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      
      // Dibujar estelas
      particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.7, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });
      
      // Actualizar y dibujar partículas
      particles.forEach((p, i) => {
        // Movimiento flotante/inercia
        if (p.state === 'float') {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.92;
          p.vy *= 0.92;
          // Si el mouse está quieto, pasar a caída
          if (Date.now() - lastMove > 350) {
            p.state = 'fall';
            p.vx = (Math.random() - 0.5) * 2;
            p.vy = 2 + Math.random() * 1.5;
          }
        } else if (p.state === 'fall') {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.rotationSpeed;
          p.vy += 0.25; // gravedad
          // Rebote al llegar al fondo
          if (p.y + p.size / 2 > window.innerHeight) {
            if (p.bounce < 2) {
              p.vy = -p.vy * 0.45;
              p.bounce++;
              showGlow(p.x, window.innerHeight - p.size / 2, p.color);
            } else {
              p.opacity -= 0.04;
            }
            p.y = window.innerHeight - p.size / 2;
          }
        }
        // Desvanecer y eliminar
        if (p.opacity <= 0.05) {
          particles.splice(i, 1);
        }
      });
      
      // Dibujar iconos SVG
      particles.forEach(p => {
        const div = document.createElement('div');
        div.style.position = 'fixed';
        div.style.left = (p.x - p.size / 2) + 'px';
        div.style.top = (p.y - p.size / 2) + 'px';
        div.style.width = p.size + 'px';
        div.style.height = p.size + 'px';
        div.style.pointerEvents = 'none';
        div.style.zIndex = '1001';
        div.style.opacity = p.opacity;
        div.style.transform = `rotate(${p.angle}deg)`;
        div.innerHTML = p.icon;
        document.body.appendChild(div);
        setTimeout(() => { if (div.parentNode) div.parentNode.removeChild(div); }, 16);
      });
      requestAnimationFrame(animateParticles);
    }
    
    // Mouse move
    document.addEventListener('mousemove', function(e) {
      mouse.vx = e.movementX;
      mouse.vy = e.movementY;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMove = Date.now();
      // Generar partículas cerca del cursor (frecuencia aún menor)
      if (Math.random() < 0.07) spawnParticle();
    });
    
    // Generar partículas periódicamente si el mouse está quieto (frecuencia aún menor)
    setInterval(() => {
      if (Date.now() - lastMove > 350 && Math.random() < 0.07) spawnParticle();
    }, 180);
    animateParticles();
  }

  // =========================
  // TECNOLOGÍA Y COMPUTACIÓN
  // =========================
  function initTechCursorAndParticles() {
    cleanupCursors();

    // Iconos tecnológicos SVG
    const icons = [
      '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="3" y="3" width="12" height="12" rx="3" fill="#00f0ff" stroke="#fff" stroke-width="1.5"/><rect x="7" y="7" width="4" height="4" rx="1" fill="#fff"/></svg>',
      '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><circle cx="9" cy="9" r="6" fill="#0f0" stroke="#fff" stroke-width="1.5"/><path d="M9 3v2M9 13v2M3 9h2M13 9h2" stroke="#fff" stroke-width="1.2"/></svg>',
      '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><rect x="2" y="5" width="14" height="8" rx="2" fill="#222" stroke="#00f0ff" stroke-width="1.5"/><path d="M6 9l-2 2 2-2-2-2" stroke="#fff" stroke-width="1.2"/><path d="M12 9l2 2-2-2 2-2" stroke="#fff" stroke-width="1.2"/></svg>',
      '<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polygon points="3,3 15,9 9,11 11,15 7,13 9,11" fill="#fff" stroke="#00f0ff" stroke-width="1.2"/></svg>'
    ];

    // Cursor tecnológico animado
    const cursor = document.createElement('div');
    cursor.className = 'tech-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    Object.assign(cursor.style, {
      position: 'fixed', top: '0', left: '0', width: '28px', height: '28px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '50%', 
      background: 'radial-gradient(circle at 60% 40%, #00f0ff 70%, #0f0 100%)', 
      boxShadow: '0 0 24px #00f0ff, 0 0 8px #0f0 inset', mixBlendMode: 'lighten', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.18s, height 0.18s, opacity 0.18s', 
      opacity: '0.92', border: '2px solid #fff', filter: 'drop-shadow(0 0 8px #00f0ff)'
    });
    document.body.appendChild(cursor);
    
    let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2, lastParticleTime = 0;
    
    function createTechParticle(x, y) {
      const particle = document.createElement('div');
      const icon = icons[Math.floor(Math.random() * icons.length)];
      const size = 18 + Math.random() * 8;
      particle.innerHTML = icon;
      Object.assign(particle.style, {
        position: 'fixed', left: `${x}px`, top: `${y}px`, width: `${size}px`, 
        height: `${size}px`, pointerEvents: 'none', zIndex: '9998', opacity: '0.88', 
        transform: `translate(-50%, -50%) scale(1) rotate(${Math.random() * 360}deg)`, 
        filter: 'drop-shadow(0 0 10px #00f0ff)'
      });
      document.body.appendChild(particle);
      particle.animate([
        { opacity: 0.88, transform: particle.style.transform },
        { opacity: 0, transform: `translate(-50%, -50%) scale(0.5) rotate(${Math.random() * 360}deg)` }
      ], { duration: 950 + Math.random() * 350, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { 
        particle.remove(); 
      };
    }
    
    function animateCursor() {
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    document.addEventListener('mousemove', function(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      const now = Date.now();
      if (now - lastParticleTime > 70) {
        createTechParticle(cursorX, cursorY);
        lastParticleTime = now;
      }
    });
    document.addEventListener('mouseenter', function() { cursor.style.opacity = '0.92'; });
    document.addEventListener('mouseleave', function() { cursor.style.opacity = '0'; });
    document.addEventListener('mousedown', function() { cursor.style.transform = 'translate(-50%, -50%) scale(0.8)'; });
    document.addEventListener('mouseup', function() { cursor.style.transform = 'translate(-50%, -50%) scale(1)'; });
    document.body.classList.add('tech-cursor-active');
    
    // Fondo de partículas tecnológicas flotantes
    const techBg = document.createElement('div');
    techBg.className = 'tech-particles-bg';
    Object.assign(techBg.style, { 
      position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '-1', overflow: 'hidden' 
    });
    document.body.appendChild(techBg);
    for (let i = 0; i < 14; i++) createTechBgParticle(techBg);
    
    function createTechBgParticle(container) {
      const bgParticle = document.createElement('div');
      const icon = icons[Math.floor(Math.random() * icons.length)];
      const size = 14 + Math.random() * 10;
      bgParticle.innerHTML = icon;
      Object.assign(bgParticle.style, {
        position: 'absolute', left: `${Math.random() * window.innerWidth}px`, 
        top: `${Math.random() * window.innerHeight}px`, width: `${size}px`, 
        height: `${size}px`, opacity: Math.random() * 0.18 + 0.08, 
        filter: 'blur(0.5px) drop-shadow(0 0 6px #00f0ff)'
      });
      container.appendChild(bgParticle);
      const duration = 9000 + Math.random() * 5000;
      bgParticle.animate([
        { top: bgParticle.style.top, opacity: bgParticle.style.opacity },
        { top: `${window.innerHeight + 40}px`, opacity: 0 }
      ], { duration: duration, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', fill: 'forwards' }).onfinish = () => { 
        bgParticle.remove(); 
      };
    }
  }

  // =========================
  // ADMINISTRACIÓN Y OFICINAS
  // =========================
  function initAdminCursorAndParticles() {
    cleanupCursors();
    document.body.style.cursor = 'none';

    // Cursor administrativo: círculo blanco con glow
    const adminCursor = document.createElement('div');
    adminCursor.className = 'admin-cursor';
    adminCursor.setAttribute('aria-hidden', 'true');
    Object.assign(adminCursor.style, {
      position: 'fixed', top: '0', left: '0', width: '28px', height: '28px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '50%', background: '#fff', 
      boxShadow: '0 0 16px 4px #b3e0ff, 0 0 8px #e0e0e0', border: '2px solid #e0e0e0', 
      filter: 'drop-shadow(0 0 8px #b3e0ff)', transform: 'translate(-50%, -50%)', 
      transition: 'width 0.18s, height 0.18s, opacity 0.18s', opacity: '0.92', 
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    });
    document.body.appendChild(adminCursor);
    
    let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2, lastParticleTime = 0;
    
    function createAdminParticle(x, y) {
      const particle = document.createElement('div');
      // Forma: cuadrado o rectángulo
      const isRect = Math.random() < 0.5;
      const w = isRect ? (6 + Math.random() * 8) : (6 + Math.random() * 4);
      const h = isRect ? (4 + Math.random() * 6) : w;
      const colors = ['#b3e0ff', '#e0e0e0', '#d1eaff', '#f5f5f5'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      Object.assign(particle.style, {
        position: 'fixed', left: `${x}px`, top: `${y}px`, width: `${w}px`, 
        height: `${h}px`, background: color, borderRadius: '3px', 
        pointerEvents: 'none', zIndex: '9998', opacity: '0.38', 
        boxShadow: `0 0 8px 2px ${color}`,
        transform: `translate(-50%, -50%) rotate(${Math.random() * 20 - 10}deg)`
      });
      document.body.appendChild(particle);
      const fall = 24 + Math.random() * 18;
      particle.animate([
        { opacity: 0.38, transform: particle.style.transform },
        { opacity: 0, transform: `translate(-50%, ${fall}px) rotate(${Math.random() * 40 - 20}deg)` }
      ], { duration: 1000 + Math.random() * 800, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { 
        particle.remove(); 
      };
    }
    
    function animateCursor() {
      adminCursor.style.left = `${cursorX}px`;
      adminCursor.style.top = `${cursorY}px`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    document.addEventListener('mousemove', function(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      const now = Date.now();
      if (now - lastParticleTime > 90) {
        createAdminParticle(cursorX, cursorY);
        lastParticleTime = now;
      }
    });
    document.addEventListener('mouseenter', function() {
      adminCursor.style.opacity = '0.92';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      adminCursor.style.opacity = '0';
      document.body.style.cursor = '';
    });
    document.addEventListener('mousedown', function() { 
      adminCursor.style.transform = 'translate(-50%, -50%) scale(0.8)'; 
    });
    document.addEventListener('mouseup', function() { 
      adminCursor.style.transform = 'translate(-50%, -50%) scale(1)'; 
    });
    document.body.classList.add('admin-cursor-active');
  }

  // =========================
  // CONSTRUCCIÓN Y MANTENIMIENTO - CORREGIDO: Sin cursor fantasma
  // =========================
  function initConstructionCursorAndParticles() {
    cleanupCursors();
    document.body.style.cursor = 'none';

    // Cursor de construcción: cuadrado con herramientas - CORREGIDO posicionamiento inicial
    const constructionCursor = document.createElement('div');
    constructionCursor.className = 'construction-cursor';
    constructionCursor.setAttribute('aria-hidden', 'true');
    
    // Ícono SVG: martillo y llave inglesa cruzados
    const toolIcon = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M14.5 6L16 7.5L10.5 13L9 11.5L14.5 6Z" stroke="#ea580c" stroke-width="2" fill="#ea580c"/>
      <path d="M4 14L6 16L12 10L10 8L4 14Z" stroke="#1e3a8a" stroke-width="2" fill="#1e3a8a"/>
      <circle cx="16.5" cy="7.5" r="2" stroke="#f59e0b" stroke-width="2" fill="#f59e0b"/>
      <rect x="3" y="17" width="4" height="2" rx="1" fill="#1e3a8a"/>
    </svg>`;
    constructionCursor.innerHTML = toolIcon;
    
    Object.assign(constructionCursor.style, {
      position: 'fixed', top: '-100px', left: '-100px', width: '32px', height: '32px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '8px', 
      background: 'linear-gradient(135deg, #1e3a8a 30%, #ea580c 70%)', 
      boxShadow: '0 0 20px rgba(30, 58, 138, 0.6), 0 0 10px rgba(234, 88, 12, 0.4)', 
      border: '2px solid #f59e0b', filter: 'drop-shadow(0 0 8px #1e3a8a)', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.2s, height 0.2s, opacity 0.2s', 
      opacity: '0', display: 'flex', alignItems: 'center', justifyContent: 'center'
    });
    document.body.appendChild(constructionCursor);

    let cursorX = 0, cursorY = 0, lastParticleTime = 0, isMouseInside = false;

    function createConstructionParticle(x, y) {
      const particle = document.createElement('div');
      const tools = ['🔨', '🔧', '⚙️', '🔩', '🧱', '⛏️'];
      const colors = ['#1e3a8a', '#ea580c', '#f59e0b', '#374151'];
      const isTool = Math.random() < 0.6;
      if (isTool) {
        const tool = tools[Math.floor(Math.random() * tools.length)];
        particle.textContent = tool;
        particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; font-size: ${Math.random() * 6 + 14}px; pointer-events: none; z-index: 9998; opacity: 0.85; transform: translate(-50%, -50%); filter: drop-shadow(0 0 8px #1e3a8a);`;
      } else {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 4 + 3;
        particle.style.cssText = `position: fixed; left: ${x}px; top: ${y}px; width: ${size}px; height: ${size}px; background: ${color}; pointer-events: none; z-index: 9998; opacity: 0.75; transform: translate(-50%, -50%); border-radius: 2px; box-shadow: 0 0 8px ${color};`;
      }
      document.body.appendChild(particle);
      particle.animate([
        { opacity: isTool ? 0.85 : 0.75, transform: 'translate(-50%, -50%) scale(1) rotate(0deg)' },
        { opacity: 0, transform: `translate(-50%, -50%) scale(0.4) rotate(${Math.random() * 180}deg)` }
      ], { duration: 1000 + Math.random() * 400, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }).onfinish = () => { 
        particle.remove(); 
      };
    }

    // Seguimiento directo del cursor
    function updateCursor(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      constructionCursor.style.left = `${cursorX}px`;
      constructionCursor.style.top = `${cursorY}px`;
      const now = Date.now();
      if (now - lastParticleTime > 85 && Math.random() < 0.4 && isMouseInside) {
        createConstructionParticle(cursorX, cursorY);
        lastParticleTime = now;
      }
    }

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() {
      isMouseInside = true;
      constructionCursor.style.opacity = '0.9';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      isMouseInside = false;
      constructionCursor.style.opacity = '0';
      document.body.style.cursor = '';
      // Mover cursor fuera de la vista para evitar fantasma
      constructionCursor.style.left = '-100px';
      constructionCursor.style.top = '-100px';
    });
    document.addEventListener('mousedown', function() { 
      constructionCursor.style.transform = 'translate(-50%, -50%) scale(0.85) rotate(15deg)';
      // Crear explosión de herramientas
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const offsetX = (Math.random() - 0.5) * 40;
          const offsetY = (Math.random() - 0.5) * 40;
          createConstructionParticle(cursorX + offsetX, cursorY + offsetY);
        }, i * 30);
      }
    });
    document.addEventListener('mouseup', function() { 
      constructionCursor.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)'; 
    });

    document.body.classList.add('construction-cursor-active');

    // Partículas de fondo industrial
    const constructionBg = document.createElement('div');
    constructionBg.className = 'construction-particles-bg';
    Object.assign(constructionBg.style, { 
      position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '-1', overflow: 'hidden' 
    });
    document.body.appendChild(constructionBg);

    const industrialElements = ['🏗️', '🚧', '⛏️', '🔨', '🧱', '⚙️'];
    for (let i = 0; i < 8; i++) {
      createIndustrialBgParticle(constructionBg, industrialElements);
    }

    function createIndustrialBgParticle(container, elements) {
      const bgParticle = document.createElement('div');
      const element = elements[Math.floor(Math.random() * elements.length)];
      const size = 20 + Math.random() * 15;
      bgParticle.textContent = element;
      Object.assign(bgParticle.style, {
        position: 'absolute', left: `${Math.random() * window.innerWidth}px`, 
        top: `${Math.random() * window.innerHeight}px`, fontSize: `${size}px`, 
        opacity: Math.random() * 0.12 + 0.05, 
        filter: 'blur(1px) drop-shadow(0 0 4px rgba(30, 58, 138, 0.3))'
      });
      container.appendChild(bgParticle);
      const duration = 12000 + Math.random() * 6000;
      const drift = (Math.random() - 0.5) * 100;
      bgParticle.animate([
        { top: bgParticle.style.top, left: bgParticle.style.left, opacity: bgParticle.style.opacity },
        { top: `${window.innerHeight + 50}px`, left: `${parseFloat(bgParticle.style.left) + drift}px`, opacity: 0 }
      ], { duration: duration, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', fill: 'forwards' }).onfinish = () => { 
        bgParticle.remove(); 
      };
    }
  }

  // =========================
  // CONSTRUCCIÓN Y MANTENIMIENTO - PARTÍCULAS INTERACTIVAS
  // =========================
  function initConstructionInteractiveParticles() {
    cleanupCursors();

    // Fondo oscuro para resaltar partículas
    document.body.style.background = '#181c24';
    // Iconos SVG minimalistas
    const icons = [
      // Martillo
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 3L3 9L9 15L15 9L9 3Z" fill="#ea580c"/><path d="M15 9L21 15L15 21L9 15L15 9Z" fill="#1e3a8a"/><path d="M3 9L9 15L3 21L9 15L3 9Z" fill="#f59e0b"/></svg>`,
      // Llave inglesa
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 18L18 6M6 6L18 18" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 18L9 21L15 15L18 18L21 21" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      // Engranaje
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C10.3431 2 9 3.34315 9 5V7H15V5C15 3.34315 13.6569 2 12 2Z" fill="#00f0ff"/><path d="M2 12C2 10.3431 3.34315 9 5 9H7V15H5C3.34315 15 2 13.6569 2 12Z" fill="#0f0"/><path d="M22 12C22 13.6569 20.6569 15 19 15H17V9H19C20.6569 9 22 10.3431 22 12Z" fill="#e91e63"/><path d="M12 22C13.6569 22 15 20.6569 15 19V17H9V19C9 20.6569 10.3431 22 12 22Z" fill="#ffeb3b"/></svg>`,
      // Cursor pixel
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polygon points="3,3 21,12 12,14 15,21 9,18 12,14" fill="#fff" stroke="#00f0ff" stroke-width="1.2"/></svg>`
    ];

    let particles = [];
    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, vx: 0, vy: 0 };
    let lastMove = Date.now();
    
    // Canvas para estelas
    let trailCanvas = document.getElementById('construction-trail-canvas');
    if (!trailCanvas) {
      trailCanvas = document.createElement('canvas');
      trailCanvas.id = 'construction-trail-canvas';
      trailCanvas.style.position = 'fixed';
      trailCanvas.style.top = '0';
      trailCanvas.style.left = '0';
      trailCanvas.style.width = '100vw';
      trailCanvas.style.height = '100vh';
      trailCanvas.style.pointerEvents = 'none';
      trailCanvas.style.zIndex = '0';
      document.body.appendChild(trailCanvas);
    }
    
    function resizeCanvas() {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Limitar cantidad máxima de partículas simultáneas
    const MAX_PARTICLES = 32;
    
    // Crear partículas cerca del cursor
    function spawnParticle() {
      if (particles.length >= MAX_PARTICLES) return;
      const icon = icons[Math.floor(Math.random() * icons.length)];
      const color = '#f59e0b';
      const px = mouse.x + (Math.random() - 0.5) * 24;
      const py = mouse.y + (Math.random() - 0.5) * 24;
      const particle = {
        x: px, y: py, vx: mouse.vx * 0.5 + (Math.random() - 0.5) * 1.5, vy: mouse.vy * 0.5 + (Math.random() - 0.5) * 1.5,
        icon, color, size: 24 + Math.random() * 8, angle: Math.random() * 360, rotationSpeed: (Math.random() - 0.5) * 2,
        opacity: 1, state: 'float', bounce: 0, glow: 1, created: Date.now()
      };
      particles.push(particle);
      // Destello inicial
      showGlow(px, py, color);
    }
    
    // Glow/destello
    function showGlow(x, y, color) {
      const ctx = trailCanvas.getContext('2d');
      ctx.save();
      ctx.globalAlpha = 0.7;
      ctx.shadowColor = color;
      ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
    
    // Animación principal
    function animateParticles() {
      const ctx = trailCanvas.getContext('2d');
      ctx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      
      // Dibujar estelas
      particles.forEach(p => {
        ctx.save();
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.7, 0, 2 * Math.PI);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      });
      
      // Actualizar y dibujar partículas
      particles.forEach((p, i) => {
        // Movimiento flotante/inercia
        if (p.state === 'float') {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.92;
          p.vy *= 0.92;
          // Si el mouse está quieto, pasar a caída
          if (Date.now() - lastMove > 350) {
            p.state = 'fall';
            p.vx = (Math.random() - 0.5) * 2;
            p.vy = 2 + Math.random() * 1.5;
          }
        } else if (p.state === 'fall') {
          p.x += p.vx;
          p.y += p.vy;
          p.angle += p.rotationSpeed;
          p.vy += 0.25; // gravedad
          // Rebote al llegar al fondo
          if (p.y + p.size / 2 > window.innerHeight) {
            if (p.bounce < 2) {
              p.vy = -p.vy * 0.45;
              p.bounce++;
              showGlow(p.x, window.innerHeight - p.size / 2, p.color);
            } else {
              p.opacity -= 0.04;
            }
            p.y = window.innerHeight - p.size / 2;
          }
        }
        // Desvanecer y eliminar
        if (p.opacity <= 0.05) {
          particles.splice(i, 1);
        }
      });
      
      // Dibujar iconos SVG
      particles.forEach(p => {
        const div = document.createElement('div');
        div.style.position = 'fixed';
        div.style.left = (p.x - p.size / 2) + 'px';
        div.style.top = (p.y - p.size / 2) + 'px';
        div.style.width = p.size + 'px';
        div.style.height = p.size + 'px';
        div.style.pointerEvents = 'none';
        div.style.zIndex = '1001';
        div.style.opacity = p.opacity;
        div.style.transform = `rotate(${p.angle}deg)`;
        div.innerHTML = p.icon;
        document.body.appendChild(div);
        setTimeout(() => { if (div.parentNode) div.parentNode.removeChild(div); }, 16);
      });
      requestAnimationFrame(animateParticles);
    }
    
    // Mouse move
    document.addEventListener('mousemove', function(e) {
      mouse.vx = e.movementX;
      mouse.vy = e.movementY;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMove = Date.now();
      // Generar partículas cerca del cursor (frecuencia aún menor)
      if (Math.random() < 0.07) spawnParticle();
    });
    
    // Generar partículas periódicamente si el mouse está quieto (frecuencia aún menor)
    setInterval(() => {
      if (Date.now() - lastMove > 350 && Math.random() < 0.07) spawnParticle();
    }, 180);
    animateParticles();
  }

  // =========================
  // COMERCIO Y VENTAS - CORREGIDO: Sin cursor fantasma
  // =========================
  function initCommerceCursorAndParticles() {
    cleanupCursors();
    document.body.style.cursor = 'none';

    // Cursor comercial - estilo empresarial - CORREGIDO posicionamiento inicial
    const commerceCursor = document.createElement('div');
    commerceCursor.className = 'commerce-cursor';
    commerceCursor.setAttribute('aria-hidden', 'true');
    Object.assign(commerceCursor.style, {
      position: 'fixed', top: '-100px', left: '-100px', width: '30px', height: '30px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '50%', 
      background: 'radial-gradient(circle at 60% 40%, #2563eb 70%, #f59e0b 100%)', 
      boxShadow: '0 0 20px #2563eb, 0 0 12px #f59e0b inset', 
      border: '2px solid #f59e0b', filter: 'drop-shadow(0 0 10px #2563eb)', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.2s, height 0.2s, opacity 0.2s', 
      opacity: '0', display: 'flex', alignItems: 'center', justifyContent: 'center'
    });

    // Añadir icono interno
    const innerIcon = document.createElement('div');
    innerIcon.innerHTML = '💼';
    innerIcon.style.cssText = 'font-size: 14px; opacity: 0.8;';
    commerceCursor.appendChild(innerIcon);

    document.body.appendChild(commerceCursor);

    let cursorX = 0, cursorY = 0, lastParticleTime = 0, isMouseInside = false;

    function createCommerceParticle(x, y) {
      const particle = document.createElement('div');
      const commerceIcons = ['💰', '📊', '📈', '🤝', '💼', '🎯', '⭐'];
      const colors = ['#2563eb', '#f97316', '#16a34a', '#f59e0b'];
      const isIcon = Math.random() < 0.4;
      if (isIcon) {
        const icon = commerceIcons[Math.floor(Math.random() * commerceIcons.length)];
        particle.textContent = icon;
        particle.style.cssText = `
          position: fixed; left: ${x}px; top: ${y}px; 
          font-size: ${Math.random() * 8 + 14}px; pointer-events: none; 
          z-index: 9998; opacity: 0.8; transform: translate(-50%, -50%);
        `;
      } else {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 5 + 3;
        particle.style.cssText = `
          position: fixed; left: ${x}px; top: ${y}px; 
          width: ${size}px; height: ${size}px; background: ${color}; 
          border-radius: 2px; pointer-events: none; z-index: 9998; 
          opacity: 0.7; transform: translate(-50%, -50%) rotate(${Math.random() * 45}deg); 
          box-shadow: 0 0 8px ${color};
        `;
      }
      document.body.appendChild(particle);
      const drift = (Math.random() - 0.5) * 30;
      particle.animate([
        { opacity: particle.style.opacity, transform: particle.style.transform },
        { opacity: 0, transform: `translate(${drift}px, -40px) rotate(${Math.random() * 180}deg) scale(0.3)` }
      ], {
        duration: 1100 + Math.random() * 400,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
      }).onfinish = () => {
        particle.remove();
      };
    }

    // Seguimiento directo del cursor
    function updateCursor(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      commerceCursor.style.left = `${cursorX}px`;
      commerceCursor.style.top = `${cursorY}px`;
      const now = Date.now();
      if (now - lastParticleTime > 80 && isMouseInside) {
        createCommerceParticle(cursorX, cursorY);
        lastParticleTime = now;
      }
    }

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() {
      isMouseInside = true;
      commerceCursor.style.opacity = '0.9';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      isMouseInside = false;
      commerceCursor.style.opacity = '0';
      document.body.style.cursor = '';
      // Mover cursor fuera de la vista para evitar fantasma
      commerceCursor.style.left = '-100px';
      commerceCursor.style.top = '-100px';
    });
    document.addEventListener('mousedown', function() { 
      commerceCursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
      // Explosión de partículas comerciales
      for (let i = 0; i < 6; i++) {
        setTimeout(() => {
          const offsetX = (Math.random() - 0.5) * 40;
          const offsetY = (Math.random() - 0.5) * 40;
          createCommerceParticle(cursorX + offsetX, cursorY + offsetY);
        }, i * 30);
      }
    });
    document.addEventListener('mouseup', function() { 
      commerceCursor.style.transform = 'translate(-50%, -50%) scale(1)'; 
    });

    document.body.classList.add('commerce-cursor-active');

    // Fondo de elementos comerciales flotantes
    const commerceElements = ['💼', '📊', '📈', '🤝', '💰', '🎯'];
    for (let i = 0; i < 8; i++) {
      const floatingElement = document.createElement('div');
      floatingElement.textContent = commerceElements[Math.floor(Math.random() * commerceElements.length)];
      floatingElement.style.cssText = `
        position: fixed; font-size: ${25 + Math.random() * 35}px; 
        opacity: 0.04; pointer-events: none; z-index: 0; 
        left: ${Math.random() * 100}vw; top: ${Math.random() * 100}vh; 
        animation: floatCommerce ${10 + Math.random() * 5}s ease-in-out infinite; 
        animation-delay: ${Math.random() * 4}s;
      `;
      document.body.appendChild(floatingElement);
    }

    // Animación CSS para elementos flotantes comerciales
    const commerceStyles = `
      @keyframes floatCommerce {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.04; }
        25% { transform: translateY(-20px) rotate(5deg); opacity: 0.08; }
        50% { transform: translateY(-10px) rotate(-3deg); opacity: 0.06; }
        75% { transform: translateY(-25px) rotate(3deg); opacity: 0.08; }
      }
    `;
    // Inyectar estilos si no existen
    if (!document.querySelector('#commerce-cursor-styles')) {
      const styleSheet = document.createElement('style');
      styleSheet.id = 'commerce-cursor-styles';
      styleSheet.textContent = commerceStyles;
      document.head.appendChild(styleSheet);
    }
  }

  // =========================
  // GASTRONOMÍA Y COCINA - CORREGIDO: Sin doble cursor
  // =========================
  function initCulinaryCursorAndParticles() {
    cleanupCursors();
    // Asegurar que el cursor del sistema esté oculto
    document.body.style.cursor = 'none';

    // Cursor culinario
    const culinaryCursor = document.createElement('div');
    culinaryCursor.id = 'culinary-cursor';
    culinaryCursor.setAttribute('aria-hidden', 'true');

    // Crear elementos del cursor
    const cursorInner = document.createElement('div');
    cursorInner.className = 'cursor-inner';
    const cursorTrail = document.createElement('div');
    cursorTrail.className = 'cursor-trail';

    culinaryCursor.appendChild(cursorInner);
    culinaryCursor.appendChild(cursorTrail);

    Object.assign(culinaryCursor.style, {
      position: 'fixed', top: '0', left: '0', width: '32px', height: '32px', 
      pointerEvents: 'none', zIndex: '9999', transition: 'transform 0.15s ease'
    });

    Object.assign(cursorInner.style, {
      position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      width: '10px', height: '10px', background: '#ff7043', borderRadius: '50%',
      boxShadow: '0 0 20px rgba(255, 112, 67, 0.7)', transition: 'all 0.2s ease'
    });

    Object.assign(cursorTrail.style, {
      position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      width: '26px', height: '26px', border: '2px solid #ff7043', borderRadius: '50%',
      opacity: '0.4', transition: 'all 0.3s ease'
    });

    document.body.appendChild(culinaryCursor);

    let cursorX = window.innerWidth / 2, cursorY = window.innerHeight / 2, lastSpiceTime = 0;

    // Seguimiento directo del cursor sin retraso
    function updateCursor(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      culinaryCursor.style.left = `${cursorX}px`;
      culinaryCursor.style.top = `${cursorY}px`;
      const now = Date.now();
      if (now - lastSpiceTime > 150) {
        createSpiceParticle(cursorX, cursorY);
        lastSpiceTime = now;
      }
    }

    function createSpiceParticle(x, y) {
      const spices = ['🧄', '🌿', '🧅', '🔥', '✨', '🍅'];
      const spice = spices[Math.floor(Math.random() * spices.length)];
      const particle = document.createElement('div');
      particle.className = 'cursor-particle';
      particle.textContent = spice;
      particle.style.cssText = `
        position: fixed; left: ${x}px; top: ${y}px; font-size: ${Math.random() * 6 + 10}px;
        pointer-events: none; z-index: 9998; opacity: 0.7; transform: translate(-50%, -50%);
        filter: drop-shadow(0 2px 8px rgba(255, 112, 67, 0.3));
      `;
      document.body.appendChild(particle);
      const drift = (Math.random() - 0.5) * 40;
      const fall = Math.random() * 20 + 10;
      particle.animate([
        { opacity: 0.7, transform: 'translate(-50%, -50%) scale(1) rotate(0deg)' },
        { opacity: 0, transform: `translate(-50%, -50%) translateX(${drift}px) translateY(${fall}px) scale(0.3) rotate(180deg)` }
      ], { 
        duration: 1000 + Math.random() * 500, 
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)' 
      }).onfinish = () => { particle.remove(); };
    }

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() {
      culinaryCursor.style.opacity = '1';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      culinaryCursor.style.opacity = '0';
      document.body.style.cursor = 'none'; // Mantener oculto
    });

    // Estados del cursor
    const interactiveElements = document.querySelectorAll('a, button, .culinary-card, .culi-icon');
    interactiveElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        culinaryCursor.classList.add('hover');
        cursorInner.style.width = '14px';
        cursorInner.style.height = '14px';
        cursorInner.style.background = '#d32f2f';
        cursorInner.style.boxShadow = '0 0 25px rgba(211, 47, 47, 0.8)';
        cursorTrail.style.width = '36px';
        cursorTrail.style.height = '36px';
        cursorTrail.style.borderColor = '#d32f2f';
        cursorTrail.style.opacity = '0.6';
      });
      element.addEventListener('mouseleave', () => {
        culinaryCursor.classList.remove('hover');
        cursorInner.style.width = '10px';
        cursorInner.style.height = '10px';
        cursorInner.style.background = '#ff7043';
        cursorInner.style.boxShadow = '0 0 20px rgba(255, 112, 67, 0.7)';
        cursorTrail.style.width = '26px';
        cursorTrail.style.height = '26px';
        cursorTrail.style.borderColor = '#ff7043';
        cursorTrail.style.opacity = '0.4';
      });
    });

    document.addEventListener('mousedown', function() {
      culinaryCursor.classList.add('click');
      culinaryCursor.style.transform = 'scale(0.8)';
      cursorInner.style.width = '18px';
      cursorInner.style.height = '18px';
      cursorInner.style.background = '#ffd54f';
      cursorInner.style.boxShadow = '0 0 30px rgba(255, 213, 79, 1)';
    });

    document.addEventListener('mouseup', function() {
      culinaryCursor.classList.remove('click');
      culinaryCursor.style.transform = 'scale(1)';
      cursorInner.style.width = '10px';
      cursorInner.style.height = '10px';
      cursorInner.style.background = '#ff7043';
      cursorInner.style.boxShadow = '0 0 20px rgba(255, 112, 67, 0.7)';
    });

    document.body.classList.add('culinary-cursor-active');
  }

  // =========================
  // TURISMO - NUEVO: Seguimiento fluido del ratón, sin cursor fantasma
  // =========================
  function initTourismCursorAndParticles() {
    cleanupCursors();
    document.body.style.cursor = 'none';

    // Cursor de turismo
    const tourismCursor = document.createElement('div');
    tourismCursor.className = 'tourism-cursor';
    tourismCursor.setAttribute('aria-hidden', 'true');
    
    // Icono de avión
    const planeIcon = `<svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2L14 8H18L16 12L18 16H14L10 18L6 16H2L4 12L2 8H6L10 2Z" fill="#06b6d4" stroke="#fff" stroke-width="1"/>
    </svg>`;
    tourismCursor.innerHTML = planeIcon;
    
    Object.assign(tourismCursor.style, {
      position: 'fixed', top: '-100px', left: '-100px', width: '28px', height: '28px', 
      pointerEvents: 'none', zIndex: '9999', borderRadius: '50%', 
      background: 'radial-gradient(circle at 60% 40%, #06b6d4 70%, #0ea5e9 100%)', 
      boxShadow: '0 0 18px #06b6d4, 0 0 6px #0ea5e9 inset', 
      border: '2px solid #fff', filter: 'drop-shadow(0 0 8px #06b6d4)', 
      transform: 'translate(-50%, -50%)', transition: 'width 0.18s, height 0.18s, opacity 0.18s', 
      opacity: '0', display: 'flex', alignItems: 'center', justifyContent: 'center'
    });
    document.body.appendChild(tourismCursor);

    let cursorX = 0, cursorY = 0, lastParticleTime = 0, isMouseInside = false;

    function createTourismParticle(x, y) {
      const particle = document.createElement('div');
      const tourismIcons = ['✈️', '🗺️', '📸', '🎒', '🏖️', '🏔️', '🌴'];
      const colors = ['#06b6d4', '#0ea5e9', '#14b8a6', '#f59e0b'];
      const isIcon = Math.random() < 0.5;
      
      if (isIcon) {
        const icon = tourismIcons[Math.floor(Math.random() * tourismIcons.length)];
        particle.textContent = icon;
        particle.style.cssText = `
          position: fixed; left: ${x}px; top: ${y}px; 
          font-size: ${Math.random() * 6 + 12}px; pointer-events: none; 
          z-index: 9998; opacity: 0.8; transform: translate(-50%, -50%);
          filter: drop-shadow(0 0 6px #06b6d4);
        `;
      } else {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 4 + 3;
        particle.style.cssText = `
          position: fixed; left: ${x}px; top: ${y}px; 
          width: ${size}px; height: ${size}px; background: ${color}; 
          border-radius: 50%; pointer-events: none; z-index: 9998; 
          opacity: 0.7; transform: translate(-50%, -50%); 
          box-shadow: 0 0 8px ${color};
        `;
      }
      document.body.appendChild(particle);
      
      const drift = (Math.random() - 0.5) * 30;
      particle.animate([
        { opacity: particle.style.opacity, transform: particle.style.transform },
        { opacity: 0, transform: `translate(${drift}px, -30px) scale(0.3) rotate(${Math.random() * 180}deg)` }
      ], {
        duration: 1000 + Math.random() * 500,
        easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
      }).onfinish = () => {
        particle.remove();
      };
    }

    // Seguimiento directo del cursor sin retraso
    function updateCursor(e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      tourismCursor.style.left = `${cursorX}px`;
      tourismCursor.style.top = `${cursorY}px`;
      
      const now = Date.now();
      if (now - lastParticleTime > 100 && isMouseInside) {
        createTourismParticle(cursorX, cursorY);
        lastParticleTime = now;
      }
    }

    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', function() {
      isMouseInside = true;
      tourismCursor.style.opacity = '0.9';
      document.body.style.cursor = 'none';
    });
    document.addEventListener('mouseleave', function() {
      isMouseInside = false;
      tourismCursor.style.opacity = '0';
      document.body.style.cursor = '';
      // Mover cursor fuera de la vista para evitar fantasma
      tourismCursor.style.left = '-100px';
      tourismCursor.style.top = '-100px';
    });
    document.addEventListener('mousedown', function() { 
      tourismCursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });
    document.addEventListener('mouseup', function() { 
      tourismCursor.style.transform = 'translate(-50%, -50%) scale(1)'; 
    });

    document.body.classList.add('tourism-cursor-active');
  }

  // =========================
  // INICIALIZADOR GENERAL
  // =========================
  window.ParticulasCursorUTU = {
    init: function(area) {
      // Limpiar antes de inicializar cualquier nuevo cursor
      cleanupCursors();
      
      switch(area) {
        case 'arte':
          initArtisticCursorAndParticles();
          break;
        case 'educacion':
          initEducationalCursorAndParticles();
          break;
        case 'deporte':
          initSportCursorAndParticles();
          break;
        case 'deporte-interactivo':
          initSportInteractiveParticles();
          break;
        case 'tecnologia':
          initTechCursorAndParticles();
          break;
        case 'administracion':
          initAdminCursorAndParticles();
          break;
        case 'construccion':
          initConstructionCursorAndParticles();
          break;
        case 'construccion-interactivo':
          initConstructionInteractiveParticles();
          break;
        case 'comercio':
          initCommerceCursorAndParticles();
          break;
        case 'gastronomia':
        case 'estetica': // Alias para gastronomía/estética
          initCulinaryCursorAndParticles();
          break;
        case 'turismo':
          initTourismCursorAndParticles();
          break;
        default:
          // Restaurar cursor del sistema para áreas no configuradas
          document.body.style.cursor = '';
          break;
      }
    },
    
    // Función para limpiar todos los cursores
    cleanup: function() {
      cleanupCursors();
    }
  };

})(window);