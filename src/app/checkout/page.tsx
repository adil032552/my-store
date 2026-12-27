"use client";

import React from "react";
import { useCart } from "@/lib/cart-context";
import Link from "next/link";

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--color-surface)]">
        <div className="card p-10 text-center max-w-md w-full">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-4xl">✅</div>
          <h2 className="text-2xl font-bold text-[var(--color-navy)] mb-2">Order Placed!</h2>
          <p className="text-[var(--color-body-light)] mb-6">Thank you for your purchase. Your order has been confirmed.</p>
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-navy-light)] py-12">
        <div className="container-premium">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Checkout</h1>
          <p className="text-gray-300">Complete your order</p>
        </div>
      </section>

      <div className="container-premium py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--color-navy)] mb-4">Order Summary</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between items-center border-b border-[var(--color-surface-dark)] pb-2 last:border-0">
                  <div>
                    <span className="text-sm font-medium text-[var(--color-navy)]">{item.name}</span>
                    <br />
                    <span className="text-xs text-[var(--color-body-light)]">{item.quantity} × ${item.price.toFixed(2)}</span>
                  </div>
                  <span className="font-bold text-[var(--color-navy)]">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--color-surface-dark)] flex justify-between items-center">
              <span className="font-bold text-[var(--color-navy)]">Total</span>
              <span className="font-bold text-[var(--color-primary)] text-xl">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--color-navy)] mb-4">Shipping Details</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Full Name</label>
                <input type="text" required className="input-premium" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Email</label>
                <input type="email" required className="input-premium" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--color-navy)] mb-2">Address</label>
                <textarea required rows={3} className="input-premium" placeholder="123 Main St, City, Country" />
              </div>
              <button type="submit" className="btn-primary w-full">
                Place Order
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
