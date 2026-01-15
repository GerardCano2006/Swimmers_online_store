import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKXr4KaIWUx8T8Gq75KwMk5AjQO7HYTSw",
  authDomain: "swimmer-ecommerce.firebaseapp.com",
  projectId: "swimmer-ecommerce",
  storageBucket: "swimmer-ecommerce.firebasestorage.app",
  messagingSenderId: "950579204194",
  appId: "1:950579204194:web:8f77a2800891aacdcf813b",
  measurementId: "G-EN51XGC7YH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);