"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";

export default function Home() {
  const { count } = useCart();
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar-premium">
        <div className="container-premium flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-gold)] flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-[var(--color-navy)]">Marwat Shop</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Home</Link>
            <Link href="/shop" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Shop</Link>
            <Link href="/cart" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Cart</Link>
            {user ? (
              <span className="text-sm text-[var(--color-body-light)]">Hi, {user.name}</span>
            ) : (
              <Link href="/auth" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Login</Link>
            )}
          </div>

          <Link href="/cart" className="relative">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-surface)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[var(--color-primary)] text-white text-xs font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="hero-gradient">
        <div className="container-premium relative z-10 py-24 md:py-32">
          <div className="max-w-2xl">
            <span className="badge badge-gold mb-6">New Collection 2025</span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Discover Premium
              <span className="gradient-text"> Products</span>
              <br />at Your Doorstep
            </h1>
            <p className="text-lg text-indigo-100 mb-8 max-w-lg leading-relaxed">
              Handpicked electronics, fashion, and home essentials — delivered with care to your doorstep.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="btn-primary">
                Shop Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/shop" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!border-white hover:!bg-white/10">
                Browse Categories
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="section bg-[var(--color-surface)]">
        <div className="container-premium">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-3">Shop by Category</h2>
            <p className="text-[var(--color-body-light)] max-w-md mx-auto">Explore our curated collections across electronics, fashion, and home.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Electronics", icon: "📱", color: "from-blue-500 to-indigo-600", count: "120+ Products" },
              { name: "Fashion", icon: "👗", color: "from-pink-500 to-rose-600", count: "85+ Products" },
              { name: "Home", icon: "🏠", color: "from-amber-500 to-orange-600", count: "60+ Products" },
            ].map((cat) => (
              <Link
                key={cat.name}
                href="/shop"
                className="card p-8 text-center group cursor-pointer"
              >
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--color-navy)] mb-1">{cat.name}</h3>
                <p className="text-sm text-[var(--color-body-light)]">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST BADGES ===== */}
      <section className="section-sm">
        <div className="container-premium">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { icon: "🔒", title: "Secure Payment", desc: "100% secure checkout" },
              { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
              { icon: "💬", title: "24/7 Support", desc: "Dedicated support" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4 p-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-surface)] flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--color-navy)] text-sm">{item.title}</h4>
                  <p className="text-xs text-[var(--color-body-light)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[var(--color-navy)] text-white">
        <div className="container-premium py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-gold)] flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-xl font-bold">Marwat Shop</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Your premium destination for electronics, fashion, and home essentials.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[var(--color-gold)]">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">Shop</Link></li>
                <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
                <li><Link href="/auth" className="hover:text-white transition-colors">Account</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[var(--color-gold)]">Categories</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><Link href="/shop" className="hover:text-white transition-colors">Electronics</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">Fashion</Link></li>
                <li><Link href="/shop" className="hover:text-white transition-colors">Home</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[var(--color-gold)]">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center text-sm text-gray-500">
            © 2025 Marwat Shop. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
