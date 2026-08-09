import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import firebaseAppletConfig from '../firebase-applet-config.json';

// Use provisioned firebase applet config if available, or fallback to user provided project freelancing-54747
const firebaseConfig = {
  apiKey: firebaseAppletConfig?.apiKey || import.meta.env.VITE_FIREBASE_API_KEY || "YOUR_API_KEY",
  authDomain: firebaseAppletConfig?.authDomain || "freelancing-54747.firebaseapp.com",
  projectId: firebaseAppletConfig?.projectId || "freelancing-54747",
  storageBucket: firebaseAppletConfig?.storageBucket || "freelancing-54747.firebasestorage.app",
  messagingSenderId: firebaseAppletConfig?.messagingSenderId || "529134820081",
  appId: firebaseAppletConfig?.appId || import.meta.env.VITE_FIREBASE_APP_ID || "YOUR_APP_ID"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const databaseId = firebaseAppletConfig?.firestoreDatabaseId;
export const db = databaseId ? getFirestore(app, databaseId) : getFirestore(app);
export default app;
