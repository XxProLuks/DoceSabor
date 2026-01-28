import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAD9Su2ZQs5IwbhDWn2rPQs_x0UFBJMjoM",
    authDomain: "docesabor-422c0.firebaseapp.com",
    projectId: "docesabor-422c0",
    storageBucket: "docesabor-422c0.firebasestorage.app",
    messagingSenderId: "486114342572",
    appId: "1:486114342572:web:023a7ee121ab5966c75109",
    measurementId: "G-36F8YWEG03"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
