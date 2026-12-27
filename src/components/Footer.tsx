"use client";

import React from "react";
import Link from "next/link";
import { categoryList, type Category } from "@/data/products";

const supportLinks = [
  { label: "Contact Us", href: "/#contact" },
  { label: "Shipping & Delivery", href: "/#shipping" },
  { label: "Returns & Exchanges", href: "/#returns" },
  { label: "FAQs", href: "/#faq" },
];

const categoryLinks: Category[] = categoryList;

const paymentNotes = [
  "Cash on Delivery (COD)",
  "Bank Transfer",
  "Visa / Mastercard (future)",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-app">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="head-logo" aria-label="Marwat Shop home">
              <img src="/logo.png" alt="Marwat Shop" width={1536} height={1024} className="logo-image" />
            </Link>
            <p style={{ marginTop: 16, fontSize: "var(--text-sm)", lineHeight: 1.7, color: "#c6cde0", maxWidth: 320 }}>
              Premium online shopping in Pakistan — electronics, fashion and everyday essentials,
              delivered with care to your doorstep.
            </p>
            <div className="site-footer__social">
              <a href="#" aria-label="Marwat Shop on Facebook">f</a>
              <a href="#" aria-label="Marwat Shop on Instagram">ig</a>
              <a href="#" aria-label="Marwat Shop on TikTok">tt</a>
              <a href="#" aria-label="Marwat Shop on YouTube">yt</a>
            </div>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Shop</h2>
            <ul className="site-footer__links">
              {categoryLinks.map((category) => (
                <li key={category}>
                  <Link href={`/shop?category=${encodeURIComponent(category)}`} className="site-footer__link">
                    {category}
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
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="site-footer__link">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact</h2>
            <ul className="site-footer__contact">
              <li>WhatsApp: 0300 1234567</li>
              <li>Email: hello@marwatshop.pk</li>
              <li>Mon–Sat, 10:00 AM – 9:00 PM (PKT)</li>
              <li>12-K Business Bay, Lahore, Pakistan</li>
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
  );
}
