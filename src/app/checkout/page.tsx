"use client";

import React, { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";
import { useToast } from "@/lib/toast-context";
import { useAuth } from "@/lib/auth-context";
import { FREE_SHIPPING_THRESHOLD, FLAT_SHIPPING_FEE, formatPKR, getShippingFee } from "@/lib/format";

type FormState = {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  payment: "cod" | "bank";
};

type OrderConfirmation = {
  id: string;
  orderNumber: string;
  email: string;
  phone: string;
  fullName: string;
  address1: string;
  city: string;
  province: string;
  country: string;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
  subtotal: number;
  shippingFee: number;
  discountTotal: number;
  total: number;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  createdAt: string;
};

const emptyForm: FormState = { name: "", email: "", phone: "", address: "", city: "", payment: "cod" };

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, total, count, clearCart } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [order, setOrder] = useState<OrderConfirmation | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || "",
      }));
    }
  }, [user]);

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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (count === 0) {
      showToast("Your cart is empty.", "error");
      return;
    }
    if (!validate()) {
      showToast("Please fix the highlighted fields.", "error");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        address1: form.address.trim(),
        address2: "",
        city: form.city.trim(),
        province: "Punjab",
        postalCode: "",
        country: "Pakistan",
        notes: "",
        paymentMethod: form.payment === "cod" ? "CASH_ON_DELIVERY" : "BANK_TRANSFER",
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Could not place order. Please check stock.", "error");
        setLoading(false);
        return;
      }

      // Order successfully created in database — use server data only
      setOrder({
        id: data.order.id,
        orderNumber: data.order.orderNumber,
        email: data.order.email,
        phone: data.order.phone,
        fullName: data.order.fullName,
        address1: data.order.address1,
        city: data.order.city,
        province: data.order.province,
        country: data.order.country,
        paymentMethod: data.order.paymentMethod,
        paymentStatus: data.order.paymentStatus,
        status: data.order.status,
        subtotal: data.order.subtotal,
        shippingFee: data.order.shippingFee,
        discountTotal: data.order.discountTotal,
        total: data.order.total,
        items: data.order.items.map((item: any) => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          lineTotal: item.lineTotal,
        })),
        createdAt: data.order.createdAt,
      });
      await clearCart();
      showToast("Order placed successfully!");
    } catch {
      showToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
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
              Order placed successfully
            </h1>
            <p className="mt-3 text-sm" style={{ color: "var(--brand-body)", lineHeight: 1.7 }}>
              Thank you for shopping with Marwat Shop. Your order number is <strong>{order.orderNumber}</strong>.
              {order.paymentMethod === "CASH_ON_DELIVERY" ? " You will pay by Cash on Delivery when your parcel arrives." : " We have received your bank transfer request."}
            </p>
            <div className="mt-6 rounded-xl bg-white border p-6 text-left text-sm" style={{ borderColor: "var(--brand-line)" }}>
              <p className="font-bold mb-4" style={{ color: "var(--brand-navy)" }}>Order summary</p>
              <div className="mt-2 flex justify-between text-sm">
                <span style={{ color: "var(--brand-muted)" }}>Subtotal</span>
                <span>{formatPKR(order.subtotal)}</span>
              </div>
              {order.discountTotal > 0 && (
                <div className="mt-1 flex justify-between text-sm">
                  <span style={{ color: "var(--brand-muted)" }}>Discount</span>
                  <span className="text-green-600">- {formatPKR(order.discountTotal)}</span>
                </div>
              )}
              <div className="mt-1 flex justify-between text-sm">
                <span style={{ color: "var(--brand-muted)" }}>Shipping</span>
                <span>{order.shippingFee === 0 ? "Free" : formatPKR(order.shippingFee)}</span>
              </div>
              <div className="mt-3 pt-3 border-t flex justify-between font-bold" style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}>
                <span>Total</span>
                <span style={{ color: "var(--brand-pink)" }}>{formatPKR(order.total)}</span>
              </div>
              <div className="mt-4 flex justify-between text-xs">
                <span style={{ color: "var(--brand-muted)" }}>Payment</span>
                <span className="badge badge-pink" style={{ fontSize: "var(--text-xs)" }}>
                  {order.paymentMethod === "CASH_ON_DELIVERY" ? "Cash on Delivery" : "Bank Transfer"}
                </span>
              </div>
              <div className="mt-4 flex justify-between text-xs">
                <span style={{ color: "var(--brand-muted)" }}>Order status</span>
                <span className="badge badge-green">{order.status}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/shop" className="btn btn-primary">Continue shopping</Link>
              <Link href="/account" className="btn btn-outline">View my orders</Link>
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
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Secure checkout · Cash on Delivery &amp; Bank Transfer
            </p>
          </div>
        </section>

        <div className="container-narrow py-10">
          {count === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-bold" style={{ color: "var(--brand-navy)" }}>Your cart is empty</h2>
              <p className="mt-2 text-sm" style={{ color: "var(--brand-muted)" }}>Add items to your cart before proceeding to checkout.</p>
              <Link href="/shop" className="btn btn-primary mt-6">Shop now</Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
              <div className="space-y-6">
                <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                  <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Shipping information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase mb-1" style={{ color: "var(--brand-navy)" }}>Full Name</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setField("name", e.target.value)}
                        placeholder="Muhammad Marwat"
                        className="input w-full"
                      />
                      {errors.name && <p className="text-xs mt-1 text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase mb-1" style={{ color: "var(--brand-navy)" }}>Email Address</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setField("email", e.target.value)}
                        placeholder="name@example.com"
                        className="input w-full"
                      />
                      {errors.email && <p className="text-xs mt-1 text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase mb-1" style={{ color: "var(--brand-navy)" }}>Phone Number</label>
                      <input
                        type="text"
                        value={form.phone}
                        onChange={(e) => setField("phone", e.target.value)}
                        placeholder="03001234567"
                        className="input w-full"
                      />
                      {errors.phone && <p className="text-xs mt-1 text-red-600">{errors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase mb-1" style={{ color: "var(--brand-navy)" }}>City</label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setField("city", e.target.value)}
                        placeholder="Islamabad / Peshawar"
                        className="input w-full"
                      />
                      {errors.city && <p className="text-xs mt-1 text-red-600">{errors.city}</p>}
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-xs font-semibold uppercase mb-1" style={{ color: "var(--brand-navy)" }}>Delivery Address</label>
                    <input
                      type="text"
                      value={form.address}
                      onChange={(e) => setField("address", e.target.value)}
                      placeholder="House #123, Street #4, Sector G-9/2"
                      className="input w-full"
                    />
                    {errors.address && <p className="text-xs mt-1 text-red-600">{errors.address}</p>}
                  </div>
                </div>

                <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                  <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Payment method</h2>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer" style={{ borderColor: form.payment === "cod" ? "var(--brand-pink)" : "var(--brand-line)" }}>
                      <input
                        type="radio"
                        name="payment"
                        checked={form.payment === "cod"}
                        onChange={() => setForm((prev) => ({ ...prev, payment: "cod" }))}
                      />
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>Cash on Delivery (COD)</p>
                        <p className="text-xs text-[var(--brand-muted)]">Pay securely with cash when your package arrives at your door.</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-4 rounded-xl border cursor-pointer" style={{ borderColor: form.payment === "bank" ? "var(--brand-pink)" : "var(--brand-line)" }}>
                      <input
                        type="radio"
                        name="payment"
                        checked={form.payment === "bank"}
                        onChange={() => setForm((prev) => ({ ...prev, payment: "bank" }))}
                      />
                      <div>
                        <p className="font-semibold text-sm" style={{ color: "var(--brand-navy)" }}>Direct Bank Transfer</p>
                        <p className="text-xs text-[var(--brand-muted)]">Transfer funds directly to our bank account. Instructions provided after order.</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border p-6 sticky top-24" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Order summary</h2>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.productId} className="flex items-center justify-between text-sm">
                      <span className="line-clamp-1 pr-2" style={{ color: "var(--brand-body)" }}>
                        {item.name} × {item.quantity}
                      </span>
                      <span className="font-semibold flex-shrink-0" style={{ color: "var(--brand-navy)" }}>
                        {formatPKR(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t my-4" style={{ borderColor: "var(--brand-line)" }} />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span style={{ color: "var(--brand-muted)" }}>Subtotal</span>
                    <span className="font-semibold">{formatPKR(total)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--brand-muted)" }}>Shipping</span>
                    <span className="font-semibold">{shipping === 0 ? "Free" : formatPKR(shipping)}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold pt-2 border-t" style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}>
                    <span>Total</span>
                    <span style={{ color: "var(--brand-pink)" }}>{formatPKR(grandTotal)}</span>
                  </div>
                </div>

                <button type="submit" disabled={loading} className="btn btn-primary w-full mt-6 py-3 font-bold">
                  {loading ? "Processing..." : `Place Order (${formatPKR(grandTotal)})`}
                </button>
              </div>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
