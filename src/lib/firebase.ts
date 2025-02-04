import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBPmx81kvD_G6Zw2YjiNt8FSkrcjMOtA_Y",
  authDomain: "autowriteai816.firebaseapp.com",
  projectId: "autowriteai816",
  storageBucket: "autowriteai816.appspot.com",
  messagingSenderId: "838650099204",
  appId: "1:838650099204:web:6799d3448d8c552b79e751",
  measurementId: "G-TVE43FQQEB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
