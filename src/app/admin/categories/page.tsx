"use client";

import React, { useEffect, useState } from "react";
import { formatPKR } from "@/lib/format";

type Category = {
  id: string;
  name: string;
  slug: string;
  imageUrl: string | null;
  isActive: boolean;
  _count: { products: number; children: number };
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", slug: "", image: "", parentId: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "100" });
      if (q) params.set("q", q);
      const res = await fetch(`/api/admin/categories?${params}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setCategories(data.items);
    } catch {}
    finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
          image: form.image || null,
          parentId: form.parentId || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to create."); return; }
      setShowForm(false);
      setForm({ name: "", slug: "", image: "", parentId: "" });
      load();
    } catch { setError("Network error."); }
    finally { setSaving(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this category? It will be deactivated if it has products.")) return;
    try {
      await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      load();
    } catch {}
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Categories</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary btn-sm">
          {showForm ? "Cancel" : "+ Add Category"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="rounded-xl border bg-white p-5 space-y-3" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>New Category</h3>
          {error && <p className="text-sm" style={{ color: "var(--brand-danger)" }}>{error}</p>}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label">Name</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Slug</label>
              <input className="input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" />
            </div>
            <div>
              <label className="label">Image URL</label>
              <input className="input" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
            </div>
            <div>
              <label className="label">Parent ID (optional)</label>
              <input className="input" value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })} />
            </div>
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
            {saving ? "Saving…" : "Create Category"}
          </button>
        </form>
      )}

      <div className="flex gap-3">
        <input type="text" placeholder="Search categories…" value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && load()} className="input flex-1" />
        <button onClick={load} className="btn btn-outline btn-sm">Search</button>
      </div>

      <div className="rounded-xl border bg-white overflow-hidden" style={{ borderColor: "var(--brand-line)" }}>
        {loading ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>Loading categories…</p>
        ) : categories.length === 0 ? (
          <p className="p-6 text-center" style={{ color: "var(--brand-muted)" }}>No categories found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: "var(--brand-surface)", color: "var(--brand-muted)", textAlign: "left" }}>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Products</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((c) => (
                  <tr key={c.id} style={{ borderTop: "1px solid var(--brand-line)" }}>
                    <td className="py-3 px-4 font-medium" style={{ color: "var(--brand-navy)" }}>{c.name}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-muted)" }}>{c.slug}</td>
                    <td className="py-3 px-4" style={{ color: "var(--brand-body)" }}>{c._count.products}</td>
                    <td className="py-3 px-4">
                      <span className={`badge ${c.isActive ? "badge-green" : "badge-gray"}`}>{c.isActive ? "Active" : "Inactive"}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button onClick={() => handleDelete(c.id)} className="btn btn-sm" style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)" }}>Delete</button>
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
