import { auth, db, isFirebaseConfigured } from './config';
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

// An admin is any signed-in Firebase user who also has a document at
// admins/{uid} in Firestore. Create those documents by hand in the Firebase
// console; the security rules don't let anyone create them from the website.

async function isAdmin(user) {
  if (!user) return false;
  const snapshot = await getDoc(doc(db, 'admins', user.uid));
  return snapshot.exists();
}

// Calls back with { user, isAdmin, error } whenever the sign-in state changes.
export function onAdminAuthChange(callback) {
  if (!isFirebaseConfigured) {
    callback({ user: null, isAdmin: false, error: null });
    return () => {};
  }
  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback({ user: null, isAdmin: false, error: null });
      return;
    }
    try {
      callback({ user, isAdmin: await isAdmin(user), error: null });
    } catch (err) {
      callback({ user, isAdmin: false, error: err.message });
    }
  });
}

export async function adminSignIn(email, password) {
  if (!isFirebaseConfigured) {
    throw new Error('Firebase is not set up yet. Add your project settings to the .env file first.');
  }
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    if (!(await isAdmin(user))) {
      await signOut(auth);
      throw new Error('This account is not an admin.');
    }
    return user;
  } catch (err) {
    const code = err.code || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      throw new Error('Incorrect email or password.');
    }
    if (code === 'auth/too-many-requests') {
      throw new Error('Too many attempts. Please wait a few minutes and try again.');
    }
    throw err;
  }
}

export function adminSignOut() {
  return signOut(auth);
}
