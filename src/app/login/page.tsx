"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/auth-context";

type Tab = "login" | "signup" | "forgot";

// Diamond icon component
function DiamondIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 9L12 22L22 9L12 2Z" />
      <path d="M2 9H22" />
      <path d="M12 2L8 9L12 22L16 9L12 2Z" />
    </svg>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";
  const { signIn, signUp, signInGoogle, resetPassword } = useAuth();

  const [tab, setTab] = useState<Tab>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullname, setFullname] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Email and password are required.");
      return;
    }
    setLoading(true);
    const { success, error } = await signIn(email.trim(), password);
    setLoading(false);
    if (success) {
      toast.success("Welcome back!");
      router.push(redirect);
    } else {
      toast.error(error || "Login failed.");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname.trim()) {
      toast.error("Name is required.");
      return;
    }
    if (!email.trim() || !password) {
      toast.error("Email and password are required.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    setLoading(true);
    const { success, error } = await signUp(email.trim(), password, fullname.trim());
    setLoading(false);
    if (success) {
      toast.success("Account created! You can now log in.");
      setTab("login");
      setPassword("");
      setConfirmPassword("");
    } else {
      toast.error(error || "Signup failed.");
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter your email.");
      return;
    }
    setLoading(true);
    const { success, error } = await resetPassword(email.trim());
    setLoading(false);
    if (success) {
      toast.success("Check your inbox for reset instructions.");
      setTab("login");
    } else {
      toast.error(error || "Failed to send reset email.");
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    const { success, error } = await signInGoogle();
    setLoading(false);
    if (success) {
      toast.success("Signed in with Google!");
      router.push(redirect);
    } else {
      toast.error(error || "Google sign-in failed.");
    }
  };

  const inputClasses = "w-full px-5 py-4 rounded-xl bg-white border border-luxury-tan/20 text-luxury-primary placeholder:text-luxury-neutral-muted focus:outline-none focus:border-luxury-tan focus:ring-2 focus:ring-luxury-tan/20 transition-all";

  return (
    <div className="min-h-screen flex items-center justify-center bg-luxury-primary px-4 py-20">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/img/bg.jpg')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-luxury-primary via-luxury-primary/95 to-luxury-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(215,191,164,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(148,79,28,0.1),transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="rounded-2xl bg-luxury-neutral-warm shadow-2xl overflow-hidden ring-1 ring-luxury-tan/10">
          {/* Gold corners */}
          <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-luxury-tan/30 rounded-tl-2xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-luxury-tan/30 rounded-tr-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-luxury-tan/30 rounded-bl-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-luxury-tan/30 rounded-br-2xl pointer-events-none" />

          <div className="p-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-luxury-neutral-muted hover:text-luxury-tan transition-colors mb-6"
            >
              ← Back to Home
            </Link>

            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-6 h-px bg-luxury-tan" />
                <DiamondIcon className="w-3 h-3 text-luxury-tan" />
                <span className="w-6 h-px bg-luxury-tan" />
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-luxury-primary">
                {tab === "login" && "Welcome Back"}
                {tab === "signup" && "Create Account"}
                {tab === "forgot" && "Reset Password"}
              </h1>
              <p className="text-luxury-neutral-muted text-sm mt-2">
                {tab === "login" && "Sign in to continue to Mensa Eatery"}
                {tab === "signup" && "Join us for a premium experience"}
                {tab === "forgot" && "We'll send you reset instructions"}
              </p>
            </div>

            {tab === "login" && (
              <>
                <form onSubmit={handleLogin} className="space-y-4">
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <div className="text-right">
                    <button
                      type="button"
                      onClick={() => setTab("forgot")}
                      className="text-sm text-luxury-tan hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl overflow-hidden transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10 text-luxury-primary font-semibold">
                      {loading ? "Signing in..." : "Sign In"}
                    </span>
                  </button>
                </form>

                <div className="flex items-center gap-4 my-6">
                  <div className="flex-1 h-px bg-luxury-tan/20" />
                  <span className="text-luxury-neutral-muted text-sm">or</span>
                  <div className="flex-1 h-px bg-luxury-tan/20" />
                </div>

                <button
                  type="button"
                  onClick={handleGoogle}
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl border border-luxury-tan/20 bg-white hover:border-luxury-tan/40 transition-all disabled:opacity-50"
                >
                  <Image src="/img/google-icon.png" alt="" width={20} height={20} />
                  <span className="text-luxury-primary font-medium">Continue with Google</span>
                </button>

                <p className="mt-6 text-center text-luxury-neutral-muted text-sm">
                  Don&apos;t have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setTab("signup")}
                    className="text-luxury-tan hover:underline font-medium"
                  >
                    Sign up
                  </button>
                </p>
              </>
            )}

            {tab === "signup" && (
              <>
                <form onSubmit={handleSignup} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={fullname}
                    onChange={(e) => setFullname(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Create Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl overflow-hidden transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10 text-luxury-primary font-semibold">
                      {loading ? "Creating account..." : "Create Account"}
                    </span>
                  </button>
                </form>
                <p className="mt-6 text-center text-luxury-neutral-muted text-sm">
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => setTab("login")}
                    className="text-luxury-tan hover:underline font-medium"
                  >
                    Sign in
                  </button>
                </p>
              </>
            )}

            {tab === "forgot" && (
              <>
                <form onSubmit={handleForgot} className="space-y-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClasses}
                    required
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex items-center justify-center gap-2 py-4 rounded-xl overflow-hidden transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-luxury-tan via-amber-500 to-luxury-accent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                    <span className="relative z-10 text-luxury-primary font-semibold">
                      {loading ? "Sending..." : "Send Reset Link"}
                    </span>
                  </button>
                </form>
                <p className="mt-6 text-center text-luxury-neutral-muted text-sm">
                  Remember your password?{" "}
                  <button
                    type="button"
                    onClick={() => setTab("login")}
                    className="text-luxury-tan hover:underline font-medium"
                  >
                    Sign in
                  </button>
                </p>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-luxury-primary flex items-center justify-center">
        <div className="animate-pulse text-luxury-tan">Loading...</div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
