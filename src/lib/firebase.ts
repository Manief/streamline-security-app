// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-4388205992-97be0",
  "appId": "1:493169892418:web:58f713319a9a49a96121db",
  "storageBucket": "studio-4388205992-97be0.firebasestorage.app",
  "apiKey": "AIzaSyD48vyp48z9_TyohLvkzB4OSi5uHPpnoGA",
  "authDomain": "studio-4388205992-97be0.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "493169892418"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { app, db, analytics };
