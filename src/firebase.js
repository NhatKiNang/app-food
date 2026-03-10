import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCqzF4NjOQw744P7flosUpyRtXXR-gYrAY",
  authDomain: "danang-food-app.firebaseapp.com",
  projectId: "danang-food-app",
  storageBucket: "danang-food-app.firebasestorage.app",
  messagingSenderId: "760360429974",
  appId: "1:760360429974:web:5ca12dd8537a8ff4c855b7",
  measurementId: "G-S03YFS72C9",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
