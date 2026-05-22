import { initializeApp } from "firebase/app";

import {
  getAuth,
  GoogleAuthProvider
} from "firebase/auth";

import {
  getFirestore
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBT5Pop8HRVChHA36ESWR69mrAMMK7_4uU",
  authDomain: "ominra-community.firebaseapp.com",
  projectId: "ominra-community",
  storageBucket: "ominra-community.firebasestorage.app",
  messagingSenderId: "1088483317310",
  appId: "1:1088483317310:web:2302fb7b70b9000b89e36f",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();

export const db = getFirestore(app);