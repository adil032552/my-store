"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { products, categoryList } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { useWishlist } from "@/lib/wishlist-context";

const navGroups: { label: string; href?: string; children?: string[] }[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    children: [
      "Electronics",
      "Men",
      "Women",
      "Kids",
      "Fashion",
      "Accessories",
      "Home & Living",
      "Beauty",
      "Sports",
      "Gadgets",
    ],
  },
  { label: "Men", href: "/shop?category=Men" },
  { label: "Women", href: "/shop?category=Women" },
  { label: "Kids", href: "/shop?category=Kids" },
  { label: "Accessories", href: "/shop?category=Accessories" },
  { label: "Electronics", href: "/shop?category=Electronics" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const router = useRouter();
  const { count } = useCart();
  const { user, logout } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [query, setQuery] = useState("");

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const goToSearch = (term?: string) => {
    const value = (term ?? query).trim();
    setMobileOpen(false);
    setMegaOpen(false);
    if (value) router.push(`/shop?q=${encodeURIComponent(value)}`);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      goToSearch();
    }
  };

  const closeAll = () => {
    setMobileOpen(false);
    setMegaOpen(false);
  };

  const logoutAndClose = () => {
    logout();
    closeAll();
  };

  return (
    <header className="main-header">
      <div className="announcement-bar">
        <div className="container-narrow announcement-bar__inner">
          <span>Free delivery on orders over Rs. 5,000 — Cash on Delivery available on all orders</span>
          <nav className="hidden md:flex items-center gap-5" aria-label="Account and support">
            <Link href="/#help">Help</Link>
            <Link href="/#track">Track Order</Link>
            {user ? (
              <button type="button" onClick={logoutAndClose}>
                Log out ({user.name.split(" ")[0]})
              </button>
            ) : (
              <Link href="/auth">Login / Register</Link>
            )}
          </nav>
        </div>
      </div>

      <div className="container-narrow">
        <div className="main-header__inner">
          <Link href="/" className="head-logo" aria-label="Marwat Shop home">
            <Image
              src="/logo.png"
              alt="Marwat Shop"
              width={1536}
              height={1024}
              priority
              className="logo-image"
            />
          </Link>

          <div className="search-bar">
            <form
              className="search-bar__field"
              onSubmit={(event) => {
                event.preventDefault();
                goToSearch();
              }}
              role="search"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search products, categories…"
                className="search-bar__input"
                aria-label="Search products"
                autoComplete="off"
              />
              <button type="submit" className="search-bar__submit" aria-label="Search">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
            </form>

            {suggestions.length > 0 && (
              <div className="search-suggestions" role="listbox" aria-label="Search suggestions">
                <div className="search-suggestions__label">Top results</div>
                {suggestions.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    role="option"
                    className="search-suggestions__item"
                    onClick={() => {
                      setQuery("");
                      closeAll();
                      router.push(`/shop/${product.id}`);
                    }}
                  >
                    <Image src={product.image} alt="" width={32} height={32} />
                    <span>{product.name}</span>
                    <span style={{ marginLeft: "auto", fontSize: "var(--text-xs)", color: "var(--brand-pink)", fontWeight: 700 }}>
                      {product.rating.toFixed(1)} ★
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="header-actions">
            <Link
              href="/account?tab=wishlist"
              className="header-action"
              aria-label={`Wishlist, ${wishlistCount} item${wishlistCount === 1 ? "" : "s"}`}
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
              {wishlistCount > 0 && <span className="header-action__count">{wishlistCount}</span>}
            </Link>

            <Link href="/cart" className="header-cart" aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {count > 0 && <span className="header-action__count">{count}</span>}
            </Link>

            {user ? (
              <Link href="/account" className="header-action" aria-label="My account">
                <span className="avatar" style={{ width: 34, height: 34, fontSize: 13 }}>
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </Link>
            ) : (
              <Link href="/auth" className="header-action" aria-label="Login or register">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </Link>
            )}

            <Link href="/shop" className="book-now-button hidden lg:inline-flex">Shop Now</Link>

            <button
              type="button"
              className="menu-toggle lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="menu-bar" />
              <span className="menu-bar" />
              <span className="menu-bar" />
            </button>
          </div>
        </div>
      </div>

      <nav className="main-nav" aria-label="Primary">
        <div className="container-narrow main-nav__inner">
          {navGroups.map((item) =>
            item.children ? (
              <div key={item.label} className="relative">
                <button
                  type="button"
                  className="nav-link"
                  data-chevron="true"
                  aria-expanded={megaOpen}
                  onClick={() => setMegaOpen((prev) => !prev)}
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                  onBlur={() => setMegaOpen(false)}
                >
                  {item.label}
                </button>
                <div className="mega-menu" data-open={megaOpen ? "true" : "false"}>
                  <div className="mega-menu__grid">
                    <div>
                      <p className="mega-menu__title">Shop by Category</p>
                      <ul className="mega-menu__list">
                        {categoryList.map((category) => (
                          <li key={category}>
                            <Link
                              href={`/shop?category=${encodeURIComponent(category)}`}
                              className="mega-menu__link"
                              onClick={closeAll}
                            >
                              {category}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mega-menu__title">Popular</p>
                      <ul className="mega-menu__list">
                        {products.filter((p) => p.isFeatured).slice(0, 6).map((product) => (
                          <li key={product.id}>
                            <Link
                              href={`/shop/${product.id}`}
                              className="mega-menu__link"
                              onClick={closeAll}
                            >
                              {product.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mega-menu__title">Help</p>
                      <ul className="mega-menu__list">
                        <li><Link href="/#help" className="mega-menu__link">Help Center</Link></li>
                        <li><Link href="/#shipping" className="mega-menu__link">Shipping &amp; Delivery</Link></li>
                        <li><Link href="/#returns" className="mega-menu__link">Returns &amp; Exchanges</Link></li>
                        <li><Link href="/#faq" className="mega-menu__link">FAQs</Link></li>
                      </ul>
                    </div>
                    <div>
                      <p className="mega-menu__title">Limited Offer</p>
                      <p style={{ fontSize: "var(--text-sm)", lineHeight: 1.6, color: "var(--brand-body)" }}>
                        Up to 30% off on selected styles this week.
                      </p>
                      <Link
                        href="/shop"
                        className="btn btn-gold btn-sm mt-3"
                        onClick={closeAll}
                      >
                        Explore Deals
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href ?? "/shop"}
                className="nav-link"
                onClick={closeAll}
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu">
          <div className="container-narrow">
            <Link href="/" className="mobile-menu__link" onClick={closeAll}>
              Home <span>→</span>
            </Link>
            <Link href="/shop" className="mobile-menu__link" onClick={closeAll}>
              Shop <span>→</span>
            </Link>
            <button
              type="button"
              className="mobile-menu__link"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
            >
              Categories <span>{megaOpen ? "−" : "+"}</span>
            </button>
            {megaOpen && (
              <div className="mobile-menu__sub">
                {categoryList.map((category) => (
                  <Link
                    key={category}
                    href={`/shop?category=${encodeURIComponent(category)}`}
                    onClick={closeAll}
                  >
                    {category}
                  </Link>
                ))}
              </div>
            )}
            <Link href="/shop?category=Men" className="mobile-menu__link" onClick={closeAll}>
              Men <span>→</span>
            </Link>
            <Link href="/shop?category=Women" className="mobile-menu__link" onClick={closeAll}>
              Women <span>→</span>
            </Link>
            <Link href="/shop?category=Kids" className="mobile-menu__link" onClick={closeAll}>
              Kids <span>→</span>
            </Link>
            <Link href="/#about" className="mobile-menu__link" onClick={closeAll}>
              About <span>→</span>
            </Link>
            <Link href="/#contact" className="mobile-menu__link" onClick={closeAll}>
              Contact <span>→</span>
            </Link>
            <Link href="/account" className="mobile-menu__link" onClick={closeAll}>
              My Account <span>→</span>
            </Link>
            {user ? (
              <button type="button" className="mobile-menu__link" onClick={logoutAndClose}>
                Log out ({user.name.split(" ")[0]}) <span>→</span>
              </button>
            ) : (
              <Link href="/auth" className="mobile-menu__link" onClick={closeAll}>
                Login / Register <span>→</span>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
