importScripts('https://www.gstatic.com/firebasejs/11.0.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.0.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBg9G0mAupLjc6b_K5MylFZWCAbHPImJTM",
  authDomain: "notificaciones-chafa.firebaseapp.com",
  projectId: "notificaciones-chafa",
  storageBucket: "notificaciones-chafa.firebasestorage.app",
  messagingSenderId: "206159828243",
  appId: "1:206159828243:web:5f0941e78d383db336b6e6"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Notificación recibida en segundo plano:', payload);
  
  const notificationTitle = payload.notification?.title || 'UTU Rocha';
  const notificationOptions = {
    body: payload.notification?.body || 'Nueva notificación',
    icon: payload.notification?.icon || './img/icono.ico',
    badge: './img/icono.ico',
    tag: 'utu-notification',
    requireInteraction: false,
    vibrate: [200, 100, 200],
    data: payload.data
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});

self.addEventListener('notificationclick', (event) => {
  console.log('[firebase-messaging-sw.js] Clic en notificación');
  event.notification.close();
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url.includes('127.0.0.1') && 'focus' in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow('/');
        }
      })
  );
});