import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAT4Z0Rx1klTbAK6-fxKOgGVeGp9Samm8U",
  authDomain: "safeher-app-ae79b.firebaseapp.com",
  projectId: "safeher-app-ae79b",
  storageBucket: "safeher-app-ae79b.firebasestorage.app",
  messagingSenderId: "644546940600",
  appId: "1:644546940600:web:eb91e9207132bfc9e22e4d",
  measurementId: "G-Z57Z2TEYMY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore
export const db = getFirestore(app);