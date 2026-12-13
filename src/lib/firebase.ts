import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// Import the functions you need from the SDKs you need
const firebaseConfig = {
  apiKey: "AIzaSyCKEL51eYWqlyFHkHYWD5Yc-LrHx1y9wsU",
  authDomain: "get-from-farmer.firebaseapp.com",
  projectId: "get-from-farmer",
  storageBucket: "get-from-farmer.firebasestorage.app",
  messagingSenderId: "618055831659",
  appId: "1:618055831659:web:f4a130da54bfeeb9c1612e",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);