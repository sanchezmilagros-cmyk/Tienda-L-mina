// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDemZgN6mLYAy6lZE8xXQm4cVmRWZUmZR4",
  authDomain: "tienda-lumina.firebaseapp.com",
  projectId: "tienda-lumina",
  storageBucket: "tienda-lumina.firebasestorage.app",
  messagingSenderId: "629764636797",
  appId: "1:629764636797:web:9267788b98bfcc2cdc3114",
  measurementId: "G-NQV0JMNQ37"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);