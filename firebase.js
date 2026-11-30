
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDwRDyiZM0YhaMpmotviDHlpuHZxNvQps4",
  authDomain: "vcc-championship.firebaseapp.com",
  projectId: "vcc-championship",
  storageBucket: "vcc-championship.firebasestorage.app",
  messagingSenderId: "742248323667",
  appId: "1:742248323667:web:54f92c16f306e19a39c4a6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
