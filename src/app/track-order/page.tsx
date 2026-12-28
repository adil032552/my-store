"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth } from "@/lib/auth-context";
import { formatPKR } from "@/lib/format";

type OrderStatusStep =
  | "PENDING"
  | "CONFIRMED"
  | "PACKED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

type TrackedOrder = {
  orderNumber: string;
  status: OrderStatusStep;
  paymentStatus: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
  items: Array<{
    productName: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
};

const STATUS_ORDER: OrderStatusStep[] = [
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "SHIPPED",
  "DELIVERED",
];

const STATUS_LABELS: Record<OrderStatusStep, string> = {
  PENDING: "Order Received",
  CONFIRMED: "Confirmed",
  PACKED: "Packed",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const STATUS_COLORS: Record<OrderStatusStep, string> = {
  PENDING: "var(--brand-pink)",
  CONFIRMED: "var(--brand-pink)",
  PACKED: "var(--brand-pink)",
  SHIPPED: "var(--brand-pink)",
  DELIVERED: "var(--brand-success)",
  CANCELLED: "var(--brand-danger)",
};

export default function TrackOrderPage() {
  const { user } = useAuth();
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setOrder(null);
    setLoading(true);

    try {
      const res = await fetch(
        `/api/track-order?orderNumber=${encodeURIComponent(orderNumber.trim())}&email=${encodeURIComponent(email.trim())}&phone=${encodeURIComponent(phone.trim())}`,
        { method: "GET", cache: "no-store" },
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Order not found. Please check your details.");
        setLoading(false);
        return;
      }
      setOrder({
        orderNumber: data.orderNumber,
        status: data.status,
        paymentStatus: data.paymentStatus,
        subtotal: data.subtotal,
        shippingFee: data.shippingFee,
        total: data.total,
        createdAt: data.createdAt,
        items: data.items,
      });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const statusIndex = order ? STATUS_ORDER.indexOf(order.status) : -1;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Track Order</h1>
            <p className="mt-1 text-sm" style={{ color: "var(--brand-body)" }}>
              Enter your order number and contact details to check the status of your order.
            </p>
          </div>
        </section>

        <div className="container-narrow py-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
              <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>
                Track Your Order
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <label className="label" htmlFor="track-order-number">Order Number</label>
                  <input
                    id="track-order-number"
                    type="text"
                    className="input w-full"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    placeholder="MS-20261228-A1B2C3"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="track-email">Email Address</label>
                  <input
                    id="track-email"
                    type="email"
                    className="input w-full"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="track-phone">Phone Number</label>
                  <input
                    id="track-phone"
                    type="text"
                    className="input w-full"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03001234567"
                  />
                </div>
                {error && <p className="text-xs mt-1 text-red-600">{error}</p>}
                <button type="submit" disabled={loading} className="btn btn-primary w-full py-3">
                  {loading ? "Searching…" : "Track Order"}
                </button>
              </form>
              <p className="mt-3 text-xs" style={{ color: "var(--brand-muted)" }}>
                Order number and verification details are required. You received these in your order confirmation email.
              </p>
              {user && (
                <div className="mt-6 pt-6 border-t" style={{ borderColor: "var(--brand-line)" }}>
                  <p className="text-sm" style={{ color: "var(--brand-body)" }}>
                    Signed in as <strong>{user.email}</strong>. You can also view all your orders in{" "}
                    <Link href="/account" className="font-semibold" style={{ color: "var(--brand-pink)" }}>
                      My Account
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>

            {order && (
              <div className="bg-white rounded-xl border p-6" style={{ borderColor: "var(--brand-line)" }}>
                <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>
                  Order {order.orderNumber}
                </h2>
                <div className="space-y-4 mb-6">
                  <p style={{ color: "var(--brand-body)", lineHeight: 1.6 }}>
                    Placed on{" "}
                    <span className="font-semibold" style={{ color: "var(--brand-navy)" }}>
                      {new Date(order.createdAt).toLocaleDateString("en-PK", {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </p>
                  <p style={{ color: "var(--brand-body)", lineHeight: 1.6 }}>
                    Status:
                    <span
                      className="font-semibold"
                      style={{ color: STATUS_COLORS[order.status] }}
                    >
                      {STATUS_LABELS[order.status]}
                    </span>
                  </p>
                  <p style={{ color: "var(--brand-body)", lineHeight: 1.6 }}>
                    Payment:{" "}
                    <span className="font-semibold" style={{ color: "var(--brand-body)" }}>
                      {order.paymentStatus}
                    </span>
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: "var(--brand-muted)" }}>
                    Order Status Timeline
                  </h3>
                  <div className="relative space-y-4 pl-6">
                    {STATUS_ORDER.map((step, index) => {
                      const isCompleted = statusIndex >= index;
                      const isCurrent = statusIndex === index;
                      const isFuture = statusIndex < index;
                      return (
                        <div key={step} className="relative flex items-start">
                          <div className="absolute -left-3.5 top-2 w-3 h-3 rounded-full">
                            {isCompleted ? (
                              <div className="w-full h-full" style={{ background: STATUS_COLORS[step] }} />
                            ) : isCurrent ? (
                              <div className="w-full h-full border-2 border-[var(--brand-pink)] bg-white" />
                            ) : (
                              <div className="w-full h-full" style={{ background: "var(--brand-line)" }} />
                            )}
                          </div>
                          <div className="relative z-10 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2">
                              {index + 1}
                            </span>
                            <span
                              className="text-sm font-medium"
                              style={{
                                color: isCompleted || isCurrent ? "var(--brand-navy)" : "var(--brand-muted)",
                              }}
                            >
                              {STATUS_LABELS[step]}
                            </span>
                          </div>
                          {index < STATUS_ORDER.length - 1 && (
                            <div className="absolute -left-3 top-6 bottom-6 w-0.5">
                              <div className="w-full h-full" style={{ background: "var(--brand-line)" }} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {order.status === "CANCELLED" && (
                  <div className="rounded-lg border p-4 mb-6" style={{ borderColor: "var(--brand-danger)", background: "rgba(217,48,37,0.05)" }}>
                    <p className="text-sm" style={{ color: "var(--brand-danger)" }}>
                      This order has been cancelled. If you paid by Cash on Delivery, no payment is due.
                      If you paid by Bank Transfer, contact support for a refund.
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: "var(--brand-muted)" }}>
                    Order Items
                  </h3>
                  <div className="space-y-3">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-[var(--brand-surface)] flex items-center justify-center overflow-hidden">
                          <span className="text-xs font-bold" style={{ color: "var(--brand-muted)" }}>
                            {item.quantity}×
                          </span>
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold" style={{ color: "var(--brand-navy)" }}>
                            {item.productName}
                          </p>
                          <p className="text-xs text-[var(--brand-muted)]">
                            {formatPKR(item.unitPrice)} × {item.quantity}
                          </p>
                        </div>
                        <span className="text-sm font-semibold" style={{ color: "var(--brand-pink)" }}>
                          {formatPKR(item.lineTotal)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 mt-6 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span style={{ color: "var(--brand-muted)" }}>Subtotal</span>
                    <span className="font-semibold">{formatPKR(order.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--brand-muted)" }}>Shipping</span>
                    <span className="font-semibold">
                      {order.shippingFee === 0 ? "Free" : formatPKR(order.shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold pt-2 border-t" style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}>
                    <span>Total</span>
                    <span style={{ color: "var(--brand-pink)" }}>{formatPKR(order.total)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
