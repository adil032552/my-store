"use client";

import React, { useEffect, useState } from "react";
import { formatPKR } from "@/lib/format";

type InventoryProduct = {
  id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  variants: Array<{
    id: string;
    sku: string;
    size: string | null;
    color: string | null;
    priceDelta: number;
    stock: number;
  }>;
};

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<InventoryProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<{ id: string; stock: number } | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/inventory", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setProducts(data.products);
    } catch {}
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function saveStock(productId: string, stock: number) {
    if (stock < 0) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/products/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stock }),
      });
      if (res.ok) {
        setEditing(null);
        load();
      }
    } catch {}
    finally { setSaving(false); }
  }

  const lowStock = products.filter((p) => p.stock < 10);
  const outOfStock = products.filter((p) => p.stock === 0);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Inventory</h2>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border bg-white p-4" style={{ borderColor: "var(--brand-line)" }}>
          <p className="text-2xl font-extrabold" style={{ color: "var(--brand-navy)" }}>{products.length}</p>
          <p className="text-sm" style={{ color: "var(--brand-muted)" }}>Total Products</p>
        </div>
        <div className="rounded-xl border bg-white p-4" style={{ borderColor: "var(--brand-line)" }}>
          <p className="text-2xl font-extrabold" style={{ color: "var(--brand-warning, #f59e0b)" }}>{lowStock.length}</p>
          <p className="text-sm" style={{ color: "var(--brand-muted)" }}>Low Stock (&lt;10)</p>
        </div>
        <div className="rounded-xl border bg-white p-4" style={{ borderColor: "var(--brand-line)" }}>
          <p className="text-2xl font-extrabold" style={{ color: "var(--brand-danger)" }}>{outOfStock.length}</p>
          <p className="text-sm" style={{ color: "var(--brand-muted)" }}>Out of Stock</p>
        </div>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
        {loading ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>Loading inventory…</p>
        ) : products.length === 0 ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Variants</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Update Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                    <td className="py-3 px-4 font-medium" style={{ color: "var(--brand-navy)" }}>{p.name}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{formatPKR(p.price)}</td>
                    <td className="py-3 px-4 font-bold" style={{ color: p.stock === 0 ? "var(--brand-danger)" : p.stock < 10 ? "var(--brand-warning, #f59e0b)" : "var(--brand-success)" }}>
                      {p.stock}
                    </td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-muted)" }}>{p.variants.length}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${p.isActive ? "badge-green" : "badge-gray"}`}>{p.isActive ? "Active" : "Inactive"}</span>
                    </td>
                    <td className="py-3 px-4">
                      {editing?.id === p.id ? (
                        <div className="flex gap-2 items-center">
                          <input
                            type="number"
                            min="0"
                            value={editing.stock}
                            onChange={(e) => setEditing({ id: p.id, stock: Number(e.target.value) })}
                            className="input"
                            style={{ width: "80px", padding: "4px 8px" }}
                          />
                          <button onClick={() => saveStock(p.id, editing.stock)} className="btn btn-primary btn-sm" disabled={saving}>
                            {saving ? "…" : "✓"}
                          </button>
                          <button onClick={() => setEditing(null)} className="btn btn-outline btn-sm">✕</button>
                        </div>
                      ) : (
                        <button onClick={() => setEditing({ id: p.id, stock: p.stock })} className="btn btn-outline btn-sm">Edit</button>
                      )}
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
