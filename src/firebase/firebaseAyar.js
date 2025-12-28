import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDtuP2ycA2OFeE0qbbhKsh82bH3oE6FGfY",
  authDomain: "fis-depo.firebaseapp.com",
  projectId: "fis-depo",
  storageBucket: "fis-depo.firebasestorage.app",
  messagingSenderId: "7777538612",
  appId: "1:7777538612:web:789027daf44c9da38a7061"
};



const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
