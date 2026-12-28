"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "@/lib/auth-context";

type WishlistContextType = {
  items: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => Promise<void>;
  count: number;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<string[]>([]);

  const fetchWishlist = useCallback(async () => {
    if (!user) {
      setItems([]);
      return;
    }
    try {
      const res = await fetch("/api/wishlist", { method: "GET", cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setItems((data.items ?? []).map((i: any) => i.productId));
      }
    } catch {}
  }, [user]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const isWishlisted = (productId: string) => items.includes(productId);

  const toggleWishlist = async (productId: string) => {
    if (!user) {
      // If not logged in, keep local state or prompt user
      setItems((prev) =>
        prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
      );
      return;
    }

    const has = items.includes(productId);
    try {
      const res = await fetch("/api/wishlist", {
        method: has ? "DELETE" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems((data.items ?? []).map((i: any) => i.productId));
      }
    } catch {}
  };

  return (
    <WishlistContext.Provider value={{ items, isWishlisted, toggleWishlist, count: items.length }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}