import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBz_kfy4iFNqQz9D-q2UGnNS5wWGAgjmmU",
  authDomain: "tripio-ec9da.firebaseapp.com",
  projectId: "tripio-ec9da",
  messagingSenderId: "640793324387",
  appId: "1:640793324387:web:75408c8803551fa27f8156",
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const requestPermissionAndToken = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

      const token = await getToken(messaging, {
        vapidKey: "BHSH55UzUJH9aPdUgkFWTCJ8ry1P6y_LZLAXGcvjn-FtjOmL3LgvF_dhtivLBxbEOiBSOUXlT6HPFadeBP_2C6I",
        serviceWorkerRegistration: registration,
      });

      console.log("FCM Token:", token);
      return token;
    } else {
      console.warn("Permission not granted.");
    }
  } catch (err) {
    console.error("Token error:", err);
  }
};

export const onMessageListener = (callback) => {
  onMessage(messaging, (payload) => {
    callback(payload);
  });
};
