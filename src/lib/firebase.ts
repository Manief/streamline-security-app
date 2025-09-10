// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByqB1D9tC-mkAJBLITOlqfZKVV8nmtwcI",
  authDomain: "digitize-security-solutions.firebaseapp.com",
  projectId: "digitize-security-solutions",
  storageBucket: "digitize-security-solutions.appspot.com",
  messagingSenderId: "1054662044478",
  appId: "1:1054662044478:web:2733fbd9e1824d748dda6f",
  measurementId: "G-JNR49R3GZF"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, analytics };
