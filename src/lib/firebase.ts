import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  type Auth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  deleteUser,
  onAuthStateChanged,
  type User,
  type UserCredential,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  databaseURL: process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL,
};

function validateFirebaseConfig() {
  const missingKeys = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key);

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing Firebase environment variables: ${missingKeys.join(", ")}`
    );
  }
}

function getApp(): FirebaseApp {
  validateFirebaseConfig();
  if (getApps().length) return getApps()[0] as FirebaseApp;
  return initializeApp(firebaseConfig);
}

let auth: Auth;

export function getFirebaseAuth(): Auth {
  if (typeof window === "undefined") {
    throw new Error("Firebase auth can only be used on the client.");
  }
  if (!auth) {
    getApp();
    auth = getAuth();
  }
  return auth;
}

export const googleProvider = new GoogleAuthProvider();

export async function signUpWithEmail(
  email: string,
  password: string,
  _fullname?: string
): Promise<{ user?: UserCredential; success?: boolean; error?: string }> {
  const a = getFirebaseAuth();
  try {
    const userCred = await createUserWithEmailAndPassword(a, email, password);
    return { user: userCred };
  } catch (e: unknown) {
    const err = e as { code?: string };
    let msg = "Signup failed. Please try again.";
    if (err.code === "auth/email-already-in-use") msg = "This email is already registered.";
    else if (err.code === "auth/invalid-email") msg = "Please enter a valid email address.";
    else if (err.code === "auth/weak-password") msg = "Password must be at least 6 characters.";
    return { success: false, error: msg };
  }
}

export async function signInWithEmail(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const a = getFirebaseAuth();
  try {
    const userCred = await signInWithEmailAndPassword(a, email, password);
    return { success: true, user: userCred.user };
  } catch (e: unknown) {
    const err = e as { code?: string };
    let msg = "Please try again.";
    if (err.code === "auth/user-not-found") msg = "No account found with this email.";
    else if (err.code === "auth/wrong-password") msg = "Incorrect password.";
    else if (err.code === "auth/invalid-credential") msg = "Invalid email or password.";
    else if (err.code === "auth/invalid-email") msg = "Please enter a valid email.";
    else if (err.code === "auth/too-many-requests") msg = "Too many attempts. Try again later.";
    return { success: false, error: msg };
  }
}

export async function sendPasswordReset(
  email: string
): Promise<{ success: boolean; error?: string }> {
  const a = getFirebaseAuth();
  try {
    await sendPasswordResetEmail(a, email);
    return { success: true };
  } catch (e: unknown) {
    const err = e as { code?: string };
    let msg = "Failed to send reset email.";
    if (err.code === "auth/user-not-found") msg = "No account found with this email.";
    else if (err.code === "auth/invalid-email") msg = "Invalid email format.";
    return { success: false, error: msg };
  }
}

export async function signInWithGoogle(): Promise<{
  success: boolean;
  user?: User;
  error?: string;
}> {
  const a = getFirebaseAuth();
  try {
    const res = await signInWithPopup(a, googleProvider);
    return { success: true, user: res.user };
  } catch (e: unknown) {
    const err = e as { code?: string };
    let msg = "Google sign-in failed.";
    if (err.code === "auth/popup-closed-by-user") msg = "Sign-in was canceled.";
    else if (err.code === "auth/popup-blocked") msg = "Popup blocked. Please allow popups.";
    return { success: false, error: msg };
  }
}

export async function logoutUser(): Promise<{ success: boolean; error?: string }> {
  const a = getFirebaseAuth();
  try {
    await signOut(a);
    return { success: true };
  } catch {
    return { success: false, error: "Logout failed." };
  }
}

export async function deleteAccount(): Promise<{ success: boolean; error?: string }> {
  const a = getFirebaseAuth();
  const user = a.currentUser;
  if (!user) return { success: false, error: "No user signed in." };
  try {
    await deleteUser(user);
    return { success: true };
  } catch (e: unknown) {
    const err = e as { code?: string };
    const msg =
      err.code === "auth/requires-recent-login"
        ? "Please log in again before deleting your account."
        : "Failed to delete account.";
    return { success: false, error: msg };
  }
}

export function subscribeAuth(cb: (user: User | null) => void): () => void {
  const a = getFirebaseAuth();
  return onAuthStateChanged(a, cb);
}