"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING_FEE, formatPKR, getShippingFee } from "@/lib/format";

export default function CartPage() {
  const { items, total, count, removeFromCart, updateQuantity, clearCart } = useCart();
  const { showToast } = useToast();
  const [notice, setNotice] = useState("");

  const shipping = useMemo(() => getShippingFee(total), [total]);
  const grandTotal = total + shipping;

  const handleRemove = (productId: string) => {
    removeFromCart(productId);
    setNotice("Item removed from your cart.");
  };

  const handleClear = () => {
    clearCart();
    setNotice("Your cart has been cleared.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Shopping Cart</h1>
            <p>
              {count} item{count === 1 ? "" : "s"} in your cart · Prices in PKR · Cash on Delivery available
            </p>
          </div>
        </section>

        <div className="container-narrow py-10">
          {count === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold" style={{ color: "var(--brand-navy)" }}>Your cart is empty</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>Looks like you haven&apos;t added anything yet.</p>
              <Link href="/shop" className="btn btn-primary mt-6">Start shopping</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
              <div>
                {notice && (
                  <div
                    className="mb-4 rounded-xl border px-4 py-3 text-sm"
                    style={{ borderColor: "rgba(15,157,88,0.35)", background: "rgba(15,157,88,0.08)", color: "#0b7a43" }}
                    role="status"
                  >
                    {notice}
                  </div>
                )}

                <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
                  {items.map((item) => (
                    <div
                      key={item.productId}
                      className="flex flex-col sm:flex-row sm:items-center gap-4 p-4"
                      style={{ borderBottom: "1px solid var(--brand-line)" }}
                    >
                      <Link href={`/shop/${item.productId}`} className="block w-20 h-20 overflow-hidden rounded-lg bg-[var(--brand-surface)] flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link href={`/shop/${item.productId}`} className="text-sm font-semibold" style={{ color: "var(--brand-navy)" }}>
                          {item.name}
                        </Link>
                        <p className="text-sm mt-1" style={{ color: "var(--brand-pink)" }}>{formatPKR(item.price)} each</p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="w-9 h-9 rounded-lg border flex items-center justify-center font-bold"
                          style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold" style={{ color: "var(--brand-navy)" }} aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="w-9 h-9 rounded-lg border flex items-center justify-center font-bold"
                          style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right sm:w-32">
                        <p className="font-bold" style={{ color: "var(--brand-navy)" }}>{formatPKR(item.price * item.quantity)}</p>
                        <button
                          type="button"
                          className="text-xs mt-1"
                          style={{ color: "var(--brand-danger)" }}
                          onClick={() => handleRemove(item.productId)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <button
                    type="button"
                    className="text-sm font-semibold"
                    style={{ color: "var(--brand-muted)" }}
                    onClick={handleClear}
                  >
                    Clear cart
                  </button>
                  <Link href="/shop" className="text-sm font-semibold" style={{ color: "var(--brand-pink)" }}>
                    Continue shopping
                  </Link>
                </div>
              </div>

              <aside className="lg:sticky lg:top-32">
                <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                  <h2 className="text-lg font-extrabold" style={{ color: "var(--brand-navy)" }}>Order summary</h2>
                  <div className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span style={{ color: "var(--brand-body)" }}>Subtotal</span>
                      <span style={{ color: "var(--brand-navy)", fontWeight: 600 }}>{formatPKR(total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span style={{ color: "var(--brand-body)" }}>Delivery</span>
                      <span style={{ color: total >= FREE_SHIPPING_THRESHOLD ? "#0b7a43" : "var(--brand-navy)", fontWeight: 600 }}>
                        {shipping === 0 ? "Free" : formatPKR(shipping)}
                      </span>
                    </div>
                    {total > 0 && total < FREE_SHIPPING_THRESHOLD && (
                      <p className="text-xs pt-1" style={{ color: "var(--brand-muted)" }}>
                        Add Rs. {FREE_SHIPPING_THRESHOLD - total} more for free delivery.
                      </p>
                    )}
                    <div className="mt-2 flex justify-between pt-2 border-t" style={{ borderColor: "var(--brand-line)" }}>
                      <span className="font-bold" style={{ color: "var(--brand-navy)" }}>Total</span>
                      <span className="font-extrabold" style={{ color: "var(--brand-pink)" }}>{formatPKR(grandTotal)}</span>
                    </div>
                  </div>

                  <Link href="/checkout" className="btn btn-primary btn-lg w-full mt-5">
                    Proceed to checkout
                  </Link>
                  <p className="mt-3 text-xs" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
                    Flat delivery fee Rs. {FLAT_SHIPPING_FEE} under Rs. {FREE_SHIPPING_THRESHOLD}. You pay in cash on
                    delivery or by bank transfer — choose at checkout.
                  </p>
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
