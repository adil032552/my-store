"use client";

import React, { useEffect, useState } from "react";
import { formatPKR } from "@/lib/format";

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  total: number;
  email: string;
  phone: string;
  fullName: string;
  createdAt: string;
  _count: { items: number };
};

const STATUSES = ["PENDING", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "50" });
      if (q) params.set("q", q);
      if (statusFilter) params.set("status", statusFilter);
      const res = await fetch(`/api/admin/orders?${params}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setOrders(data.items);
    } catch {}
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(orderId: string, status: string) {
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) load();
    } catch {}
    finally { setUpdating(null); }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Orders</h2>

      <div className="flex flex-col sm:flex-row gap-3">
        <input type="text" placeholder="Search by order #, name, email, phone…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} className="input flex-1" />
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); load(); }} className="input w-auto">
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <button onClick={load} className="btn btn-outline btn-sm">Search</button>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
        {loading ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>Loading orders…</p>
        ) : orders.length === 0 ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>No orders found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                  <th className="py-3 px-4">Order #</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Update</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--brand-navy)" }}>{o.orderNumber}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>
                      <div>{o.fullName}</div>
                      <div className="text-xs" style={{ color: "var(--brand-muted)" }}>{o.phone}</div>
                    </td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{o._count.items}</td>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--brand-pink)" }}>{formatPKR(o.total)}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${o.paymentStatus === "PAID" ? "badge-green" : "badge-gray"}`}>{o.paymentStatus}</span>
                      <div className="text-xs mt-1" style={{ color: "var(--brand-muted)" }}>{o.paymentMethod}</div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`badge ${o.status === "DELIVERED" ? "badge-green" : o.status === "CANCELLED" ? "badge-gray" : "badge-pink"}`}>
                        {o.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xs" style={{ color: "var(--brand-muted)" }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td className="py-3 px-4">
                      <select
                        value={o.status}
                        onChange={(e) => updateStatus(o.id, e.target.value)}
                        disabled={updating === o.id}
                        className="input text-xs"
                        style={{ width: "auto", padding: "4px 8px" }}
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
