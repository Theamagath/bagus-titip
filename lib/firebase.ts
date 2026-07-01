import { initializeApp, getApps } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDJBl89wBlrLwvsQPQNyYH4KHvYVegcw8M",
  authDomain: "tomat-iot.firebaseapp.com",
  databaseURL: "https://tomat-iot-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tomat-iot",
  storageBucket: "tomat-iot.firebasestorage.app",
  messagingSenderId: "445778516535",
  appId: "1:445778516535:web:6169efb689dc0be5f2bdb2",
};

const app = getApps().length
  ? getApps()[0]
  : initializeApp(firebaseConfig);

export const db = getDatabase(app);