"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound, useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { getProductById, getRelatedProducts, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useToast } from "@/lib/toast-context";
import { discountPercent, formatPKR, formatPKRSign, getShippingFee } from "@/lib/format";

type Props = { params: { id: string } };

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const product = getProductById(params.id);

  if (!product) notFound();

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [size, setSize] = useState<string>(product.sizes?.[0] ?? "");
  const [color, setColor] = useState<string>(product.colors?.[0] ?? "");
  const [notes, setNotes] = useState("");

  const images = product.images.length > 0 ? product.images : [product.image];
  const off = discountPercent(product.price, product.originalPrice);
  const inStock = product.stock > 0;
  const shipping = getShippingFee(product.price);
  const related = getRelatedProducts(product).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const addToCartHandler = () => {
    if (!inStock) {
      showToast("This item is out of stock.", "error");
      return;
    }
    addToCart(
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
      },
      qty
    );
    showToast(`${product.name} × ${qty} added to cart`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container-narrow py-6">
          <nav aria-label="Breadcrumb" className="text-xs" style={{ color: "var(--brand-muted)" }}>
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/shop" className="hover:underline">Shop</Link>
            <span className="mx-2">/</span>
            <span style={{ color: "var(--brand-navy)", fontWeight: 600 }}>{product.name}</span>
          </nav>
        </div>

        <div className="container-narrow pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Gallery */}
            <div>
              <div className="overflow-hidden rounded-2xl bg-[var(--brand-surface)] border" style={{ borderColor: "var(--brand-line)" }}>
                <Image
                  src={images[activeImage] ?? product.image}
                  alt={product.name}
                  width={900}
                  height={900}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="mt-4 grid grid-cols-4 gap-3">
                  {images.map((image, index) => (
                    <button
                      key={`${image}-${index}`}
                      type="button"
                      onClick={() => setActiveImage(index)}
                      aria-label={`View image ${index + 1}`}
                      aria-pressed={index === activeImage}
                      className="overflow-hidden rounded-xl border-2 bg-[var(--brand-surface)]"
                      style={{ borderColor: index === activeImage ? "var(--brand-pink)" : "var(--brand-line)" }}
                    >
                      <Image src={image} alt={`${product.name} view ${index + 1}`} width={200} height={200} className="w-full h-20 object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-pink)" }}>
                {product.category}
              </p>
              <h1 className="mt-2 text-3xl md:text-4xl font-extrabold" style={{ color: "var(--brand-navy)", letterSpacing: "-0.02em" }}>
                {product.name}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <span className="text-yellow-500" aria-hidden="true">★</span>
                <span className="text-sm font-semibold" style={{ color: "var(--brand-navy)" }}>
                  {product.rating.toFixed(1)}
                </span>
                <span className="text-sm" style={{ color: "var(--brand-muted)" }}>
                  ({product.reviewCount} reviews)
                </span>
                {off > 0 && <span className="badge badge-pink">{off}% off</span>}
                <span className={inStock ? "badge badge-green" : "badge badge-gray"}>
                  {inStock ? `In stock (${product.stock})` : "Out of stock"}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold" style={{ color: "var(--brand-navy)" }}>
                  {formatPKRSign(product.price)}
                </span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-base line-through" style={{ color: "var(--brand-muted)" }}>
                      {formatPKR(product.originalPrice)}
                    </span>
                    <span className="text-sm font-semibold" style={{ color: "#0b7a43" }}>
                      You save {formatPKR(product.originalPrice - product.price)}
                    </span>
                  </>
                )}
              </div>

              <p className="mt-4 leading-relaxed" style={{ color: "var(--brand-body)" }}>
                {product.description}
              </p>

              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-6">
                  <p className="label">Size</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.sizes.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSize(option)}
                        aria-pressed={size === option}
                        className="chip"
                        style={size === option ? { borderColor: "var(--brand-pink)", color: "var(--brand-pink)", background: "rgba(242,66,180,0.08)" } : undefined}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.colors && product.colors.length > 0 && (
                <div className="mt-4">
                  <p className="label">Color</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {product.colors.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setColor(option)}
                        aria-pressed={color === option}
                        className="chip"
                        style={color === option ? { borderColor: "var(--brand-pink)", color: "var(--brand-pink)", background: "rgba(242,66,180,0.08)" } : undefined}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-end gap-4">
                <div className="flex items-center rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
                  <button
                    type="button"
                    className="px-4 py-3 text-lg font-bold"
                    onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-10 text-center font-semibold" style={{ color: "var(--brand-navy)" }} aria-live="polite">
                    {qty}
                  </span>
                  <button
                    type="button"
                    className="px-4 py-3 text-lg font-bold"
                    onClick={() => setQty((prev) => Math.min(product.stock, prev + 1))}
                    aria-label="Increase quantity"
                    disabled={product.stock <= 0}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg flex-1 min-w-[200px]"
                  disabled={!inStock}
                  onClick={addToCartHandler}
                >
                  {inStock ? "Add to Cart" : "Out of Stock"}
                </button>

                <button
                  type="button"
                  className="icon-button"
                  aria-pressed={wishlisted}
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  onClick={() => {
                    toggleWishlist(product.id);
                    showToast(
                      wishlisted ? "Removed from wishlist" : "Added to wishlist",
                      wishlisted ? "info" : "success"
                    );
                  }}
                >
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill={wishlisted ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                  </svg>
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    addToCart(
                      {
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                      },
                      qty
                    );
                    showToast("Added to cart — choose checkout when ready.");
                  }}
                  disabled={!inStock}
                >
                  Buy Now
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { icon: "M3 10h18M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z", title: "Cash on Delivery", text: "Pay on delivery" },
                  { icon: "M4 7h16M4 12h16M4 17h10", title: "Fast Delivery", text: "2–4 days in major cities" },
                  { icon: "M3 10h18M7 15v5m5-5v5m5-5v5", title: "Easy Returns", text: "30-day return window" },
                ].map((item) => (
                  <div key={item.title} className="rounded-xl border p-4" style={{ borderColor: "var(--brand-line)", background: "var(--brand-surface)" }}>
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "var(--brand-pink)" }}>
                      <path d={item.icon} />
                    </svg>
                    <p className="text-sm font-bold mt-2" style={{ color: "var(--brand-navy)" }}>{item.title}</p>
                    <p className="text-xs mt-1" style={{ color: "var(--brand-muted)" }}>{item.text}</p>
                  </div>
                ))}
              </div>

              {product.specs && product.specs.length > 0 && (
                <div className="mt-6">
                  <h2 className="font-extrabold" style={{ color: "var(--brand-navy)" }}>Specifications</h2>
                  <dl className="mt-3 divide-y rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex justify-between gap-4 px-4 py-3 text-sm">
                        <dt style={{ color: "var(--brand-muted)" }}>{spec.label}</dt>
                        <dd className="text-right font-medium" style={{ color: "var(--brand-navy)" }}>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-6">
                <label className="label" htmlFor="pd-notes">Delivery notes (optional)</label>
                <textarea
                  id="pd-notes"
                  rows={2}
                  className="textarea mt-1"
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Building, plot or phone number to help delivery"
                />
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="section-sm" style={{ background: "var(--brand-surface)" }}>
            <div className="container-app">
              <div className="section-head">
                <h2 className="section-head-title">You may also <span>like</span></h2>
                <Link href="/shop" className="section-head-link">
                  Browse all products
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
