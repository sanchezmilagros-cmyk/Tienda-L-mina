
const firebaseConfig = {
    apiKey: "AIzaSyDemZgN6mLYAy6lZE8xXQm4cVmRWZUmZR4",
    authDomain: "tienda-lumina.firebaseapp.com",
    projectId: "tienda-lumina",
    storageBucket: "tienda-lumina.firebasestorage.app",
    messagingSenderId: "629764636797",
    appId: "1:629764636797:web:9267788b98bfcc2cdc3114",
    measurementId: "G-NQV0JMNQ37"
};

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Conectar con Firestore
window.db = firebase.firestore();
