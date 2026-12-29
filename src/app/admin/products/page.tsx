"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { formatPKR } from "@/lib/format";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
  category: { id: string; name: string };
  _count?: { variants: number };
};

type Pagination = { page: number; limit: number; total: number; totalPages: number };

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (q) params.set("q", q);
      if (activeFilter !== "all") params.set("active", activeFilter);
      const res = await fetch(`/api/admin/products?${params}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setProducts(data.items);
      setPagination(data.pagination);
    } catch {}
    finally { setLoading(false); }
  }, [q, activeFilter]);

  useEffect(() => { load(1); }, [load]);

  async function handleDelete(id: string) {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setDeleteId(null);
        load(pagination.page);
      }
    } catch {}
    finally { setDeleting(false); }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Products</h2>
        <Link href="/admin/products/new" className="btn btn-primary btn-sm">+ Add Product</Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search products…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && load(1)}
          className="input flex-1"
        />
        <select value={activeFilter} onChange={(e) => { setActiveFilter(e.target.value); load(1); }} className="input w-auto">
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <button onClick={() => load(1)} className="btn btn-outline btn-sm">Search</button>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
        {loading ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>Loading products…</p>
        ) : products.length === 0 ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>No products found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                  <th className="py-3 px-4">Product</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Stock</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <span className="font-medium truncate max-w-[200px]" style={{ color: "var(--brand-navy)" }}>{p.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{p.category?.name ?? "—"}</td>
                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--brand-pink)" }}>{formatPKR(p.price)}</td>
                    <td className="py-3 px-4" style={{ color: p.stock < 10 ? "var(--brand-danger)" : "var(--brand-body)" }}>{p.stock}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${p.isActive ? "badge-green" : "badge-gray"}`}>
                        {p.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <Link href={`/admin/products/${p.id}/edit`} className="btn btn-outline btn-sm">Edit</Link>
                      <button onClick={() => setDeleteId(p.id)} className="btn btn-sm" style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)" }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => load(p)}
              className="btn btn-sm"
              style={{
                background: p === pagination.page ? "var(--brand-pink)" : "transparent",
                color: p === pagination.page ? "#fff" : "var(--brand-body)",
              }}
            >
              {p}
            </button>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal max-w-sm">
            <div className="p-6">
              <h3 className="text-lg font-extrabold mb-2" style={{ color: "var(--brand-navy)" }}>Delete product?</h3>
              <p className="text-sm mb-6" style={{ color: "var(--brand-body)" }}>
                This action cannot be undone. If the product appears in past orders, it will be deactivated instead.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="btn btn-outline flex-1" disabled={deleting}>Cancel</button>
                <button onClick={() => handleDelete(deleteId)} className="btn btn-primary flex-1" disabled={deleting} style={{ background: "var(--brand-danger)" }}>
                  {deleting ? "Deleting…" : "Delete"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
