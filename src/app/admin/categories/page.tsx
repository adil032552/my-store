"use client";

import React, { useEffect, useState } from "react";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  isActive: boolean;
  parentId: string | null;
  _count: { products: number; children: number };
};

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    image: "",
    parentId: "",
    isActive: true,
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try {
      const params = new URLSearchParams({ limit: "100" });
      if (q) params.set("q", q);
      const res = await fetch(`/api/admin/categories?${params}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setCategories(data.categories || []);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setForm({ name: "", slug: "", description: "", image: "", parentId: "", isActive: true });
    setError("");
    setShowCreateForm(false);
    setEditingCategory(null);
  };

  const startEdit = (cat: Category) => {
    setEditingCategory(cat);
    setShowCreateForm(false);
    setForm({
      name: cat.name || "",
      slug: cat.slug || "",
      description: cat.description || "",
      image: cat.imageUrl || "",
      parentId: cat.parentId || "",
      isActive: Boolean(cat.isActive),
    });
    setError("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const isEdit = Boolean(editingCategory);
      const url = isEdit ? `/api/admin/categories/${editingCategory?.id}` : "/api/admin/categories";
      const method = isEdit ? "PATCH" : "POST";

      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        description: form.description.trim() || null,
        image: form.image.trim() || null,
        parentId: form.parentId.trim() || null,
        isActive: form.isActive,
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save category.");
        setSaving(false);
        return;
      }

      resetForm();
      load();
    } catch {
      setError("Network error while saving category.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete or deactivate this category?")) return;
    try {
      await fetch(`/api/admin/categories/${id}`, { method: "DELETE" });
      load();
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Categories</h2>
        {!editingCategory && (
          <button
            onClick={() => {
              if (showCreateForm) {
                resetForm();
              } else {
                resetForm();
                setShowCreateForm(true);
              }
            }}
            className="btn btn-primary btn-sm"
          >
            {showCreateForm ? "Cancel" : "+ Add Category"}
          </button>
        )}
      </div>

      {(showCreateForm || editingCategory) && (
        <form onSubmit={handleSave} className="rounded-xl border bg-white p-5 space-y-3" style={{ borderColor: "var(--brand-line)" }}>
          <div className="flex justify-between items-center">
            <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>
              {editingCategory ? `Edit Category: ${editingCategory.name}` : "New Category"}
            </h3>
            <button type="button" onClick={resetForm} className="btn btn-outline btn-sm">
              Cancel
            </button>
          </div>

          {error && <p className="text-sm p-2 rounded" style={{ background: "rgba(239,68,68,0.1)", color: "var(--brand-danger)" }}>{error}</p>}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="label">Name *</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Slug</label>
              <input className="input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" />
            </div>
            <div>
              <label className="label">Image URL</label>
              <input className="input" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} placeholder="https://..." />
            </div>
            <div>
              <label className="label">Parent ID (optional)</label>
              <input className="input" value={form.parentId} onChange={(e) => setForm({ ...form, parentId: e.target.value })} placeholder="Parent category ID" />
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea className="input" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" id="isActive" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
            <label htmlFor="isActive" className="text-sm">Active</label>
          </div>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
              {saving ? "Saving…" : editingCategory ? "Update Category" : "Create Category"}
            </button>
            <button type="button" onClick={resetForm} className="btn btn-outline btn-sm">
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Search categories…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && load()}
          className="input flex-1"
        />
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
                      <span className={`badge ${c.isActive ? "badge-green" : "badge-gray"}`}>
                        {c.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex gap-2">
                      <button onClick={() => startEdit(c)} className="btn btn-outline btn-sm">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(c.id)} className="btn btn-sm" style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)" }}>
                        Delete
                      </button>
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
