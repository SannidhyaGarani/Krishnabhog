// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
 apiKey: "AIzaSyDTiSrV6dur-qrHhjnClr-7NRcLkozLUtM",
  authDomain: "krishnabhog-410d6.firebaseapp.com",
  projectId: "krishnabhog-410d6",
  storageBucket: "krishnabhog-410d6.firebasestorage.app",
  messagingSenderId: "1039797524854",
  appId: "1:1039797524854:web:f40bfc2fa2cb72d2bb0257",
  measurementId: "G-LERZ8S06Y2"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
