/**
 * Firebase-Ready Adapter Configuration
 * ------------------------------------
 * Currently runs 100% client-side with zero setup using localStorage.
 * To upgrade to live Firebase Auth & Firestore (free Spark plan):
 *   1. `npm install firebase`
 *   2. Fill in your Firebase project config below & set `USE_FIREBASE = true`
 *   3. Wire the adapter functions in `useAuth.js` and `useNotesStore.js`.
 */

export const USE_FIREBASE = false;

export const firebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || '',
};

export const ADMIN_PIN = '2028';
