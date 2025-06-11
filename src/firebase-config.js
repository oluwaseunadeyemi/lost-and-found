// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBKDFCVGB9x-x20X_I_sNg1ClGR2uuxShk",
  authDomain: "lostandfoundwebapp-2cc7b.firebaseapp.com",
  projectId: "lostandfoundwebapp-2cc7b",
  storageBucket: "lostandfoundwebapp-2cc7b.firebasestorage.app",
  messagingSenderId: "952445356216",
  appId: "1:952445356216:web:d5c6bcb36479615a368c4d",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
