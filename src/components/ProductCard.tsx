"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { StoreProduct } from "@/lib/catalog";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useToast } from "@/lib/toast-context";
import { discountPercent, formatPKRSign, formatPKR } from "@/lib/format";

type QuickViewProps = {
  product: StoreProduct;
  onClose: () => void;
};

function QuickView({ product, onClose }: QuickViewProps) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="grid grid-cols-1 sm:grid-cols-2">
          <div className="product-card__media rounded-none h-full">
            <Image src={product.image} alt={product.name} width={600} height={600} className="object-cover" />
          </div>
          <div className="p-6">
            <button
              type="button"
              onClick={onClose}
              className="icon-button float-right -mt-2 -mr-2"
              aria-label="Close quick view"
            >
              ✕
            </button>
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-pink)" }}>
              {product.category}
            </p>
            <h3 className="mt-2 text-xl font-extrabold text-navy">{product.name}</h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-yellow-500">★ {product.rating.toFixed(1)}</span>
              <span className="text-xs text-muted">({product.reviewCount} reviews)</span>
              <span className="text-xs text-muted">· {product.stock} in stock</span>
            </div>
            <p className="mt-3 text-sm" style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
              {product.shortDescription}
            </p>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)" }}>
                {formatPKRSign(product.price)}
              </span>
              {product.originalPrice !== null && product.originalPrice > product.price && (
                <>
                  <span className="text-sm line-through" style={{ color: "var(--brand-muted)" }}>
                    {formatPKR(product.originalPrice)}
                  </span>
                  <span className="badge badge-green">
                    {discountPercent(product.price, product.originalPrice)}% off
                  </span>
                </>
              )}
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                className="btn btn-primary flex-1"
                onClick={() => {
                  addToCart(
                    {
                      productId: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                    },
                    1
                  );
                  showToast(`${product.name} added to cart`);
                  onClose();
                }}
              >
                Add to Cart
              </button>
              <Link href={`/shop/${product.id}`} className="btn btn-outline" onClick={onClose}>
                Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductCard({ product }: { product: StoreProduct }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [quickView, setQuickView] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const off = product.originalPrice ? discountPercent(product.price, product.originalPrice) : 0;
  const inStock = product.stock > 0;

  return (
    <>
      <article className="product-card">
        <div className="product-card__media">
          <Link href={`/shop/${product.id}`} aria-label={`View ${product.name}`}>
            <Image
              src={product.image}
              alt={product.name}
              width={600}
              height={600}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="h-full w-full object-cover"
            />
          </Link>

          {!inStock && (
            <span className="absolute left-3 top-3 badge badge-navy">Out of stock</span>
          )}
          {off > 0 && inStock && (
            <span className="absolute left-3 top-3 badge badge-pink">{off}% OFF</span>
          )}

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              className="icon-button"
              aria-pressed={wishlisted}
              aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
              onClick={() => {
                toggleWishlist(product.id);
                showToast(
                  wishlisted
                    ? "Removed from wishlist"
                    : "Added to wishlist",
                  wishlisted ? "info" : "success"
                );
              }}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={wishlisted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              </svg>
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={`Quick view ${product.name}`}
              onClick={() => setQuickView(true)}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="product-card__body">
          <Link
            href={`/shop/${product.id}`}
            className="product-card__title"
            style={{ color: "inherit", textDecoration: "none" }}
          >
            {product.name}
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-yellow-500" style={{ fontSize: "var(--text-xs)" }}>★</span>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--brand-muted)" }}>
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
            <span
              className={inStock ? "badge badge-green" : "badge badge-gray"}
              style={{ marginLeft: "auto" }}
            >
              {inStock ? "In stock" : "Sold out"}
            </span>
          </div>

          <div className="product-card__price">
            <span className="product-card__price-now">{formatPKRSign(product.price)}</span>
            {product.originalPrice !== null && product.originalPrice > product.price && (
              <span className="product-card__price-old">{formatPKR(product.originalPrice)}</span>
            )}
          </div>

          <div className="product-card__actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!inStock}
              onClick={() => {
                addToCart(
                  {
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                  },
                  1
                );
                showToast(`${product.name} added to cart`);
              }}
            >
              Add to Cart
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label={`Quick view ${product.name}`}
              onClick={() => setQuickView(true)}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        </div>
      </article>

      {quickView && <QuickView product={product} onClose={() => setQuickView(false)} />}
    </>
  );
}
