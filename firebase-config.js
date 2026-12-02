
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDemZgN6mLYAy6lZE8xXQm4cVmRWZUmZR4",
    authDomain: "tienda-lumina.firebaseapp.com",
    projectId: "tienda-lumina",
    storageBucket: "tienda-lumina.firebasestorage.app",
    messagingSenderId: "629764636797",
    appId: "1:629764636797:web:9267788b98bfcc2cdc3114",
    measurementId: "G-NQV0JMNQ37"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
