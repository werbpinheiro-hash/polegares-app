import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCG31uTr4edhXXiTaaSkQhttBGFuBXvIv4",
  authDomain: "polegares.firebaseapp.com",
  projectId: "polegares",
  storageBucket: "polegares.firebasestorage.app",
  messagingSenderId: "2137279613",
  appId: "1:2137279613:web:5396588882bf6c3508f514"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
