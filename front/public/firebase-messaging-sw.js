importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBz_kfy4iFNqQz9D-q2UGnNS5wWGAgjmmU",
  authDomain: "tripio-ec9da.firebaseapp.com",
  projectId: "tripio-ec9da",
  messagingSenderId: "640793324387",
  appId: "1:640793324387:web:75408c8803551fa27f8156",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/logo192.png'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
