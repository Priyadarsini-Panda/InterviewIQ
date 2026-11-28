

import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-dc94a.firebaseapp.com",
  projectId: "interviewiq-dc94a",
  storageBucket: "interviewiq-dc94a.firebasestorage.app",
  messagingSenderId: "241883752608",
  appId: "1:241883752608:web:fa757284a30f7fd54f01c5"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth, provider}