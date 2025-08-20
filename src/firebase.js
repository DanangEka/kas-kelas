// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCIp9M9ZIaZQzJCOws8q02WLv3LSSvChMA",
  authDomain: "kas-kelas-3c76c.firebaseapp.com",
  projectId: "kas-kelas-3c76c",
  storageBucket: "kas-kelas-3c76c.firebasestorage.app",
  messagingSenderId: "151432734429",
  appId: "1:151432734429:web:995dfcb1e19b7a12f59d34",
  measurementId: "G-7M8RWM8QG7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ Tambahkan Firestore
export const db = getFirestore(app);
