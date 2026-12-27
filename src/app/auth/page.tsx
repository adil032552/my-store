"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";

export default function AuthPage() {
  const { login, signup, user, logout } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (mode === "login") {
      const ok = login(email, password);
      if (ok) setSuccess("Logged in successfully!");
      else setError("Invalid email or password.");
    } else {
      if (!name) { setError("Name is required."); return; }
      const ok = signup(name, email, password);
      if (ok) setSuccess("Account created! You are now logged in.");
      else setError("Email already registered.");
    }
  };

  if (user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-6 py-12">
          <div className="card p-10 text-center max-w-md w-full">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[var(--wp-color-primary)] to-[var(--wp-color-secondary)] flex items-center justify-center text-[var(--wp-color-secondary-accent)] text-3xl font-bold">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <h2 className="text-2xl font-bold text-[var(--wp-color-heading)] mb-2">Welcome, {user.name}!</h2>
            <p className="text-[var(--wp-color-body)] mb-6">{user.email}</p>
            <button onClick={logout} className="btn-secondary w-full">Log Out</button>
            <Link href="/" className="block mt-4 text-[var(--wp-color-primary)] hover:underline text-sm">Back to Home</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-[var(--wp-color-surface)]">
        <div className="card p-8 md:p-10 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[var(--wp-color-primary)] to-[var(--wp-color-secondary)] flex items-center justify-center shadow-lg">
              <span className="text-[var(--wp-color-secondary-accent)] font-bold text-2xl">M</span>
            </div>
            <h1 className="text-2xl font-bold text-[var(--wp-color-heading)]">
              {mode === "login" ? "Welcome Back" : "Create Account"}
            </h1>
            <p className="text-[var(--wp-color-body)] text-sm mt-1">
              {mode === "login" ? "Sign in to your Marwat Shop account" : "Join Marwat Shop today"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" className="input-premium" />
              </div>
            )}
            <div>
              <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className="input-premium" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className="input-premium" />
            </div>
            {error && <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">{error}</div>}
            {success && <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-600 text-sm">{success}</div>}
            <button type="submit" className="btn-primary w-full">
              {mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-[var(--wp-color-body)] mt-6">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setSuccess(""); }}
              className="text-[var(--wp-color-primary)] font-semibold hover:underline"
            >
              {mode === "login" ? "Sign up" : "Log in"}
            </button>
          </p>
          <div className="text-center mt-4">
            <Link href="/" className="text-sm text-[var(--wp-color-body)] hover:text-[var(--wp-color-primary)] transition-colors">← Back to home</Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
