"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { formatPKR } from "@/lib/format";

type Category = { id: string; name: string };

export default function AdminProductNewPage() {
  const router = useRouter();
  const [categories, setCategories] = useState<Category[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    shortDescription: "",
    brand: "",
    categoryId: "",
    price: "",
    originalPrice: "",
    stock: "0",
    rating: "0",
    reviewCount: "0",
    isFeatured: false,
    isBestSeller: false,
    isActive: true,
    images: [{ url: "", altText: "" }],
  });

  useEffect(() => {
    fetch("/api/admin/categories?limit=100", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCategories(d.items ?? []))
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const body = {
        name: form.name,
        slug: form.slug || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        description: form.description,
        shortDescription: form.shortDescription || null,
        brand: form.brand || null,
        categoryId: form.categoryId,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        stock: Number(form.stock),
        rating: Number(form.rating),
        reviewCount: Number(form.reviewCount),
        isFeatured: form.isFeatured,
        isBestSeller: form.isBestSeller,
        isActive: form.isActive,
        images: form.images.filter((i) => i.url.trim()).map((i, idx) => ({
          url: i.url.trim(),
          altText: i.altText.trim() || null,
          position: idx,
        })),
      };

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create product.");
        return;
      }
      router.push("/admin/products");
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  function updateImage(idx: number, field: "url" | "altText", value: string) {
    setForm((prev) => {
      const imgs = [...prev.images];
      imgs[idx] = { ...imgs[idx], [field]: value };
      return { ...prev, images: imgs };
    });
  }

  function addImage() {
    setForm((prev) => ({ ...prev, images: [...prev.images, { url: "", altText: "" }] }));
  }

  function removeImage(idx: number) {
    setForm((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== idx) }));
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Add New Product</h2>

      {error && <p className="text-sm p-3 rounded-lg" style={{ background: "rgba(239,68,68,0.1)", color: "var(--brand-danger)" }}>{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Basic Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Name *</label>
              <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div>
              <label className="label">Slug</label>
              <input className="input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto-generated" />
            </div>
            <div>
              <label className="label">Brand</label>
              <input className="input" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
            </div>
            <div>
              <label className="label">Category *</label>
              <select className="input" value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} required>
                <option value="">Select category</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Short Description</label>
            <input className="input" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          </div>
          <div>
            <label className="label">Description *</label>
            <textarea className="input" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Pricing & Stock</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label">Price (PKR) *</label>
              <input type="number" step="0.01" min="0" className="input" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            </div>
            <div>
              <label className="label">Original Price</label>
              <input type="number" step="0.01" min="0" className="input" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} />
            </div>
            <div>
              <label className="label">Stock</label>
              <input type="number" min="0" className="input" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
            <div>
              <label className="label">Rating (0-5)</label>
              <input type="number" step="0.1" min="0" max="5" className="input" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} />
            </div>
            <div>
              <label className="label">Review Count</label>
              <input type="number" min="0" className="input" value={form.reviewCount} onChange={(e) => setForm({ ...form, reviewCount: e.target.value })} />
            </div>
          </div>
          <div className="flex gap-6 mt-2">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isBestSeller} onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })} />
              Best Seller
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} />
              Active (Published)
            </label>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Images</h3>
          {form.images.map((img, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <div className="flex-1 space-y-2">
                <input className="input" placeholder="Image URL" value={img.url} onChange={(e) => updateImage(idx, "url", e.target.value)} />
                <input className="input" placeholder="Alt text (optional)" value={img.altText} onChange={(e) => updateImage(idx, "altText", e.target.value)} />
              </div>
              {form.images.length > 1 && (
                <button type="button" onClick={() => removeImage(idx)} className="btn btn-sm" style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)", marginTop: "4px" }}>✕</button>
              )}
            </div>
          ))}
          <button type="button" onClick={addImage} className="btn btn-outline btn-sm">+ Add Image</button>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Creating…" : "Create Product"}
          </button>
          <Link href="/admin/products" className="btn btn-outline">Cancel</Link>
        </div>
      </form>
    </div>
  );
}
