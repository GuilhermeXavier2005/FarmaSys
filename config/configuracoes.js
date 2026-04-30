// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
//import { getAnalytics } from "firebase/analytics";
import firebase from "firebase"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAphFPUYc-8yE6zeLUZZSKu09b7ySz_FOo",
  authDomain: "farmasysbd.firebaseapp.com",
  databaseURL: "https://farmasysbd-default-rtdb.firebaseio.com",
  projectId: "farmasysbd",
  storageBucket: "farmasysbd.firebasestorage.app",
  messagingSenderId: "189108228737",
  appId: "1:189108228737:web:51b924b7ece1856ebef380",
  measurementId: "G-1RCVJEMFE4"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;

// Initialize Firebase
//const app = initializeApp(firebaseConfig);
//const analytics = getAnalytics(app);