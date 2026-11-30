import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Sustituye estos valores con los de tu consola de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyBv_9QTA5ecTcYlVfMub7dsTZDO_h2vgCM",
    authDomain: "gestionhoteles-f5a94.firebaseapp.com",
    projectId: "gestionhoteles-f5a94",
    storageBucket: "gestionhoteles-f5a94.firebasestorage.app",
    messagingSenderId: "435324586752",
    appId: "1:435324586752:web:c29276b5c767fb26bb81e5"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);