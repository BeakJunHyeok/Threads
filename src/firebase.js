import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDhoqrTNyxEE68WCWDnoLY2UIB2MwA9fSc",
  authDomain: "threadssns-efdea.firebaseapp.com",
  projectId: "threadssns-efdea",
  storageBucket: "threadssns-efdea.firebasestorage.app",
  messagingSenderId: "588201932899",
  appId: "1:588201932899:web:88cc2814f5ee0a28d0e056",
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const storage = getStorage(app);

export const db = getFirestore(app);
