"use client";

import React, { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Category = { id: string; name: string };

type VariantInput = {
  sku: string;
  size?: string;
  color?: string;
  priceDelta?: number;
  stock?: number;
};

type ImageInput = {
  url: string;
  altText?: string;
};

export default function AdminProductEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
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
    images: [{ url: "", altText: "" }] as ImageInput[],
    variants: [] as VariantInput[],
  });

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [catRes, prodRes] = await Promise.all([
          fetch("/api/admin/categories?limit=100", { cache: "no-store" }),
          fetch(`/api/admin/products/${id}`, { cache: "no-store" }),
        ]);

        if (catRes.ok) {
          const catData = await catRes.json();
          setCategories(catData.categories || []);
        }

        if (!prodRes.ok) {
          const prodErr = await prodRes.json().catch(() => ({}));
          setError(prodErr.error || "Failed to load product.");
          setLoading(false);
          return;
        }

        const prodData = await prodRes.json();
        const p = prodData.product;

        setForm({
          name: p.name || "",
          slug: p.slug || "",
          description: p.description || "",
          shortDescription: p.shortDescription || "",
          brand: p.brand || "",
          categoryId: p.categoryId || p.category?.id || "",
          price: p.price != null ? String(p.price) : "",
          originalPrice: p.originalPrice != null ? String(p.originalPrice) : "",
          stock: p.stock != null ? String(p.stock) : "0",
          rating: p.rating != null ? String(p.rating) : "0",
          reviewCount: p.reviewCount != null ? String(p.reviewCount) : "0",
          isFeatured: Boolean(p.isFeatured),
          isBestSeller: Boolean(p.isBestSeller),
          isActive: Boolean(p.isActive),
          images: p.images && p.images.length > 0
            ? p.images.map((img: { url: string; altText?: string }) => ({
                url: img.url || "",
                altText: img.altText || "",
              }))
            : [{ url: "", altText: "" }],
          variants: p.variants && p.variants.length > 0
            ? p.variants.map((v: { sku: string; size?: string; color?: string; priceDelta?: number; stock?: number }) => ({
                sku: v.sku || "",
                size: v.size || "",
                color: v.color || "",
                priceDelta: v.priceDelta ?? 0,
                stock: v.stock ?? 0,
              }))
            : [],
        });
      } catch {
        setError("Network error while loading product.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  const addImage = () => {
    setForm((prev) => ({ ...prev, images: [...prev.images, { url: "", altText: "" }] }));
  };

  const removeImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const updateImage = (index: number, field: keyof ImageInput, value: string) => {
    setForm((prev) => {
      const updated = [...prev.images];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, images: updated };
    });
  };

  const addVariant = () => {
    setForm((prev) => ({
      ...prev,
      variants: [...prev.variants, { sku: "", size: "", color: "", priceDelta: 0, stock: Number(prev.stock) || 0 }],
    }));
  };

  const removeVariant = (index: number) => {
    setForm((prev) => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index),
    }));
  };

  const updateVariant = (index: number, field: keyof VariantInput, value: string | number) => {
    setForm((prev) => {
      const updated = [...prev.variants];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, variants: updated };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const validImages = form.images
        .filter((img) => img.url.trim().length > 0)
        .map((img) => ({
          url: img.url.trim(),
          altText: img.altText?.trim() || null,
        }));

      const validVariants = form.variants
        .filter((v) => v.sku.trim().length > 0)
        .map((v) => ({
          sku: v.sku.trim(),
          size: v.size?.trim() || null,
          color: v.color?.trim() || null,
          priceDelta: Number(v.priceDelta) || 0,
          stock: Number(v.stock) || 0,
        }));

      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""),
        description: form.description.trim(),
        shortDescription: form.shortDescription.trim() || null,
        brand: form.brand.trim() || null,
        categoryId: form.categoryId,
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : null,
        stock: Number(form.stock) || 0,
        rating: Number(form.rating) || 0,
        reviewCount: Number(form.reviewCount) || 0,
        isFeatured: form.isFeatured,
        isBestSeller: form.isBestSeller,
        isActive: form.isActive,
        images: validImages,
        variants: validVariants,
      };

      const res = await fetch(`/api/admin/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update product.");
        setSaving(false);
        return;
      }

      router.push("/admin/products");
    } catch {
      setError("Network error while updating product.");
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center" style={{ color: "var(--brand-muted)" }}>
        Loading product data...
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-extrabold" style={{ color: "var(--brand-navy)" }}>Edit Product</h2>
        <Link href="/admin/products" className="btn btn-outline btn-sm">← Back to Products</Link>
      </div>

      {error && (
        <p className="text-sm p-3 rounded-lg" style={{ background: "rgba(239,68,68,0.1)", color: "var(--brand-danger)" }}>
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Basic Info</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label">Name *</label>
              <input
                className="input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Slug *</label>
              <input
                className="input"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Brand</label>
              <input
                className="input"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Category *</label>
              <select
                className="input"
                value={form.categoryId}
                onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
                required
              >
                <option value="">Select category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Short Description</label>
            <input
              className="input"
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
            />
          </div>
          <div>
            <label className="label">Description *</label>
            <textarea
              className="input"
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Pricing & Stock</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label">Price (PKR) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="input"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="label">Original Price</label>
              <input
                type="number"
                step="0.01"
                min="0"
                className="input"
                value={form.originalPrice}
                onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Stock</label>
              <input
                type="number"
                min="0"
                className="input"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Rating (0-5)</label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                className="input"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
              />
            </div>
            <div>
              <label className="label">Review Count</label>
              <input
                type="number"
                min="0"
                className="input"
                value={form.reviewCount}
                onChange={(e) => setForm({ ...form, reviewCount: e.target.value })}
              />
            </div>
          </div>
          <div className="flex gap-6 mt-2">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isFeatured}
                onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })}
              />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isBestSeller}
                onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })}
              />
              Bestseller
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              Active
            </label>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Images</h3>
          {form.images.map((img, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <div className="flex-1 space-y-2">
                <input
                  className="input"
                  placeholder="Image URL"
                  value={img.url}
                  onChange={(e) => updateImage(idx, "url", e.target.value)}
                />
                <input
                  className="input"
                  placeholder="Alt text (optional)"
                  value={img.altText || ""}
                  onChange={(e) => updateImage(idx, "altText", e.target.value)}
                />
              </div>
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImage(idx)}
                  className="btn btn-sm"
                  style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)", marginTop: "4px" }}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          <button type="button" onClick={addImage} className="btn btn-outline btn-sm">
            + Add Image
          </button>
        </div>

        <div className="rounded-xl border bg-white p-5 space-y-4" style={{ borderColor: "var(--brand-line)" }}>
          <h3 className="font-bold" style={{ color: "var(--brand-navy)" }}>Variants</h3>
          {form.variants.map((v, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end p-3 rounded-lg border bg-gray-50">
              <div>
                <label className="label text-xs">SKU *</label>
                <input
                  className="input text-xs"
                  value={v.sku}
                  onChange={(e) => updateVariant(idx, "sku", e.target.value)}
                  placeholder="e.g. SK-001-L"
                  required
                />
              </div>
              <div>
                <label className="label text-xs">Size</label>
                <input
                  className="input text-xs"
                  value={v.size || ""}
                  onChange={(e) => updateVariant(idx, "size", e.target.value)}
                  placeholder="e.g. L"
                />
              </div>
              <div>
                <label className="label text-xs">Color</label>
                <input
                  className="input text-xs"
                  value={v.color || ""}
                  onChange={(e) => updateVariant(idx, "color", e.target.value)}
                  placeholder="e.g. Blue"
                />
              </div>
              <div>
                <label className="label text-xs">Price Delta</label>
                <input
                  type="number"
                  className="input text-xs"
                  value={v.priceDelta ?? 0}
                  onChange={(e) => updateVariant(idx, "priceDelta", Number(e.target.value))}
                />
              </div>
              <div className="flex gap-2 items-center">
                <div className="flex-1">
                  <label className="label text-xs">Stock</label>
                  <input
                    type="number"
                    className="input text-xs"
                    value={v.stock ?? 0}
                    onChange={(e) => updateVariant(idx, "stock", Number(e.target.value))}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeVariant(idx)}
                  className="btn btn-sm text-xs mt-5"
                  style={{ color: "var(--brand-danger)", borderColor: "var(--brand-danger)" }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
          <button type="button" onClick={addVariant} className="btn btn-outline btn-sm">
            + Add Variant
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Saving Changes…" : "Save Changes"}
          </button>
          <Link href="/admin/products" className="btn btn-outline">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
