"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING_FEE, formatPKR, getShippingFee } from "@/lib/format";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  payment: "cod" | "bank";
};

const emptyForm: FormState = { name: "", email: "", phone: "", address: "", city: "", payment: "cod" };

export default function CheckoutPage() {
  const router = useRouter();
  const { items, total, count, clearCart } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [order, setOrder] = useState<{ id: string; total: number } | null>(null);

  const shipping = useMemo(() => getShippingFee(total), [total]);
  const grandTotal = total + shipping;
  const progress = Math.min(100, Math.round((total / FREE_SHIPPING_THRESHOLD) * 100));

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 3) next.name = "Please enter your full name (at least 3 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!/^\+?[0-9]{10,15}$/.test(form.phone.replace(/[\s-]/g, ""))) next.phone = "Please enter a valid phone number (10–15 digits).";
    if (!form.address.trim() || form.address.trim().length < 10) next.address = "Please enter your full address (at least 10 characters).";
    if (!form.city.trim() || form.city.trim().length < 2) next.city = "Please enter your city.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (count === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }
    if (!validate()) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }
    const orderId = `MS-${Date.now().toString(36).toUpperCase()}`;
    setOrder({ id: orderId, total: grandTotal });
    clearCart();
    showToast("Order placed — please keep this order number.");
  };

  if (order) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center px-4 py-16">
          <div className="w-full max-w-lg text-center">
            <div
              className="mx-auto mb-6 flex items-center justify-center rounded-full"
              style={{ width: 84, height: 84, background: "rgba(15,157,88,0.12)", color: "#0b7a43" }}
            >
              <svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold" style={{ color: "var(--brand-navy)", letterSpacing: "-0.02em" }}>
              Order received
            </h1>
            <p className="mt-3 text-sm" style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
              Thanks for shopping with Marwat Shop. Your order number is <strong>{order.id}</strong>.
              {form.payment === "cod" ? " You will pay by Cash on Delivery when your parcel arrives." : " We have received your bank-transfer request."}
              {" "}Our team will confirm by email or WhatsApp shortly.
            </p>
            <div className="mt-6 rounded-xl bg-white border p-4 text-left text-sm" style={{ borderColor: "var(--brand-line)" }}>
              <p className="font-bold" style={{ color: "var(--brand-navy)" }}>Order summary</p>
              <div className="mt-2 flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Subtotal</span>
                <span>{formatPKR(total)}</span>
              </div>
              <div className="mt-1 flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Delivery</span>
                <span>{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
              </div>
              <div className="mt-2 flex justify-between font-bold" style={{ color: "var(--brand-navy)" }}>
                <span>Total</span>
                <span>{formatPKR(order.total)}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/shop" className="btn btn-primary">Continue shopping</Link>
              <Link href="/account" className="btn btn-outline">Track my order</Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Checkout</h1>
            <p>Complete your order. Cash on Delivery is available on all orders — no card or online payment needed.</p>
          </div>
        </section>

        <div className="container-narrow py-10">
          {count === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-xl font-bold" style={{ color: "var(--brand-navy)" }}>Your cart is empty</h2>
              <p className="text-sm mt-2" style={{ color: "var(--brand-muted)" }}>Add a few products before checking out.</p>
              <Link href="/shop" className="btn btn-primary mt-6">Go shopping</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
              <div>
                <form onSubmit={handleSubmit} noValidate>
                  <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                    <h2 className="font-extrabold text-lg" style={{ color: "var(--brand-navy)" }}>Delivery details</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                      <div className="sm:col-span-2">
                        <label className="label" htmlFor="co-name">Full name</label>
                        <input
                          id="co-name"
                          className="input"
                          value={form.name}
                          onChange={(event) => setField("name", event.target.value)}
                          aria-invalid={errors.name ? "true" : "false"}
                          placeholder="Ali Khan"
                        />
                        {errors.name && <p className="input-error mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="label" htmlFor="co-email">Email</label>
                        <input
                          id="co-email"
                          type="email"
                          className="input"
                          value={form.email}
                          onChange={(event) => setField("email", event.target.value)}
                          aria-invalid={errors.email ? "true" : "false"}
                          placeholder="you@example.com"
                        />
                        {errors.email && <p className="input-error mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="label" htmlFor="co-phone">Phone / WhatsApp</label>
                        <input
                          id="co-phone"
                          type="tel"
                          className="input"
                          value={form.phone}
                          onChange={(event) => setField("phone", event.target.value)}
                          aria-invalid={errors.phone ? "true" : "false"}
                          placeholder="0300 1234567"
                        />
                        {errors.phone && <p className="input-error mt-1">{errors.phone}</p>}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="label" htmlFor="co-address">Street address</label>
                        <textarea
                          id="co-address"
                          rows={3}
                          className="textarea"
                          value={form.address}
                          onChange={(event) => setField("address", event.target.value)}
                          aria-invalid={errors.address ? "true" : "false"}
                          placeholder="Flat/Plot, Street, Area"
                        />
                        {errors.address && <p className="input-error mt-1">{errors.address}</p>}
                      </div>
                      <div className="sm:col-span-2">
                        <label className="label" htmlFor="co-city">City</label>
                        <input
                          id="co-city"
                          className="input"
                          value={form.city}
                          onChange={(event) => setField("city", event.target.value)}
                          aria-invalid={errors.city ? "true" : "false"}
                          placeholder="Lahore"
                        />
                        {errors.city && <p className="input-error mt-1">{errors.city}</p>}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border p-6 mt-6" style={{ borderColor: "var(--brand-line)" }}>
                    <h2 className="font-extrabold text-lg" style={{ color: "var(--brand-navy)" }}>Payment method</h2>
                    <div className="mt-4 space-y-3">
                      <label
                        className="flex items-start gap-3 rounded-xl border p-4 cursor-pointer"
                        style={{ borderColor: form.payment === "cod" ? "var(--brand-pink)" : "var(--brand-line)", background: form.payment === "cod" ? "rgba(242,66,180,0.06)" : "#fff" }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="cod"
                          checked={form.payment === "cod"}
                          onChange={() => setField("payment", "cod")}
                          className="mt-1"
                        />
                        <span>
                          <span className="font-bold block text-sm" style={{ color: "var(--brand-navy)" }}>Cash on Delivery (COD)</span>
                          <span className="text-xs" style={{ color: "var(--brand-muted)" }}>Pay in cash when your parcel arrives. Best option for most orders.</span>
                        </span>
                      </label>
                      <label
                        className="flex items-start gap-3 rounded-xl border p-4 cursor-pointer"
                        style={{ borderColor: form.payment === "bank" ? "var(--brand-pink)" : "var(--brand-line)", background: form.payment === "bank" ? "rgba(242,66,180,0.06)" : "#fff" }}
                      >
                        <input
                          type="radio"
                          name="payment"
                          value="bank"
                          checked={form.payment === "bank"}
                          onChange={() => setField("payment", "bank")}
                          className="mt-1"
                        />
                        <span>
                          <span className="font-bold block text-sm" style={{ color: "var(--brand-navy)" }}>Bank transfer</span>
                          <span className="text-xs" style={{ color: "var(--brand-muted)" }}>We will share account details after you submit this form.</span>
                        </span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg w-full mt-6">
                    Place order · {formatPKR(grandTotal)}
                  </button>
                </form>
              </div>

              <aside className="lg:sticky lg:top-32">
                <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                  <h2 className="font-extrabold text-lg" style={{ color: "var(--brand-navy)" }}>Order summary</h2>
                  <ul className="mt-4 space-y-3 text-sm">
                    {items.map((item) => (
                      <li key={item.productId} className="flex gap-3">
                        <span className="font-bold" style={{ color: "var(--brand-navy)" }}>{formatPKR(item.price * item.quantity)}</span>
                        <span style={{ color: "var(--brand-body)", lineHeight: 1.5 }}>
                          {item.name} <span style={{ color: "var(--brand-muted)" }}>× {item.quantity}</span>
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-4 border-t" style={{ borderColor: "var(--brand-line)" }}>
                    <div className="flex justify-between text-sm">
                      <span style={{ color: "var(--brand-body)" }}>Subtotal</span>
                      <span style={{ color: "var(--brand-navy)", fontWeight: 600 }}>{formatPKR(total)}</span>
                    </div>
                    <div className="mt-1 flex justify-between text-sm">
                      <span style={{ color: "var(--brand-body)" }}>Delivery</span>
                      <span style={{ color: total >= FREE_SHIPPING_THRESHOLD ? "#0b7a43" : "var(--brand-navy)", fontWeight: 600 }}>
                        {shipping === 0 ? "Free" : formatPKR(shipping)}
                      </span>
                    </div>
                    {total > 0 && total < FREE_SHIPPING_THRESHOLD && (
                      <p className="mt-3 text-xs" style={{ color: "var(--brand-muted)" }}>
                        Add Rs. {FREE_SHIPPING_THRESHOLD - total} more for free delivery.
                      </p>
                    )}
                    <div className="mt-3 flex justify-between font-extrabold" style={{ color: "var(--brand-navy)" }}>
                      <span>Total</span>
                      <span style={{ color: "var(--brand-pink)" }}>{formatPKR(grandTotal)}</span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
                    Flat delivery fee Rs. {FLAT_SHIPPING_FEE} under Rs. {FREE_SHIPPING_THRESHOLD}. Orders are
                    dispatched within 1–2 business days.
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
