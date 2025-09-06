
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDti4WcUTt_8CDY617qhJ2eRbHd3cGaDsU",
    authDomain: "prepwise-8b062.firebaseapp.com",
    projectId: "prepwise-8b062",
    storageBucket: "prepwise-8b062.firebasestorage.app",
    messagingSenderId: "965768191604",
    appId: "1:965768191604:web:e0d9f4c161bd4d797b3b21",
    measurementId: "G-EVFZD431QW"
};

// Initialize Firebase
const app = !getApps.length ?  initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export  const db = getFirestore(app)