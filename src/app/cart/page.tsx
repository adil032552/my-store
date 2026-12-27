"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, total, count, removeFromCart, updateQuantity, clearCart } = useCart();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="page-header-band">
        <div className="container-narrow">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-pure-white)] mb-2">Shopping Cart</h1>
          <p className="text-[var(--wp-color-secondary-accent)]">{count} item{count !== 1 ? "s" : ""} in your cart</p>
        </div>
      </section>

      <div className="container-narrow py-10 flex-1">
        {count === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-[var(--wp-color-heading)] mb-3">Your cart is empty</h2>
            <p className="text-[var(--wp-color-body)] mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="card p-4 flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h3 className="font-bold text-[var(--wp-color-heading)]">{item.name}</h3>
                    <p className="text-[var(--wp-color-primary)] font-semibold">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-9 h-9 rounded-lg border border-[var(--wp-color-outline)] hover:bg-[var(--wp-color-surface)] flex items-center justify-center font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold text-[var(--wp-color-heading)]">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-9 h-9 rounded-lg border border-[var(--wp-color-outline)] hover:bg-[var(--wp-color-surface)] flex items-center justify-center font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <p className="font-bold text-[var(--wp-color-heading)]">${(item.price * item.quantity).toFixed(2)}</p>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-sm text-red-500 hover:text-red-700 transition-colors mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="card p-6 h-fit sticky top-24">
              <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-[var(--wp-color-body)]">
                  <span>Subtotal</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--wp-color-body)]">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="border-t border-[var(--wp-color-outline)] pt-3 flex justify-between">
                  <span className="text-lg font-bold text-[var(--wp-color-heading)]">Total</span>
                  <span className="text-lg font-bold text-[var(--wp-color-primary)]">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/payment" className="btn-primary w-full text-center block">
                Proceed to Checkout
              </Link>
              <button
                onClick={() => clearCart()}
                className="w-full mt-3 py-3 border-2 border-[var(--wp-color-outline)] text-[var(--wp-color-body)] rounded-xl font-medium hover:border-red-300 hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
