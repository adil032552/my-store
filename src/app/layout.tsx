"use client";

import React from "react";
import { CartProvider } from "@/lib/cart-context";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
