import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyB112EU8sO8eAuJ9MyiWqvuyOP8KBQyM1o",
  authDomain: "userdeatils-2b501.firebaseapp.com",
  projectId: "userdeatils-2b501",
  storageBucket: "userdeatils-2b501.appspot.com",
  messagingSenderId: "1005710270795",
  appId: "1:1005710270795:web:e07c07c1b47b8e3da708ce",
  measurementId: "G-YBGWTTQPTP"
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);
export const analytics = getAnalytics(firebaseApp);
