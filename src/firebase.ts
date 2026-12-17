
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  initializeAuth,
  getAuth,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

// @ts-expect-error Firebase React Native persistence export is missing from public TypeScript declarations.
import { getReactNativePersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBBGujOQqmMI-uc0r9OxELSO3Ad0jfAovI",
  authDomain: "califncowater.firebaseapp.com",
  projectId: "califncowater",
  storageBucket: "califncowater.firebasestorage.app",
  messagingSenderId: "571280036967",
  appId: "1:571280036967:web:7d7892eeb41b44717130c2",
  measurementId: "G-CH6QM8X0WC",
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

export const db = getFirestore(app);

export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();
