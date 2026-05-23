import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDge3pmUgq6E72fvBh8ER9vCbZG5lOBE5Q",
  authDomain: "acadboost-7a517.firebaseapp.com",
  projectId: "acadboost-7a517",
  storageBucket: "acadboost-7a517.firebasestorage.app",
  messagingSenderId: "653745920023",
  appId: "1:653745920023:web:89eb71a3a715596489e452",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);