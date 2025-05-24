// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHQTxsP-cXm5sJJLMvHQLlNAzJDQSaqIQ",
  authDomain: "hobby-hub-app.firebaseapp.com",
  projectId: "hobby-hub-app",
  storageBucket: "hobby-hub-app.firebasestorage.app",
  messagingSenderId: "527102206857",
  appId: "1:527102206857:web:de15775491692e7e473758"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
