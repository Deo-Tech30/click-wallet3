// Firebase core setup
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaTrEmO1Js8LNjODI5V6nP6aWjAWdMmNg",
  authDomain: "clic-wallet3.firebaseapp.com",
  projectId: "clic-wallet3",
  storageBucket: "clic-wallet3.firebasestorage.app",
  messagingSenderId: "410733892223",
  appId: "1:410733892223:web:88c1ad90db63a4bf95654a"
};

// Initialize app
const app = initializeApp(firebaseConfig);

// Initialize services
const db = getFirestore(app);
const auth = getAuth(app);

// Export cleanly
export { db, auth };
export default app;