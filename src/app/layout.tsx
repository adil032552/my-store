"use client";

import { CartProvider } from "@/lib/cart-context";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
