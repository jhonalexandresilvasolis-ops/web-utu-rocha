// notificaciones.js - Versión con conexión al backend
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging.js";

const firebaseConfig = {
  apiKey: "AIzaSyBg9G0mAupLjc6b_K5MylFZWCAbHPImJTM",
  authDomain: "notificaciones-chafa.firebaseapp.com",
  projectId: "notificaciones-chafa",
  storageBucket: "notificaciones-chafa.firebasestorage.app",
  messagingSenderId: "206159828243",
  appId: "1:206159828243:web:5f0941e78d383db336b6e6"
};

const API_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:3000/api'
  : 'https://utu-backend-notificaciones.onrender.com/api';
  
let app;
let messaging;

// Inicializar Firebase
try {
  app = initializeApp(firebaseConfig);
  messaging = getMessaging(app);
  console.log('Firebase inicializado correctamente');
} catch (error) {
  console.error('Error al inicializar Firebase:', error);
}

// Verificar soporte del navegador
if (!("Notification" in window)) {
  console.error("Este navegador no soporta notificaciones");
  alert("Tu navegador no soporta notificaciones push");
}

// Función para registrar el Service Worker
async function registrarServiceWorker() {
  if ('serviceWorker' in navigator) {
    try {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (let registration of registrations) {
        await registration.unregister();
        console.log('Service Worker anterior cancelado');
      }

      const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
        scope: '/'
      });
      
      console.log('Service Worker registrado correctamente:', registration);
      await navigator.serviceWorker.ready;
      console.log('Service Worker está listo');
      
      return registration;
    } catch (error) {
      console.error('Error al registrar Service Worker:', error);
      throw error;
    }
  } else {
    throw new Error('Service Workers no soportados');
  }
}

// Función para guardar token en el backend
async function guardarTokenEnServidor(token) {
  try {
    const response = await fetch(`${API_URL}/tokens`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        token: token,
        userId: null, // Aquí puedes poner el ID del usuario si tienes sistema de login
        dispositivo: navigator.userAgent,
        navegador: navigator.userAgent.includes('Chrome') ? 'Chrome' : 
                   navigator.userAgent.includes('Firefox') ? 'Firefox' : 'Otro'
      })
    });

    const data = await response.json();
    
    if (data.success) {
      console.log('Token guardado en el servidor correctamente');
    } else {
      console.error('Error al guardar token en servidor:', data.error);
    }
  } catch (error) {
    console.error('Error de conexión al guardar token:', error);
    // No mostramos alerta para no molestar al usuario si el backend está caído
  }
}

// Función principal para solicitar permisos
async function solicitarPermisoNotificaciones() {
  try {
    console.log('Iniciando solicitud de permisos...');
    
    await registrarServiceWorker();
    
    const permiso = await Notification.requestPermission();
    console.log('Permiso de notificaciones:', permiso);
    
    if (permiso === "granted") {
      console.log('Permiso concedido, obteniendo token...');
      
      const token = await getToken(messaging, {
        vapidKey: "BP934FghF2AeyBFkfpg4M8TPO0KcNVI6SEaHuk14hWNF4PanQKQk5ZXgpZ5uPU7E-Ak8RH4SEwTiszZsyJLXY7E",
        serviceWorkerRegistration: await navigator.serviceWorker.ready
      });
      
      if (token) {
        console.log('Token del usuario:', token);
        localStorage.setItem('fcm_token', token);
        
        // Guardar token en el backend
        await guardarTokenEnServidor(token);
        
        const botonActivar = document.getElementById("activar");
        if (botonActivar) {
          botonActivar.textContent = "✅ Notificaciones activadas";
          botonActivar.classList.add('activo');
        }
        
        alert(`✅ Notificaciones activadas correctamente\n\n📋 Token guardado en consola`);
        
        new Notification("UTU Rocha", {
          body: "Las notificaciones están funcionando correctamente",
          icon: "/img/icono.ico"
        });
        
        return token;
      } else {
        console.error('No se pudo obtener el token');
        alert('No se pudo obtener el token de notificaciones');
      }
      
    } else if (permiso === "denied") {
      console.log('Permiso denegado');
      alert('Has denegado los permisos de notificación.\n\nPara activarlas:\n1. Haz clic en el icono del candado en la barra de direcciones\n2. Permite las notificaciones\n3. Recarga la página');
    }
    
  } catch (error) {
    console.error('Error completo:', error);
    alert('Error al activar notificaciones: ' + error.message);
  }
}

// Función para desactivar notificaciones
async function desactivarNotificaciones() {
  try {
    const token = localStorage.getItem('fcm_token');
    if (token) {
      // Eliminar token del servidor
      await fetch(`${API_URL}/tokens/${token}`, {
        method: 'DELETE'
      });
      
      localStorage.removeItem('fcm_token');
      
      const botonActivar = document.getElementById("activar");
      if (botonActivar) {
        botonActivar.textContent = "🔔 Activar notificaciones";
        botonActivar.classList.remove('activo');
      }
      
      alert('Notificaciones desactivadas correctamente');
    }
  } catch (error) {
    console.error('Error al desactivar:', error);
  }
}

// Escuchar mensajes cuando la app está abierta
if (messaging) {
  onMessage(messaging, (payload) => {
    console.log('Mensaje recibido (app en primer plano):', payload);
    
    const notificationTitle = payload.notification?.title || "UTU Rocha";
    const notificationOptions = {
      body: payload.notification?.body || "Nueva notificación",
      icon: payload.notification?.icon || "/img/icono.ico",
      badge: "/img/icono.ico",
      tag: 'utu-notification',
      requireInteraction: false,
      vibrate: [200, 100, 200]
    };
    
    if (Notification.permission === "granted") {
      new Notification(notificationTitle, notificationOptions);
    }
  });
}

// Configurar botón cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  const botonActivar = document.getElementById("activar");
  
  if (botonActivar) {
    if (Notification.permission === "granted") {
      botonActivar.textContent = "✅ Notificaciones activadas";
      const tokenGuardado = localStorage.getItem('fcm_token');
      if (tokenGuardado) {
        console.log('Token existente:', tokenGuardado);
      }
    } else if (Notification.permission === "denied") {
      botonActivar.textContent = "❌ Notificaciones bloqueadas";
      botonActivar.disabled = true;
    } else {
      botonActivar.textContent = "🔔 Activar notificaciones";
    }
    
    botonActivar.addEventListener("click", solicitarPermisoNotificaciones);
  } else {
    console.warn('No se encontró el botón con id="activar"');
  }
});

export { solicitarPermisoNotificaciones, desactivarNotificaciones };