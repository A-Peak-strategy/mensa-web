"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { User } from "firebase/auth";
import {
  subscribeAuth,
  signInWithEmail,
  signInWithGoogle,
  signUpWithEmail,
  sendPasswordReset,
  logoutUser,
  deleteAccount,
} from "@/lib/firebase";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, fullname?: string) => Promise<{ success: boolean; error?: string }>;
  signInGoogle: () => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<{ success: boolean; error?: string }>;
  deleteUserAccount: () => Promise<{ success: boolean; error?: string }>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeAuth((u) => {
      setUser(u);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const value: AuthContextValue = {
    user,
    loading,
    signIn: async (email, password) => {
      const r = await signInWithEmail(email, password);
      return { success: r.success, error: r.error };
    },
    signUp: async (email, password, fullname) => {
      const r = await signUpWithEmail(email, password, fullname);
      return { success: !!r.user, error: r.error };
    },
    signInGoogle: async () => {
      const r = await signInWithGoogle();
      return { success: r.success, error: r.error };
    },
    resetPassword: async (email) => {
      const r = await sendPasswordReset(email);
      return { success: r.success, error: r.error };
    },
    logout: async () => {
      const r = await logoutUser();
      return { success: r.success, error: r.error };
    },
    deleteUserAccount: async () => {
      const r = await deleteAccount();
      return { success: r.success, error: r.error };
    },
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
