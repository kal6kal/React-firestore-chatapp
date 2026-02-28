// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth ,GoogleAuthProvider} from "firebase/auth";
import {getFirestore} from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvP15awrxJjVPj9TjuRtsgJud3F95BVZU",
  authDomain: "react-4f889.firebaseapp.com",
  projectId: "react-4f889",
  storageBucket: "react-4f889.firebasestorage.app",
  messagingSenderId: "120193257603",
  appId: "1:120193257603:web:f860b2823b07aa3d0d0bb6",
  measurementId: "G-VRYELX2DRY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export {auth,provider}