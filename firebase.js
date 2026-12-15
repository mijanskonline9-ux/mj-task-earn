
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_oyM5DvmlcMFcnOv4MFh_TI3PdIDht1w",
  authDomain: "mj-task-earn.firebaseapp.com",
  projectId: "mj-task-earn",
  storageBucket: "mj-task-earn.firebasestorage.app",
  messagingSenderId: "810876323402",
  appId: "1:810876323402:web:180e9d3939251d18f488b3",
  measurementId: "G-R0NLLRT18J"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
