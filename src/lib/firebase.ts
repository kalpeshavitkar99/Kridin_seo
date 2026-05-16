// lib/firebase.ts
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBtKmREiCtR1hCil2LbtGDvZxWxsqArmi8",
  authDomain: "kridin-1b3e9.firebaseapp.com",
  projectId: "kridin-1b3e9",
  storageBucket: "kridin-1b3e9.firebasestorage.app",
  messagingSenderId: "152546978272",
  appId: "1:152546978272:web:584979f281462d7aaee385",
  measurementId: "G-S96Q6HBXPX"
};

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const auth = getAuth(app)
const storage = getStorage(app)

// Export the initialized services
export { db, auth, storage,firebaseConfig }
