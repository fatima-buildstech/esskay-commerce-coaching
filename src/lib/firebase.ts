import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB2US4fFDDMc6hJfApLdGlhdU5QJ3gzEd4",
  authDomain: "esskay-commerce-coaching.firebaseapp.com",
  projectId: "esskay-commerce-coaching",
  storageBucket: "esskay-commerce-coaching.firebasestorage.app",
  messagingSenderId: "36024517996",
  appId: "1:36024517996:web:7b6755ee55e74cd5a8df49",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export default app;