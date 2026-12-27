"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";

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
      <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--wp-color-surface)]">
        <div className="card p-10 text-center max-w-md w-full">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-4xl">✅</div>
          <h2 className="text-2xl font-bold text-[var(--wp-color-heading)] mb-2">Order Placed!</h2>
          <p className="text-[var(--wp-color-body)] mb-6">Thank you for your purchase. Your order has been confirmed.</p>
          <Link href="/" className="btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="page-header-band">
        <div className="container-narrow">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-pure-white)] mb-2">Checkout</h1>
          <p className="text-[var(--wp-color-secondary-accent)]">Complete your order</p>
        </div>
      </section>

      <div className="container-narrow py-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-4">Order Summary</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.productId} className="flex justify-between items-center border-b border-[var(--wp-color-outline)] pb-2 last:border-0">
                  <div>
                    <span className="text-sm font-medium text-[var(--wp-color-heading)]">{item.name}</span>
                    <br />
                    <span className="text-xs text-[var(--wp-color-body)]">{item.quantity} × ${item.price.toFixed(2)}</span>
                  </div>
                  <span className="font-bold text-[var(--wp-color-heading)]">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--wp-color-outline)] flex justify-between items-center">
              <span className="font-bold text-[var(--wp-color-heading)]">Total</span>
              <span className="font-bold text-[var(--wp-color-primary)] text-xl">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-4">Shipping Details</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Full Name</label>
                <input type="text" required className="input-premium" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Email</label>
                <input type="email" required className="input-premium" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Address</label>
                <textarea required rows={3} className="input-premium" placeholder="123 Main St, City, Country" />
              </div>
              <button type="submit" className="btn-primary w-full">Place Order</button>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
