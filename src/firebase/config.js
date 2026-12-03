import { initializeApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';
import { getAuth, connectAuthEmulator } from 'firebase/auth';

// Firebase project settings come from environment variables (see .env.example).
// Copy .env.example to .env and fill in the values from:
//   Firebase console → Project settings → General → Your apps → Web app → Config
const env = import.meta.env;

const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY || 'demo-api-key',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || 'demo-project.firebaseapp.com',
  projectId: env.VITE_FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || 'demo-project.appspot.com',
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '000000000000',
  appId: env.VITE_FIREBASE_APP_ID || '1:000000000000:web:demo',
};

// True only when real project settings were supplied. When false the site runs
// in "demo mode": it shows sample data and keeps form submissions in the
// browser only, so nothing is lost silently on a misconfigured live site.
export const isFirebaseConfigured = Boolean(
  env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_PROJECT_ID && env.VITE_FIREBASE_APP_ID
);

if (!isFirebaseConfigured && env.PROD) {
  console.warn('[firebase] No VITE_FIREBASE_* settings found — running in demo mode.');
}

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);

// Local testing against the Firebase emulators (`firebase emulators:start`).
// Set VITE_USE_FIREBASE_EMULATORS=true in .env.local; never in production.
if (env.DEV && env.VITE_USE_FIREBASE_EMULATORS === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  connectStorageEmulator(storage, '127.0.0.1', 9199);
  console.info('[firebase] Using local emulators');
}

export default app;
