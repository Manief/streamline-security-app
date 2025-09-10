// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyByqB1D9tC-mkAJBLITOlqfZKVV8nmtwcI",
  authDomain: "digitize-security-solutions.firebaseapp.com",
  projectId: "digitize-security-solutions",
  storageBucket: "digitize-security-solutions.firebasestorage.app",
  messagingSenderId: "1054662044478",
  appId: "1:1054662044478:web:1f3bd46d1e2ba8b88dda6f",
  measurementId: "G-PNFK1D57XW"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, db, analytics };
