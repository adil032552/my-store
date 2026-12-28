"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/lib/toast-context";

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {open ? (
        <>
          <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 5.2A10.9 10.9 0 0 1 12 5c6.4 0 10 7 10 7a18.4 18.4 0 0 1-2.2 3.2" />
          <path d="M6.6 6.2C3.7 7.6 2 12 2 12s3.6 7 10 7a10.8 10.8 0 0 0 4.4-.9" />
        </>
      )}
    </svg>
  );
}

export default function AuthPage() {
  const router = useRouter();
  const { login, signup, user, logout } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<"name" | "email" | "password" | "confirm", string>>>({});
  const [loading, setLoading] = useState(false);
  const [resendSent, setResendSent] = useState(false);

  const validate = (isSignup: boolean) => {
    const next: Partial<Record<"name" | "email" | "password" | "confirm", string>> = {};
    if (isSignup && name.trim().length < 3) next.name = "Please enter your full name (at least 3 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = "Please enter a valid email address.";
    if (password.length < 8) next.password = "Password must be at least 8 characters.";
    if (isSignup && password !== confirm) next.confirm = "Passwords do not match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    // Slight delay so the loading state is visible; the auth logic runs immediately.
    window.setTimeout(async () => {
      if (mode === "login") {
        const result = await login(email.trim(), password);
        if (result.success) {
          showToast("Logged in successfully.");
          router.push("/account");
        } else {
          setErrors({ email: result.error || "Email or password is incorrect." });
        }
      } else {
        if (!validate(true)) {
          setLoading(false);
          return;
        }
        const result = await signup(name.trim(), email.trim(), password);
        if (result.success) {
          showToast("Account created. Welcome to Marwat Shop!");
          router.push("/account");
        } else {
          setErrors({ email: result.error || "An account with this email already exists. Try logging in." });
        }
      }
      setLoading(false);
    }, 400);
  };

  const switchMode = () => {
    setMode((prev) => (prev === "login" ? "signup" : "login"));
    setErrors({});
    setPassword("");
    setConfirm("");
    setResendSent(false);
  };

  if (user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-md text-center">
            <div
              className="mx-auto mb-5 flex items-center justify-center rounded-full font-extrabold"
              style={{ width: 84, height: 84, background: "rgba(242,66,180,0.12)", color: "var(--brand-pink)", fontSize: 32 }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h1 className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Welcome, {user.name}</h1>
            <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>{user.email}</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/account" className="btn btn-primary">Go to my account</Link>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  logout();
                  showToast("You have been logged out.");
                }}
              >
                Log out
              </button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="rounded-2xl bg-white border p-6 md:p-8" style={{ borderColor: "var(--brand-line)", boxShadow: "var(--shadow-sm)" }}>
            <div className="text-center">
              <div
                className="mx-auto mb-4 flex items-center justify-center rounded-2xl font-extrabold"
                style={{ width: 56, height: 56, background: "var(--brand-pink)", color: "#fff", fontSize: 24 }}
                aria-hidden="true"
              >
                M
              </div>
              <h1 className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)", letterSpacing: "-0.02em" }}>
                {mode === "login" ? "Welcome back" : "Create your account"}
              </h1>
              <p className="mt-1 text-sm" style={{ color: "var(--brand-muted)" }}>
                {mode === "login"
                  ? "Sign in to track orders and save addresses."
                  : "Join Marwat Shop — it takes about a minute."}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-[var(--brand-surface)] p-1" role="tablist" aria-label="Login or register">
              {(["login", "signup"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={mode === option}
                  onClick={() => {
                    setMode(option);
                    setErrors({});
                    setResendSent(false);
                  }}
                  className="rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
                  style={
                    mode === option
                      ? { background: "#fff", color: "var(--brand-pink)", boxShadow: "var(--shadow-xs)" }
                      : { color: "var(--brand-muted)" }
                  }
                >
                  {option === "login" ? "Login" : "Register"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              {mode === "signup" && (
                <div>
                  <label className="label" htmlFor="auth-name">Full name</label>
                  <input
                    id="auth-name"
                    className="input"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    aria-invalid={errors.name ? "true" : "false"}
                    autoComplete="name"
                    placeholder="Ali Khan"
                  />
                  {errors.name && <p className="input-error mt-1">{errors.name}</p>}
                </div>
              )}

              <div>
                <label className="label" htmlFor="auth-email">Email address</label>
                <input
                  id="auth-email"
                  type="email"
                  className="input"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={errors.email ? "true" : "false"}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="input-error mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="label" htmlFor="auth-password">Password</label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    className="input pr-12"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    aria-invalid={errors.password ? "true" : "false"}
                    autoComplete={mode === "login" ? "current-password" : "new-password"}
                    placeholder="At least 8 characters"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 icon-button !h-9 !w-9"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
                {errors.password && <p className="input-error mt-1">{errors.password}</p>}
              </div>

              {mode === "signup" && (
                <div>
                  <label className="label" htmlFor="auth-confirm">Confirm password</label>
                  <div className="relative">
                    <input
                      id="auth-confirm"
                      type={showConfirm ? "text" : "password"}
                      className="input pr-12"
                      value={confirm}
                      onChange={(event) => setConfirm(event.target.value)}
                      aria-invalid={errors.confirm ? "true" : "false"}
                      autoComplete="new-password"
                      placeholder="Repeat your password"
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1/2 -translate-y-1/2 icon-button !h-9 !w-9"
                      onClick={() => setShowConfirm((prev) => !prev)}
                      aria-label={showConfirm ? "Hide password confirmation" : "Show password confirmation"}
                      aria-pressed={showConfirm}
                    >
                      <EyeIcon open={showConfirm} />
                    </button>
                  </div>
                  {errors.confirm && <p className="input-error mt-1">{errors.confirm}</p>}
                </div>
              )}

              {mode === "login" && (
                <div className="flex items-center justify-between text-xs">
                  <label className="flex items-center gap-2" style={{ color: "var(--brand-body)" }}>
                    <input type="checkbox" defaultChecked />
                    Remember me on this device
                  </label>
                  <button
                    type="button"
                    className="font-semibold"
                    style={{ color: "var(--brand-pink)" }}
                    onClick={() => {
                      setResendSent(true);
                      showToast("Password reset link sent to your email (demo).", "info");
                    }}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {resendSent && mode === "login" && (
                <p className="text-xs" style={{ color: "var(--brand-muted)" }}>
                  In this demo the reset link is not sent externally — this is a UI preview only.
                </p>
              )}

              <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
                {loading ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm" style={{ color: "var(--brand-muted)" }}>
              {mode === "login" ? "New to Marwat Shop?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={switchMode}
                className="font-semibold"
                style={{ color: "var(--brand-pink)" }}
              >
                {mode === "login" ? "Create an account" : "Sign in"}
              </button>
            </p>
          </div>

          <p className="mt-4 text-center text-xs" style={{ color: "var(--brand-muted)" }}>
            By continuing you agree to our terms and privacy policy. Accounts are stored locally in your browser in this demo.
          </p>
          <div className="mt-6 text-center">
            <Link href="/" className="text-sm" style={{ color: "var(--brand-muted)" }}>← Back to home</Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
