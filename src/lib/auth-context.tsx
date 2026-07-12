"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
  onAuthStateChanged,
  signInAnonymously,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  linkWithCredential,
  linkWithPopup,
  EmailAuthProvider,
  signOut,
  updateProfile,
  type User,
  type UserCredential,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, googleProvider } from "@/lib/firebase";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  isAnonymous: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string, referralCode?: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function generateReferralCode(name: string) {
  const base = name.split(" ")[0]?.toUpperCase().replace(/[^A-Z]/g, "") || "USER";
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `${base}-${suffix}`;
}

async function ensureUserDoc(user: User, extra?: { referredBy?: string }) {
  const ref = doc(db, "users", user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName ?? "",
      email: user.email ?? "",
      referralCode: generateReferralCode(user.displayName ?? user.email ?? "user"),
      referredBy: extra?.referredBy ?? null,
      referralsJoined: 0,
      createdAt: serverTimestamp(),
    });
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        // Guest checkout still needs a stable uid so orders can be created
        // and read back (e.g. to resume the setup stepper) under Firestore
        // security rules — sign in anonymously behind the scenes.
        try {
          await signInAnonymously(auth);
        } catch {
          setLoading(false);
        }
        return; // onAuthStateChanged fires again once the anonymous user is ready
      }

      setUser(firebaseUser);
      try {
        const adminSnap = await getDoc(doc(db, "admins", firebaseUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  }, []);

  const signUp = useCallback(async (name: string, email: string, password: string, referralCode?: string) => {
    // If they've been browsing as a guest (silent anonymous session), link the
    // new credential to that same uid instead of creating a separate account —
    // otherwise any order/download created while anonymous becomes orphaned
    // under a uid the user can no longer sign back into.
    const current = auth.currentUser;
    let cred: UserCredential;
    if (current?.isAnonymous) {
      try {
        cred = await linkWithCredential(current, EmailAuthProvider.credential(email, password));
      } catch (err) {
        const code = (err as { code?: string }).code;
        if (code === "auth/email-already-in-use" || code === "auth/credential-already-in-use") {
          cred = await createUserWithEmailAndPassword(auth, email, password);
        } else {
          throw err;
        }
      }
    } else {
      cred = await createUserWithEmailAndPassword(auth, email, password);
    }
    await updateProfile(cred.user, { displayName: name });
    await ensureUserDoc(cred.user, { referredBy: referralCode || undefined });
  }, []);

  const signInWithGoogle = useCallback(async () => {
    const current = auth.currentUser;
    let cred: UserCredential;
    if (current?.isAnonymous) {
      try {
        cred = await linkWithPopup(current, googleProvider);
      } catch (err) {
        const code = (err as { code?: string }).code;
        if (code === "auth/credential-already-in-use") {
          cred = await signInWithPopup(auth, googleProvider);
        } else {
          throw err;
        }
      }
    } else {
      cred = await signInWithPopup(auth, googleProvider);
    }
    await ensureUserDoc(cred.user);
  }, []);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        isAnonymous: user?.isAnonymous ?? false,
        signIn,
        signUp,
        signInWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
