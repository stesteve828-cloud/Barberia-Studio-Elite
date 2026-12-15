// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAmkiJ6TdisJeFe33x6z0lueqPN1rUqiOw",
  authDomain: "barberia-studio-elite.firebaseapp.com",
  projectId: "barberia-studio-elite",
  storageBucket: "barberia-studio-elite.firebasestorage.app",
  messagingSenderId: "751078538784",
  appId: "1:751078538784:web:167ea05a4511e579310645"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

// Mantiene la sesión activa en la PWA aunque cierres o recargues
setPersistence(auth, browserLocalPersistence).catch((err) => {
  console.error("Error configurando persistencia de sesión:", err);
});