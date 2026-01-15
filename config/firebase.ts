import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyChMrvYI7Xb0cZgCMBTslEMjhoUN_IDXLk",
  authDomain: "fir-app-3224e.firebaseapp.com",
  projectId: "fir-app-3224e",
  storageBucket: "fir-app-3224e.firebasestorage.app",
  messagingSenderId: "672164419730",
  appId: "1:672164419730:web:54940e3d7e5875236a2e4b",
  measurementId: "G-LY8XJ2RDDC",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
