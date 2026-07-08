// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore } from "firebase/firestore"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBWfyKugomR8JYnPzjqJ9ybNayaHGr3ggI",
  authDomain: "horla-producciones-01.firebaseapp.com",
  projectId: "horla-producciones-01",
  storageBucket: "horla-producciones-01.firebasestorage.app",
  messagingSenderId: "492631650756",
  appId: "1:492631650756:web:3b39e87db7c16aaeec3491"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app) 