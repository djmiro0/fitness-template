import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "TVOJ_API_KEY",
    authDomain: "TVOJ_PROJECT.firebaseapp.com",
    projectId: "TVOJ_PROJECT_ID",
    storageBucket: "TVOJ_PROJECT.appspot.com",
    messagingSenderId: "ID",
    appId: "APP_ID"
};

// Inicijalizacija (sprečava dupliranje u Next.js-u)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const auth = getAuth(app);