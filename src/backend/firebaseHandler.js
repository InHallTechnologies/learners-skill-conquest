import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { get, getDatabase } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyBFxFXixlq_U9LCl2vUPoSc0dlDwkz4P6Q",
    authDomain: "learners-skill-conquest.firebaseapp.com",
    databaseURL: "https://learners-skill-conquest-default-rtdb.firebaseio.com",
    projectId: "learners-skill-conquest",
    storageBucket: "learners-skill-conquest.firebasestorage.app",
    messagingSenderId: "180104061262",
    appId: "1:180104061262:web:a02a81f0397683f9affe1f",
    measurementId: "G-5GSEVD791T"
};

const app = initializeApp(firebaseConfig);
export const firebaseDatabase = getDatabase(app);
