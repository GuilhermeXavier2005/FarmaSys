// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import firebase from 'firebase';
import 'firebase/database';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDZWgNWS122I1lLnPk0LjXKObqWjCUu5DQ",
  authDomain: "farmasystemsbd-ba109.firebaseapp.com",
  databaseURL: "https://farmasystemsbd-ba109-default-rtdb.firebaseio.com",
  projectId: "farmasystemsbd-ba109",
  storageBucket: "farmasystemsbd-ba109.firebasestorage.app",
  messagingSenderId: "659393949094",
  appId: "1:659393949094:web:a9614a0562795f44027367"
};

if(!firebase.apps.length){
  firebase.initializeApp(firebaseConfig);
}

export default firebase;