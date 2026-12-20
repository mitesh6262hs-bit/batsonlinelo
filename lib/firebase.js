import { initializeApp, getApps, getApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBsonoldAuLkMrfY3kyb_R-8rmot_-kZ7w",
  authDomain: "mujjaludex.firebaseapp.com",
  databaseURL: "https://mujjaludex-default-rtdb.firebaseio.com",
  projectId: "mujjaludex",
  storageBucket: "mujjaludex.firebasestorage.app",
  messagingSenderId: "338435006224",
  appId: "1:338435006224:web:44f7ebcb06285fc474cf95"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getDatabase(app);
