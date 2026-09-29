import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBQDfKC2ErcU8qLS7bUyxkGlATPovHsyDc",
  authDomain: "esskay-commerce-coaching-d8598.firebaseapp.com",
  projectId: "esskay-commerce-coaching-d8598",
  storageBucket: "esskay-commerce-coaching-d8598.firebasestorage.app",
  messagingSenderId: "353335903468",
  appId: "1:353335903468:web:b45e24b93928be2f1bd1c9"
};

const app = initializeApp(firebaseConfig);

// Firebase Authentication
export const auth = getAuth(app);

// Cloud Firestore Database
export const db = getFirestore(app);

export default app;