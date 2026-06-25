import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "placement-tracker-e1c65.firebaseapp.com",
  projectId: "placement-tracker-e1c65",
  storageBucket: "placement-tracker-e1c65.firebasestorage.app",
  messagingSenderId: "498422493098",
  appId: "1:498422493098:web:f488a9b4072884a84ec5d3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);