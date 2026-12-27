"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function Footer() {
  return (
    <footer className="footer-premium">
      <div className="container-narrow">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-badge">M</div>
              <span className="footer-logo-text">Marwat Shop</span>
            </div>
            <p className="footer-desc">
              Your premium destination for electronics, fashion, and home essentials — delivered with care to your doorstep.
            </p>
            <div className="footer-social">
              <a href="#" className="social-icon" aria-label="Facebook">f</a>
              <a href="#" className="social-icon" aria-label="Instagram">ig</a>
              <a href="#" className="social-icon" aria-label="Twitter">X</a>
              <a href="#" className="social-icon" aria-label="Pinterest">p</a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/" className="footer-link">Home</Link></li>
              <li><Link href="/shop" className="footer-link">Shop</Link></li>
              <li><Link href="/cart" className="footer-link">Cart</Link></li>
              <li><Link href="/auth" className="footer-link">Account</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Categories</h4>
            <ul className="footer-links">
              <li><Link href="/shop" className="footer-link">Electronics</Link></li>
              <li><Link href="/shop" className="footer-link">Fashion</Link></li>
              <li><Link href="/shop" className="footer-link">Home</Link></li>
              <li><Link href="/shop" className="footer-link">Accessories</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Contact Us</a></li>
              <li><a href="#" className="footer-link">FAQ</a></li>
              <li><a href="#" className="footer-link">Shipping Info</a></li>
              <li><a href="#" className="footer-link">Returns</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2025 Marwat Shop. All rights reserved.</span>
          <div className="footer-bottom-links">
            <a href="#" className="footer-link">Privacy Policy</a>
            <a href="#" className="footer-link">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
