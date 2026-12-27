"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const { count } = useCart();
  const { user, logout } = useAuth();
  const [open, setOpen] = React.useState(false);

  return (
    <header className="main-header">
      {/* Top bar */}
      <div className="top-bar">
        <div className="container-narrow flex items-center justify-between py-2 text-xs font-medium">
          <span>Free shipping on orders over $50</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[var(--wp-color-primary)] transition-colors">Help</a>
            <a href="#" className="hover:text-[var(--wp-color-primary)] transition-colors">Track Order</a>
            <button onClick={logout} className="hover:text-[var(--wp-color-primary)] transition-colors">
              {user ? `Hi, ${user.name}` : "Login"}
            </button>
          </div>
        </div>
      </div>

      {/* Main header bar */}
      <div className="container-narrow">
        <div className="main-header-inner">
          {/* Logo */}
          <Link href="/" className="head-logo">
            <Image
              src="/logo.png"
              alt="Marwat Shop"
              width={1536}
              height={1024}
              priority
              className="logo-image"
            />
          </Link>

          {/* Nav */}
          <nav className={`header-menu ${open ? "open" : ""}`}>
            <Link href="/" className="nav-link">Home</Link>
            <Link href="/shop" className="nav-link">Shop</Link>
            <Link href="/cart" className="nav-link">Cart</Link>
            {user ? (
              <button onClick={() => { logout(); setOpen(false); }} className="nav-link">Logout</button>
            ) : (
              <Link href="/auth" className="nav-link">Login</Link>
            )}
          </nav>

          {/* Actions */}
          <div className="header-actions">
            <Link href="/shop" className="header-search" aria-label="Search">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Link>

            <Link href="/cart" className="header-cart" aria-label="Cart">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>

            <Link href="/shop" className="book-now-button">Shop Now</Link>

            <button onClick={() => setOpen(!open)} className="menu-toggle" aria-label="Toggle menu">
              <span className={`menu-bar ${open ? "open" : ""}`} />
              <span className={`menu-bar ${open ? "open" : ""}`} />
              <span className={`menu-bar ${open ? "open" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-menu md:hidden">
          <Link href="/" className="mobile-link" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/shop" className="mobile-link" onClick={() => setOpen(false)}>Shop</Link>
          <Link href="/cart" className="mobile-link" onClick={() => setOpen(false)}>Cart</Link>
          {user ? (
            <button onClick={() => { logout(); setOpen(false); }} className="mobile-link">Logout</button>
          ) : (
            <Link href="/auth" className="mobile-link" onClick={() => setOpen(false)}>Login</Link>
          )}
        </div>
      )}
    </header>
  );
}
