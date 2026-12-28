import React from "react";
import { Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Marwat Shop — Premium Online Shopping in Pakistan",
  description: "Explore quality products across fashion, electronics, and everyday essentials at Marwat Shop. Cash on Delivery available across Pakistan.",
  metadataBase: new URL("https://marwatshop.pk"),
  openGraph: {
    title: "Marwat Shop — Premium Online Shopping in Pakistan",
    description: "Explore quality products across fashion, electronics, and everyday essentials at Marwat Shop.",
    url: "https://marwatshop.pk",
    siteName: "Marwat Shop",
    images: [{ url: "/logo.png", width: 1200, height: 630, alt: "Marwat Shop" }],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marwat Shop — Premium Online Shopping in Pakistan",
    description: "Explore quality products across fashion, electronics, and everyday essentials at Marwat Shop.",
    images: ["/logo.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[var(--brand-bg)] text-[var(--brand-body)]">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
