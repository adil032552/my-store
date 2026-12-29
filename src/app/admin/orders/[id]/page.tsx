"use client";

import React, { useEffect, useState, use } from "react";
import Link from "next/link";
import { formatPKR } from "@/lib/format";

type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  price: number;
  quantity: number;
  total: number;
  size?: string;
  color?: string;
  product?: {
    images: { url: string }[];
  };
};

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: number;
  subtotal: number;
  shippingFee: number;
  discount: number;
  email: string;
  phone: string;
  fullName: string;
  address1: string;
  address2?: string;
  city: string;
  province?: string;
  postalCode?: string;
  country: string;
  notes?: string;
  createdAt: string;
  items: OrderItem[];
};

const STATUSES = ["PENDING", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setOrder(data.order);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to load order.");
      }
    } catch {
      setError("Network error.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [id]);

  async function updateStatus(newStatus: string) {
    if (!order) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        load();
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.error || "Failed to update status.");
      }
    } catch {
      alert("Network error.");
    } finally {
      setUpdating(false);
    }
  }

  if (loading) return <div className="p-8 text-center text-muted">Loading order details...</div>;
  if (error || !order) return <div className="p-8 text-center text-danger">{error || "Order not found."}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <Link href="/admin/orders" className="text-sm hover:underline" style={{ color: "var(--brand-muted)" }}>← Back to Orders</Link>
          <h2 className="text-2xl font-extrabold mt-1" style={{ color: "var(--brand-navy)" }}>Order {order.orderNumber}</h2>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold" style={{ color: "var(--brand-navy)" }}>Status:</label>
          <select
            value={order.status}
            onChange={(e) => updateStatus(e.target.value)}
            disabled={updating}
            className="input"
            style={{ width: "auto" }}
          >
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
            <div className="p-4 border-b" style={{ borderColor: "var(--brand-line)", background: "var(--brand-surface)" }}>
              <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Order Items ({order.items.length})</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                    <th className="py-3 px-4">Product</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Qty</th>
                    <th className="py-3 px-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item) => (
                    <tr key={item.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {item.product?.images?.[0]?.url && (
                            <img src={item.product.images[0].url} alt={item.productName} className="w-10 h-10 rounded object-cover border" style={{ borderColor: "var(--brand-line)" }} />
                          )}
                          <div>
                            <div className="font-medium" style={{ color: "var(--brand-navy)" }}>{item.productName}</div>
                            <div className="text-xs" style={{ color: "var(--brand-muted)" }}>
                              SKU: {item.sku}
                              {item.size && ` | Size: ${item.size}`}
                              {item.color && ` | Color: ${item.color}`}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{formatPKR(item.price)}</td>
                      <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{item.quantity}</td>
                      <td className="py-3 px-4 text-right font-semibold" style={{ color: "var(--brand-navy)" }}>{formatPKR(item.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-5 bg-gray-50 border-t space-y-2" style={{ borderColor: "var(--brand-line)" }}>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--brand-muted)" }}>Subtotal</span>
                <span style={{ color: "var(--brand-body)" }}>{formatPKR(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: "var(--brand-muted)" }}>Shipping Fee</span>
                <span style={{ color: "var(--brand-body)" }}>{formatPKR(order.shippingFee)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-sm">
                  <span style={{ color: "var(--brand-muted)" }}>Discount</span>
                  <span style={{ color: "var(--brand-danger)" }}>-{formatPKR(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-extrabold pt-2 border-t" style={{ borderColor: "var(--brand-line)", color: "var(--brand-navy)" }}>
                <span>Total</span>
                <span>{formatPKR(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Customer & Shipping */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
              <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Customer Info</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Full Name</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.fullName}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Email</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.email}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Phone</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.phone}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
              <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Shipping Address</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Address</p>
                  <p className="font-medium" style={{ color: "var(--brand-navy)" }}>
                    {order.address1}
                    {order.address2 && <><br />{order.address2}</>}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>City</p>
                    <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.city}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Province</p>
                    <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.province || "—"}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Postal Code</p>
                    <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.postalCode || "—"}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--brand-muted)" }}>Country</p>
                    <p className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.country}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Order Summary */}
          <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Order Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Order Date</span>
                <span className="font-medium" style={{ color: "var(--brand-navy)" }}>{new Date(order.createdAt).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Payment Method</span>
                <span className="font-medium" style={{ color: "var(--brand-navy)" }}>{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Payment Status</span>
                <span className={`badge ${order.paymentStatus === "PAID" ? "badge-green" : "badge-gray"}`}>{order.paymentStatus}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--brand-muted)" }}>Order Status</span>
                <span className={`badge ${order.status === "DELIVERED" ? "badge-green" : order.status === "CANCELLED" ? "badge-gray" : "badge-pink"}`}>
                  {order.status}
                </span>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
            <h3 className="font-bold border-b pb-2" style={{ color: "var(--brand-navy)", borderColor: "var(--brand-line)" }}>Customer Notes</h3>
            <div className="p-3 rounded bg-gray-50 text-sm" style={{ color: order.notes ? "var(--brand-body)" : "var(--brand-muted)" }}>
              {order.notes || "No notes provided by customer."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
