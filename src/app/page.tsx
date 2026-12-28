"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import type { StoreProduct } from "@/lib/catalog";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { formatPKR } from "@/lib/format";
import { SITE_CONFIG } from "@/lib/site-config";

const benefits = [
  {
    icon: "M3 10h18M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z",
    title: "Cash on Delivery",
    text: "Pay when your parcel arrives in Pakistan — no card needed.",
  },
  {
    icon: "M4 7h16M4 12h16M4 17h10",
    title: "Fast Delivery",
    text: "Major cities delivered in 2–4 days, with tracking updates.",
  },
  {
    icon: "M3 10h18M7 15v5m5-5v5m5-5v5",
    title: "Easy Returns",
    text: "30-day return window on eligible items with pickup at your door.",
  },
  {
    icon: "M12 22s8-4.5 8-11V5l-8-3-8 3v6c0 6.5 8 11 8 11Z",
    title: "Verified Sellers",
    text: "Every product is checked before it reaches our shelves.",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { count } = useCart();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [featured, setFeatured] = useState<StoreProduct[]>([]);
  const [bestSellers, setBestSellers] = useState<StoreProduct[]>([]);
  const [newArrivals, setNewArrivals] = useState<StoreProduct[]>([]);
  const [cats, setCats] = useState<Array<{ category: string; count: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [featuredRes, bestSellersRes, newArrivalsRes, categoriesRes] =
          await Promise.all([
            fetch("/api/products?sort=featured&limit=6", { cache: "no-store" }),
            fetch("/api/products?sort=bestseller&limit=4", { cache: "no-store" }),
            fetch("/api/products?sort=newest&limit=4", { cache: "no-store" }),
            fetch("/api/categories", { cache: "no-store" }),
          ]);

        if (featuredRes.ok) setFeatured((await featuredRes.json()).items ?? []);
        if (bestSellersRes.ok) setBestSellers((await bestSellersRes.json()).items ?? []);
        if (newArrivalsRes.ok) setNewArrivals((await newArrivalsRes.json()).items ?? []);
        if (categoriesRes.ok) {
          const data = await categoriesRes.json();
          const categories = (data.categories ?? []).map((c: any) => ({
            category: c.name,
            count: c._count?.products ?? c.productCount ?? 0,
          }));
          setCats(categories.filter((c: any) => c.count > 0));
        }
      } catch {
        // ignore, keep empty arrays
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const onSubmitNewsletter = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    try {
      const list: string[] = JSON.parse(localStorage.getItem("newsletter") || "[]");
      list.push(trimmed);
      localStorage.setItem("newsletter", JSON.stringify(list));
    } catch {
      // ignore
    }
    setEmail("");
    showToast("Thanks! You are subscribed to our updates.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />

      <main id="main-content" className="flex-1">
        <section className="hero">
          <div className="hero__media">
            <Image
              src="/images/hero/hero.jpg"
              alt="Premium fashion and electronics collection at Marwat Shop"
              width={1800}
              height={1100}
              priority
            />
          </div>
          <div className="container-narrow">
            <div className="hero__content">
              <span className="badge badge-gold">{SITE_CONFIG.heroBadge}</span>
              <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight" style={{ letterSpacing: "-0.03em" }}>
                Discover Your Style. <span style={{ color: "#FEB200" }}>Shop Smarter.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg" style={{ color: "#dbe0ee", lineHeight: 1.75 }}>
                Explore quality products across fashion, electronics and everyday essentials at Marwat Shop.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="btn btn-gold btn-lg">
                  Shop Now
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <Link href="/shop#categories" className="btn btn-outline btn-lg" style={{ color: "#fff", borderColor: "rgba(255,255,255,0.35)" }}>
                  Explore Categories
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm">
                <div>
                  <p className="font-extrabold text-white" style={{ fontSize: "var(--text-lg)" }}>20+</p>
                  <p style={{ color: "#b9c1d6" }}>Curated products</p>
                </div>
                <div>
                  <p className="font-extrabold text-white" style={{ fontSize: "var(--text-lg)" }}>2–4 days</p>
                  <p style={{ color: "#b9c1d6" }}>Delivery in major cities</p>
                </div>
                <div>
                  <p className="font-extrabold text-white" style={{ fontSize: "var(--text-lg)" }}>30 days</p>
                  <p style={{ color: "#b9c1d6" }}>Easy returns</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-sm" style={{ background: "var(--brand-surface)" }}>
          <div className="container-narrow">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white border"
                  style={{ borderColor: "var(--brand-line)" }}
                >
                  <span
                    className="flex items-center justify-center flex-shrink-0"
                    style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(242,66,180,0.12)", color: "#d92a9e" }}
                  >
                    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d={benefit.icon} />
                    </svg>
                  </span>
                  <div>
                    <p className="font-bold text-sm" style={{ color: "var(--brand-navy)" }}>{benefit.title}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>{benefit.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="categories" className="section">
          <div className="container-app">
            <div className="section-head">
              <div>
                <h2 className="section-head-title">Shop by <span>Category</span></h2>
                <p className="section-head-sub">Explore our curated collections — from everyday essentials to new arrivals.</p>
              </div>
              <Link href="/shop" className="section-head-link">
                View all products
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {cats.map((item) => {
                const slug = item.category.toLowerCase().replace(/ & /g, "-").replace(/[^a-z0-9]+/g, "-");
                const image = `/images/categories/${slug}.jpg`;
                return (
                  <Link key={item.category} href={`/shop?category=${encodeURIComponent(item.category)}`} className="category-card">
                    <div className="category-card__media">
                      <Image src={image} alt={item.category} width={600} height={450} loading="lazy" className="object-cover" />
                    </div>
                    <div className="category-card__body">
                      <span className="category-card__name">{item.category}</span>
                      <span className="category-card__count">{item.count} {item.count === 1 ? "item" : "items"}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section" style={{ background: "var(--brand-surface)" }}>
          <div className="container-app">
            <div className="section-head">
              <div>
                <h2 className="section-head-title">Featured <span>Products</span></h2>
                <p className="section-head-sub">Handpicked picks our customers love — with real prices in PKR.</p>
              </div>
              <Link href="/shop?sort=featured" className="section-head-link">
                See all products
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-sm">
          <div className="container-app">
            <div className="promo-banner">
              <Image
                src="/images/promo/promo.jpg"
                alt="Cash on Delivery and free shipping promotion"
                width={1600}
                height={900}
                loading="lazy"
                className="object-cover"
              />
              <div className="promo-banner__content">
                <span className="badge badge-pink">Limited time</span>
                <h2 className="text-2xl md:text-4xl font-extrabold" style={{ letterSpacing: "-0.02em" }}>
                  Free delivery on orders over Rs. 5,000
                </h2>
                <p className="max-w-xl text-sm md:text-base" style={{ color: "#dbe0ee" }}>
                  Add eligible items to your cart and choose Cash on Delivery at checkout. Returns are simple — pick them up at your door.
                </p>
                <Link href="/shop" className="btn btn-primary mt-2">
                  Start Your Order
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container-app">
            <div className="section-head">
              <div>
                <h2 className="section-head-title">Best <span>Sellers</span></h2>
                <p className="section-head-sub">The most ordered items this month — updated from our order records.</p>
              </div>
              <Link href="/shop?sort=bestseller" className="section-head-link">
                View best sellers
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {bestSellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="section-sm" style={{ background: "var(--brand-surface)" }}>
          <div className="container-app">
            <div className="section-head">
              <div>
                <h2 className="section-head-title">New <span>Arrivals</span></h2>
                <p className="section-head-sub">Freshly added products — stock updates as orders come in.</p>
              </div>
              <Link href="/shop?sort=newest" className="section-head-link">
                See everything new
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container-app">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-extrabold" style={{ color: "var(--brand-navy)", letterSpacing: "-0.02em" }}>
                  Shopping that fits your <span style={{ color: "var(--brand-pink)" }}>everyday</span>
                </h2>
                <p className="mt-5 leading-relaxed" style={{ color: "var(--brand-body)" }}>
                  Marwat Shop brings curated fashion, electronics and home essentials to one place. We keep
                  prices honest, list real stock, and let you pay by cash on delivery if you prefer.
                </p>
                <ul className="mt-6 space-y-3" style={{ color: "var(--brand-body)" }}>
                  {[
                    "Clear product details and real stock counts on every item",
                    "Transparent prices in PKR — no surprise charges at checkout",
                    "Cash on Delivery on all orders, plus bank transfer",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span style={{ color: "var(--brand-pink)", fontWeight: 800 }}>✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/shop" className="btn btn-primary mt-8">Browse the shop</Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "20+", label: "Products" },
                  { value: "10", label: "Categories" },
                  { value: "Rs. 5,000", label: "Free delivery threshold" },
                  { value: "30 days", label: "Returns window" },
                ].map((stat) => (
                  <div key={stat.label} className="p-6 rounded-2xl text-center" style={{ background: "var(--brand-surface)", border: "1px solid var(--brand-line)" }}>
                    <p className="font-extrabold" style={{ fontSize: "var(--text-2xl)", color: "var(--brand-pink)", letterSpacing: "-0.02em" }}>{stat.value}</p>
                    <p className="text-sm mt-1" style={{ color: "var(--brand-muted)" }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="newsletter" className="section-sm" style={{ background: "var(--brand-navy)" }}>
          <div className="container-app">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold text-white" style={{ letterSpacing: "-0.02em" }}>
                  Get new arrivals &amp; offers
                </h2>
                <p className="mt-2 text-sm" style={{ color: "#b9c1d6" }}>
                  Subscribe once. We send updates about new products — no spam, unsubscribe anytime.
                </p>
              </div>
              <form onSubmit={onSubmitNewsletter} className="flex flex-col sm:flex-row gap-3" noValidate>
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@example.com"
                    className="input"
                    aria-invalid={error ? "true" : "false"}
                    aria-describedby={error ? "newsletter-error" : undefined}
                  />
                  {error && (
                    <p id="newsletter-error" className="input-error mt-1">{error}</p>
                  )}
                </div>
                <button type="submit" className="btn btn-gold btn-lg">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
