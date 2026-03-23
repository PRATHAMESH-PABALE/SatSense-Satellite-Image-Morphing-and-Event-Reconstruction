import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC6cdC-b6eHS20Fb-F_l37BIS55E4SftOM",
  authDomain: "satsense-64ddb.firebaseapp.com",
  projectId: "satsense-64ddb",
  storageBucket: "satsense-64ddb.firebasestorage.app",
  messagingSenderId: "489392240348",
  appId: "1:489392240348:web:d5d6ccb5e8b3d4971ae619"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
