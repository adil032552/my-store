"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type User = {
  email: string;
  name: string;
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("auth_user");
      if (saved) setUser(JSON.parse(saved));
    } catch {}
  }, []);

  const login = (email: string, password: string) => {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const found = users.find((u: any) => u.email === email && u.password === password);
      if (found) {
        const u = { email: found.email, name: found.name };
        setUser(u);
        localStorage.setItem("auth_user", JSON.stringify(u));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const signup = (name: string, email: string, password: string) => {
    try {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      if (users.find((u: any) => u.email === email)) return false;
      users.push({ name, email, password });
      localStorage.setItem("users", JSON.stringify(users));
      const u = { email, name };
      setUser(u);
      localStorage.setItem("auth_user", JSON.stringify(u));
      return true;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
