"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { formatPKR } from "@/lib/format";

type Stats = {
  totalProducts: number;
  totalCategories: number;
  totalOrders: number;
  totalCustomers: number;
  pendingOrders: number;
  completedOrders: number;
  totalRevenue: number;
  recentOrders: Array<{
    id: string;
    orderNumber: string;
    status: string;
    total: number;
    createdAt: string;
    fullName: string;
  }>;
  latestProducts: Array<{
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    image: string;
    category: string;
  }>;
  lowStockProducts: Array<{
    id: string;
    name: string;
    slug: string;
    stock: number;
    image: string;
  }>;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/admin/dashboard", { cache: "no-store" });
        if (!res.ok) {
          setError("Failed to load dashboard data.");
          return;
        }
        const data = await res.json();
        setStats(data);
      } catch {
        setError("Network error loading dashboard.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <p style={{ color: "var(--brand-muted)" }}>Loading dashboard…</p>;
  }
  if (error) {
    return <p style={{ color: "var(--brand-danger)" }}>{error}</p>;
  }
  if (!stats) return null;

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: "📦" },
    { label: "Total Categories", value: stats.totalCategories, icon: "🏷️" },
    { label: "Total Orders", value: stats.totalOrders, icon: "🛒" },
    { label: "Total Customers", value: stats.totalCustomers, icon: "👥" },
    { label: "Pending Orders", value: stats.pendingOrders, icon: "⏳" },
    { label: "Completed Orders", value: stats.completedOrders, icon: "✅" },
    { label: "Total Revenue", value: formatPKR(stats.totalRevenue), icon: "💰" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-xl border bg-white p-5" style={{ borderColor: "var(--brand-line)" }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{card.icon}</span>
            </div>
            <p className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)" }}>{card.value}</p>
            <p className="text-sm" style={{ color: "var(--brand-muted)" }}>{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="rounded-xl border bg-white p-5" style={{ borderColor: "var(--brand-line)" }}>
          <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Recent Orders</h2>
          {stats.recentOrders.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--brand-muted)" }}>No orders yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ color: "var(--brand-muted)", textAlign: "left" }}>
                    <th className="py-2">Order #</th>
                    <th className="py-2">Customer</th>
                    <th className="py-2">Total</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((o) => (
                    <tr key={o.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                      <td className="py-2 font-semibold" style={{ color: "var(--brand-navy)" }}>{o.orderNumber}</td>
                      <td className="py-2" style={{ color: "var(--brand-body)" }}>{o.fullName}</td>
                      <td className="py-2 font-semibold" style={{ color: "var(--brand-pink)" }}>{formatPKR(o.total)}</td>
                      <td className="py-2">
                        <span className={`badge ${o.status === "DELIVERED" ? "badge-green" : o.status === "CANCELLED" ? "badge-gray" : "badge-pink"}`}>
                          {o.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Latest Products */}
        <div className="rounded-xl border bg-white p-5" style={{ borderColor: "var(--brand-line)" }}>
          <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-navy)" }}>Latest Products</h2>
          {stats.latestProducts.length === 0 ? (
            <p className="text-sm" style={{ color: "var(--brand-muted)" }}>No products yet.</p>
          ) : (
            <ul className="space-y-3">
              {stats.latestProducts.map((p) => (
                <li key={p.id} className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--brand-navy)" }}>{p.name}</p>
                    <p className="text-xs" style={{ color: "var(--brand-muted)" }}>{p.category} · {formatPKR(p.price)}</p>
                  </div>
                  <span className="text-xs font-bold" style={{ color: p.stock < 10 ? "var(--brand-danger)" : "var(--brand-success)" }}>
                    {p.stock} in stock
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Low Stock Alert */}
      {stats.lowStockProducts.length > 0 && (
        <div className="rounded-xl border bg-white p-5" style={{ borderColor: "var(--brand-line)" }}>
          <h2 className="text-lg font-extrabold mb-4" style={{ color: "var(--brand-danger)" }}>⚠️ Low Stock Alert</h2>
          <ul className="space-y-2">
            {stats.lowStockProducts.map((p) => (
              <li key={p.id} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "var(--brand-line)" }}>
                <div className="flex items-center gap-3">
                  <img src={p.image} alt={p.name} className="w-8 h-8 rounded object-cover" />
                  <span className="text-sm font-medium" style={{ color: "var(--brand-navy)" }}>{p.name}</span>
                </div>
                <span className="text-sm font-bold" style={{ color: "var(--brand-danger)" }}>{p.stock} left</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
