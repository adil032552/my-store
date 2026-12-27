"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="hero-gradient">
        <div className="container-narrow">
          <div className="hero-content py-24 md:py-32">
            <div className="max-w-2xl">
              <span className="badge badge-gold mb-6">New Collection 2025</span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-[var(--wp-color-heading)] leading-tight mb-6">
                Discover Premium
                <span className="text-[var(--wp-color-primary)]"> Products</span>
                <br />at Your Doorstep
              </h1>
              <p className="text-lg text-[var(--wp-color-body)] mb-8 max-w-lg leading-relaxed">
                Handpicked electronics, fashion, and home essentials — delivered with care to your doorstep.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/shop" className="btn-primary">
                  Shop Now
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link href="/shop" className="btn-secondary">
                  Browse Categories
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-heading)] mb-3">Shop by Category</h2>
            <p className="text-[var(--wp-color-body)] max-w-md mx-auto">Explore our curated collections across electronics, fashion, and home.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Electronics", icon: "📱", color: "from-blue-500 to-indigo-600", count: "120+ Products" },
              { name: "Fashion", icon: "👗", color: "from-pink-500 to-rose-600", count: "85+ Products" },
              { name: "Home", icon: "🏠", color: "from-amber-500 to-orange-600", count: "60+ Products" },
            ].map((cat) => (
              <Link key={cat.name} href="/shop" className="card p-8 text-center group cursor-pointer">
                <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {cat.icon}
                </div>
                <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-1">{cat.name}</h3>
                <p className="text-sm text-[var(--wp-color-body)]">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-12 bg-[var(--wp-color-surface)]">
        <div className="container-narrow">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { icon: "🔒", title: "Secure Payment", desc: "100% secure checkout" },
              { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
              { icon: "💬", title: "24/7 Support", desc: "Dedicated support" },
            ].map((item) => (
              <div key={item.title} className="flex items-center gap-4 p-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--wp-color-secondary-accent)] border border-[var(--wp-color-outline)] flex items-center justify-center text-2xl flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--wp-color-heading)] text-sm">{item.title}</h4>
                  <p className="text-xs text-[var(--wp-color-body)]">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
