"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { formatPKR } from "@/lib/format";

interface FooterCategory {
  id: string;
  slug: string;
  name: string;
}

const paymentNotes = ["Cash on Delivery (COD)", "Bank Transfer"];

const footerLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "Help Center", href: "/help-center" },
  { label: "Track Order", href: "/track-order" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Returns & Refunds", href: "/returns-refund-policy" },
  { label: "FAQs", href: "/faqs" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [whatsappOpen, setWhatsAppOpen] = useState(false);

  const [categoryLinks, setCategoryLinks] = useState<FooterCategory[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("/api/categories", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          setCategoryLinks(data.categories ?? []);
        }
      } catch {}
    };
    fetchCategories();
  }, []);

  const socialLinks = [
    { label: "Facebook", href: SITE_CONFIG.facebook, icon: "f" },
    { label: "Instagram", href: SITE_CONFIG.instagram, icon: "ig" },
    { label: "TikTok", href: SITE_CONFIG.tiktok, icon: "tt" },
    { label: "YouTube", href: SITE_CONFIG.youtube, icon: "yt" },
  ].filter((link) => link.href);

  return (
    <>
      <footer className="site-footer">
        <div className="container-app">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <Link href="/" className="head-logo" aria-label="Marwat Shop home">
                <img src="/logo.png" alt="Marwat Shop" width={1536} height={1024} className="logo_image" />
              </Link>
              {SITE_CONFIG.tagline && (
                <p
                  style={{
                    marginTop: 16,
                    fontSize: "var(--text-sm)",
                    lineHeight: 1.7,
                    color: "#c6cde0",
                    maxWidth: 320,
                  }}
                >
                  {SITE_CONFIG.tagline}
                </p>
              )}
              {socialLinks.length > 0 && (
                <div className="site-footer__social mt-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Marwat Shop on ${link.label}`}
                      className="site-footer__social__icon"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              )}
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Shop</h2>
              <ul className="site-footer__links">
                {categoryLinks.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/shop?category=${encodeURIComponent(category.name)}`}
                      className="site-footer__link"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Quick Links</h2>
              <ul className="site-footer__links">
                <li><Link href="/shop" className="site-footer__link">All Products</Link></li>
                <li><Link href="/cart" className="site-footer__link">Shopping Cart</Link></li>
                <li><Link href="/account" className="site-footer__link">My Account</Link></li>
                <li><Link href="/auth" className="site-footer__link">Login / Register</Link></li>
                <li><Link href="/checkout" className="site-footer__link">Checkout</Link></li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Support</h2>
              <ul className="site-footer__links">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="site-footer__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Contact</h2>
              <ul className="site-footer__contact">
                {SITE_CONFIG.email && (
                  <li>Email: {SITE_CONFIG.email}</li>
                )}
                {SITE_CONFIG.phone && (
                  <li>Phone: {SITE_CONFIG.phone}</li>
                )}
                {SITE_CONFIG.hours && (
                  <li>{SITE_CONFIG.hours}</li>
                )}
                {SITE_CONFIG.address && (
                  <li>{SITE_CONFIG.address}</li>
                )}
              </ul>
              <div className="site-footer__payment" aria-label="Accepted payment methods">
                {paymentNotes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="site-footer__bottom">
            <span>© {year} Marwat Shop. All rights reserved.</span>
            <span>Cash on Delivery available on all orders.</span>
          </div>
        </div>
      </footer>

      {SITE_CONFIG.whatsapp && (
        <div
          className="fixed bottom-6 right-6 z-50"
          role="button"
          tabIndex={0}
          aria-label="Chat on WhatsApp"
          onClick={() => {
            const url = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}`;
            window.open(url, "_blank");
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const url = `https://wa.me/${SITE_CONFIG.whatsapp.replace(/\D/g, "")}`;
              window.open(url, "_blank");
            }
          }}
        >
          <div
            className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg cursor-pointer"
            style={{ transform: whatsappOpen ? "scale(1.05)" : "scale(1)", transition: "transform 0.2s" }}
            onMouseEnter={() => setWhatsAppOpen(true)}
            onMouseLeave={() => setWhatsAppOpen(false)}
          >
            <svg
              aria-hidden="true"
              width="28"
              height="28"
              fill="#ffffff"
              viewBox="0 0 24 24"
            >
              <path d="M22.5 10.7c0 2.8-1.1 5.4-3 7.3-.7.7-1.3 1-2.1 1.3h-.1c-1 .4-2.1.6-3.1.2-1.2-.4-2.2-1.3-2.9-2.2-.4-.5-.4-1.2 0-1.7l7-7c.7-.7 1.8-.8 2.4-.2.8.7.8 1.7.1 2.5zM12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2m0 18.5c-4.6 0-8.4-3.7-8.4-8.4S7.4 3.2 12 3.2s8.4 3.7 8.4 8.4S16.6 20.5 12 20.5" />
            </svg>
          </div>
          {whatsappOpen && (
            <div className="absolute bottom-[70px] right-0 w-48 rounded-lg border bg-white px-4 py-2 shadow-xl text-sm" style={{ borderColor: "var(--brand-line)" }}>
              <p className="font-semibold mb-1" style={{ color: "var(--brand-navy)" }}>Chat on WhatsApp</p>
              <p className="text-xs" style={{ color: "var(--brand-muted)" }}>
                Tap to send a message
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
