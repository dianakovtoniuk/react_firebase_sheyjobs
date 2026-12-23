import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA934mCTf8PoOb6fr_4ey81vxswJEutrKo",
  authDomain: "job-board-demo-f4cc7.firebaseapp.com",
  projectId: "job-board-demo-f4cc7",
  storageBucket: "job-board-demo-f4cc7.firebasestorage.app",
  messagingSenderId: "194677632713",
  appId: "1:194677632713:web:5cadc36445257aa6cda718",
};

export const app = initializeApp(firebaseConfig);
export const fireDB = getFirestore(app);