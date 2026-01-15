// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDw-lVkekJy2wCAFDCql0Z992gMxh0QKoM",
  authDomain: "bishal-97917.firebaseapp.com",
  databaseURL: "https://bishal-97917-default-rtdb.firebaseio.com",
  projectId: "bishal-97917",
  storageBucket: "bishal-97917.firebasestorage.app",
  messagingSenderId: "431941420144",
  appId: "1:431941420144:web:f52c480ae8db355f95e0b5",
  measurementId: "G-CG3V108GEL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };