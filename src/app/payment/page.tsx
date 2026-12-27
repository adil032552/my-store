"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";

export default function PaymentPage() {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const [processing, setProcessing] = React.useState(false);
  const [paid, setPaid] = React.useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setPaid(true);
      clearCart();
    }, 2000);
  };

  if (paid) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 bg-[var(--wp-color-surface)]">
        <div className="card p-10 text-center max-w-md w-full">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-4xl">✅</div>
          <h2 className="text-2xl font-bold text-[var(--wp-color-heading)] mb-2">Payment Successful!</h2>
          <p className="text-[var(--wp-color-body)] mb-6">Thank you for your purchase. Your order has been confirmed.</p>
          <a href="/" className="btn-primary">Back to Home</a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="page-header-band">
        <div className="container-narrow">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-pure-white)] mb-2">Payment</h1>
          <p className="text-[var(--wp-color-secondary-accent)]">Complete your purchase securely</p>
        </div>
      </section>

      <div className="container-narrow py-10 flex-1">
        {!user && (
          <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <span>Please <a href="/auth" className="underline font-semibold">log in</a> to complete your purchase.</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-4">Order Summary</h3>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-4 pb-4 border-b border-[var(--wp-color-outline)] last:border-0">
                  <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-xl" />
                  <div className="flex-1">
                    <p className="font-semibold text-[var(--wp-color-heading)] text-sm">{item.name}</p>
                    <p className="text-xs text-[var(--wp-color-body)]">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-bold text-[var(--wp-color-heading)]">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[var(--wp-color-outline)] flex justify-between items-center">
              <span className="text-lg font-bold text-[var(--wp-color-heading)]">Total</span>
              <span className="text-2xl font-extrabold text-[var(--wp-color-primary)]">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-bold text-[var(--wp-color-heading)] mb-4">Card Details (Demo)</h3>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Card Number</label>
                <input type="text" placeholder="4242 4242 4242 4242" required className="input-premium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Expiry Date</label>
                  <input type="text" placeholder="MM/YY" required className="input-premium" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">CVC</label>
                  <input type="text" placeholder="123" required className="input-premium" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-[var(--wp-color-heading)] mb-2">Cardholder Name</label>
                <input type="text" placeholder="John Doe" required className="input-premium" />
              </div>
              <button type="submit" disabled={processing || items.length === 0} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
                {processing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </span>
                ) : (
                  `Pay $${total.toFixed(2)}`
                )}
              </button>
            </form>
            <p className="text-xs text-[var(--wp-color-body)] text-center mt-4">
              🔒 This is a demo. No real payment will be processed.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
