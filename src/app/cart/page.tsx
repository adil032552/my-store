"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, total, count, removeFromCart, updateQuantity, clearCart } = useCart();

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
            <Link href="/cart" className="text-[var(--color-primary)] font-medium">Cart</Link>
            <Link href="/auth" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Login</Link>
          </div>
        </div>
      </nav>

      {/* ===== PAGE HEADER ===== */}
      <section className="bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-navy-light)] py-12">
        <div className="container-premium">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Shopping Cart</h1>
          <p className="text-gray-300">{count} item{count !== 1 ? "s" : ""} in your cart</p>
        </div>
      </section>

      <div className="container-premium py-10">
        {count === 0 ? (
          <div className="text-center py-20">
            <div className="text-7xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-3">Your cart is empty</h2>
            <p className="text-[var(--color-body-light)] mb-8">Looks like you haven't added anything yet.</p>
            <Link href="/shop" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="card p-4 flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                  <div className="flex-1">
                    <h3 className="font-bold text-[var(--color-navy)]">{item.name}</h3>
                    <p className="text-[var(--color-primary)] font-semibold">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      className="w-9 h-9 rounded-lg border border-[var(--color-surface-dark)] hover:bg-[var(--color-surface)] flex items-center justify-center font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      className="w-9 h-9 rounded-lg border border-[var(--color-surface-dark)] hover:bg-[var(--color-surface)] flex items-center justify-center font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right min-w-[80px]">
                    <p className="font-bold text-[var(--color-navy)]">${(item.price * item.quantity).toFixed(2)}</p>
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

            {/* Summary */}
            <div className="card p-6 h-fit sticky top-24">
              <h3 className="text-lg font-bold text-[var(--color-navy)] mb-4">Order Summary</h3>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-[var(--color-body)]">
                  <span>Subtotal</span>
                  <span className="font-medium">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[var(--color-body)]">
                  <span>Shipping</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="border-t border-[var(--color-surface-dark)] pt-3 flex justify-between">
                  <span className="text-lg font-bold text-[var(--color-navy)]">Total</span>
                  <span className="text-lg font-bold text-[var(--color-primary)]">${total.toFixed(2)}</span>
                </div>
              </div>
              <Link href="/payment" className="btn-primary w-full text-center block">
                Proceed to Checkout
              </Link>
              <button
                onClick={() => clearCart()}
                className="w-full mt-3 py-3 border-2 border-[var(--color-surface-dark)] text-[var(--color-body)] rounded-xl font-medium hover:border-red-300 hover:text-red-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
