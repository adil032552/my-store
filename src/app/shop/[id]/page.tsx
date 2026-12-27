"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();
  const [qty, setQty] = React.useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-6">😕</div>
          <h1 className="text-2xl font-bold text-[var(--color-navy)] mb-2">Product not found</h1>
          <Link href="/shop" className="btn-primary">Back to shop</Link>
        </div>
      </div>
    );
  }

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
            <Link href="/auth" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Login</Link>
          </div>
        </div>
      </nav>

      <div className="container-premium py-8">
        <Link href="/shop" className="text-[var(--color-primary)] hover:underline mb-6 inline-flex items-center gap-1 font-medium">
          ← Back to shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-4">
          {/* Image */}
          <div className="card overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[480px] object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <span className="badge badge-primary w-fit mb-3">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-navy)] mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex text-[var(--color-gold)]">
                {"★".repeat(Math.round(product.rating))}
                <span className="text-gray-300">{"★".repeat(5 - Math.round(product.rating))}</span>
              </div>
              <span className="text-sm text-[var(--color-body-light)]">{product.rating} rating</span>
            </div>

            <p className="text-3xl font-extrabold text-[var(--color-primary)] mb-6">
              ${product.price.toFixed(2)}
            </p>

            <p className="text-[var(--color-body)] leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-center gap-2 mb-6">
              <span className="text-sm font-medium text-[var(--color-body-light)]">Availability:</span>
              {product.stock > 0 ? (
                <span className="badge badge-gold">{product.stock} in stock</span>
              ) : (
                <span className="badge bg-red-100 text-red-600">Out of stock</span>
              )}
            </div>

            {/* Quantity + Add to Cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border-2 border-[var(--color-surface-dark)] rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-3 hover:bg-[var(--color-surface)] transition-colors font-bold text-[var(--color-navy)]"
                >
                  −
                </button>
                <span className="px-5 py-3 font-bold text-[var(--color-navy)]">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="px-4 py-3 hover:bg-[var(--color-surface)] transition-colors font-bold text-[var(--color-navy)]"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image }, qty)}
                disabled={product.stock === 0}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Add to Cart
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { icon: "🚚", label: "Free Shipping" },
                { icon: "🔒", label: "Secure Pay" },
                { icon: "↩️", label: "Easy Returns" },
              ].map((t) => (
                <div key={t.label} className="text-center p-3 rounded-xl bg-[var(--color-surface)]">
                  <div className="text-xl mb-1">{t.icon}</div>
                  <p className="text-xs font-medium text-[var(--color-body)]">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
