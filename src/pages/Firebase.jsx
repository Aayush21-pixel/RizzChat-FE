// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA2YnzBWSIkzqu5ok877vue5KYTQjH5CeQ",
  authDomain: "auth-2108.firebaseapp.com",
  projectId: "auth-2108",
  storageBucket: "auth-2108.firebasestorage.app",
  messagingSenderId: "129877441828",
  appId: "1:129877441828:web:de3af383d943b9b14707b1",
  measurementId: "G-6BMGYWGST0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;