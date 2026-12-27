"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();
  const [qty, setQty] = React.useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="text-7xl mb-6">😕</div>
            <h1 className="text-2xl font-bold text-[var(--wp-color-heading)] mb-2">Product not found</h1>
            <Link href="/shop" className="btn-primary">Back to shop</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <div className="container-narrow py-8 flex-1">
        <Link href="/shop" className="text-[var(--wp-color-primary)] hover:underline mb-6 inline-flex items-center gap-1 font-medium">
          ← Back to shop
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-4">
          <div className="card overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-[480px] object-cover" />
          </div>

          <div className="flex flex-col">
            <span className="badge badge-primary w-fit mb-3">{product.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-heading)] mb-3">{product.name}</h1>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex text-[var(--wp-color-secondary)]">
                {"★".repeat(Math.round(product.rating))}
                <span className="text-gray-300">{"★".repeat(5 - Math.round(product.rating))}</span>
              </div>
              <span className="text-sm text-[var(--wp-color-body)]">{product.rating} rating</span>
            </div>

            <p className="text-3xl font-extrabold text-[var(--wp-color-primary)] mb-6">${product.price.toFixed(2)}</p>

            <p className="text-[var(--wp-color-body)] leading-relaxed mb-6">{product.description}</p>

            <div className="flex items-center gap-2 mb-6">
              <span className="text-sm font-medium text-[var(--wp-color-body)]">Availability:</span>
              {product.stock > 0 ? (
                <span className="badge badge-gold">{product.stock} in stock</span>
              ) : (
                <span className="badge bg-red-100 text-red-600">Out of stock</span>
              )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border-2 border-[var(--wp-color-outline)] rounded-xl overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 hover:bg-[var(--wp-color-surface)] transition-colors font-bold text-[var(--wp-color-heading)]">
                  −
                </button>
                <span className="px-5 py-3 font-bold text-[var(--wp-color-heading)]">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} className="px-4 py-3 hover:bg-[var(--wp-color-surface)] transition-colors font-bold text-[var(--wp-color-heading)]">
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

            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { icon: "🚚", label: "Free Shipping" },
                { icon: "🔒", label: "Secure Pay" },
                { icon: "↩️", label: "Easy Returns" },
              ].map((t) => (
                <div key={t.label} className="text-center p-3 rounded-xl bg-[var(--wp-color-surface)] border border-[var(--wp-color-outline)]">
                  <div className="text-xl mb-1">{t.icon}</div>
                  <p className="text-xs font-medium text-[var(--wp-color-body)]">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
