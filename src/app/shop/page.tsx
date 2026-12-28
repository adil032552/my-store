"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import type { StoreProduct } from "@/lib/catalog";
import { formatPKR, formatPKRSign, getShippingFee } from "@/lib/format";

const PAGE_SIZE = 12;

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest arrivals" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "bestseller", label: "Best sellers" },
];

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: "var(--brand-surface)" }}>Loading shop…</div>}>
      <ShopContent />
    </Suspense>
  );
}

function ShopContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "";
  const sortParam = searchParams.get("sort") ?? "featured";
  const pageParam = Number(searchParams.get("page") ?? "1") || 1;

  const [searchInput, setSearchInput] = useState(q);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState(sortParam);
  const [page, setPage] = useState(pageParam);

  const [productsList, setProductsList] = useState<StoreProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  const fetchProducts = useCallback(async () => {
    const params = new URLSearchParams();
    if (searchInput) params.set("q", searchInput);
    if (selectedCategory && selectedCategory !== "All") params.set("category", selectedCategory);
    if (sort && sort !== "featured") params.set("sort", sort);
    if (page > 1) params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));
    if (min) params.set("minPrice", min);
    if (max) params.set("maxPrice", max);

    try {
      setLoading(true);
      const res = await fetch(`/api/products?${params.toString()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setProductsList(data.items ?? []);
        setTotal(data.pagination?.total ?? 0);
        const minPrice = data.pagination?.minPrice;
        const maxPrice = data.pagination?.maxPrice;
        if (minPrice !== undefined && maxPrice !== undefined) {
          setPriceRange({ min: minPrice, max: maxPrice });
        }
      }
    } catch {
      // keep existing state
    } finally {
      setLoading(false);
    }
  }, [searchInput, selectedCategory, sort, page, min, max]);

  const fetchCategories = async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setCategories((data.categories ?? []).map((c: any) => ({ id: c.id, name: c.name })));
      }
    } catch {}
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    setSearchInput(q);
    setSelectedCategory(categoryParam || "All");
  }, [q, categoryParam]);

  useEffect(() => {
    setSort(sortParam);
  }, [sortParam]);

  useEffect(() => {
    setPage(pageParam);
  }, [pageParam]);

  const updateParams = (next: {
    q?: string;
    category?: string;
    sort?: string;
    page?: number;
  }) => {
    const params = new URLSearchParams();
    const nextQ = next.q ?? q;
    const nextCategory = next.category ?? selectedCategory;
    const nextSort = next.sort ?? sort;
    const nextPage = next.page ?? page;

    if (nextQ) params.set("q", nextQ);
    if (nextCategory && nextCategory !== "All") params.set("category", nextCategory);
    if (nextSort && nextSort !== "featured") params.set("sort", nextSort);
    if (nextPage > 1) params.set("page", String(nextPage));

    router.push(`/shop${params.toString() ? `?${params.toString()}` : ""}`, { scroll: false });
  };

  useEffect(() => {
    fetchProducts();
  }, [searchInput, selectedCategory, sort, page, min, max]);

  const clearFilters = () => {
    setSearchInput("");
    setSelectedCategory("All");
    setMin("");
    setMax("");
    setSort("featured");
    setPage(1);
    updateParams({ q: "", category: "All", sort: "featured", page: 1 });
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const visible = productsList.slice(0, PAGE_SIZE);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar categories={categories} featuredProducts={productsList.filter((p) => p.isFeatured).slice(0, 6)} />

      <main className="flex-1">
        <section className="page-header-band">
          <div className="container-narrow">
            <h1>Shop</h1>
            <p>Browse every product in the Marwat Shop catalogue — prices in PKR, delivered across Pakistan.</p>
          </div>
        </section>

        <div className="container-narrow py-6">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                updateParams({ q: searchInput, page: 1 });
              }}
              className="search-bar w-full lg:w-96"
            >
              <div className="search-bar__field">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search products…"
                  className="search-bar__input"
                  aria-label="Search products"
                />
                <button type="submit" className="search-bar__submit" aria-label="Search">
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <label className="label" htmlFor="sort-select">Sort by</label>
              <select
                id="sort-select"
                className="select w-auto min-w-[200px]"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  updateParams({ sort: event.target.value, page: 1 });
                }}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="container-narrow pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">
            <aside className="lg:sticky lg:top-32 self-start">
              <div className="p-5 rounded-xl bg-white border" style={{ borderColor: "var(--brand-line)" }}>
                <div className="flex items-center justify-between">
                  <h2 className="font-bold text-sm" style={{ color: "var(--brand-navy)" }}>Filters</h2>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs font-semibold"
                    style={{ color: "var(--brand-pink)" }}
                  >
                    Reset
                  </button>
                </div>

                <fieldset className="mt-5 border-0 p-0 m-0">
                  <legend className="label mb-2">Category</legend>
                  <div className="flex flex-col gap-2">
                    <label key="All" className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--brand-navy)" }}>
                      <input
                        type="radio"
                        name="category"
                        value="All"
                        checked={selectedCategory === "All"}
                        onChange={() => {
                          setSelectedCategory("All");
                          updateParams({ category: "All", page: 1 });
                        }}
                      />
                      All
                    </label>
                    {categories.map((category) => (
                      <label key={category.id} className="flex items-center gap-2 text-sm cursor-pointer" style={{ color: "var(--brand-navy)" }}>
                        <input
                          type="radio"
                          name="category"
                          value={category.name}
                          checked={selectedCategory === category.name}
                          onChange={() => {
                            setSelectedCategory(category.name);
                            updateParams({ category: category.name, page: 1 });
                          }}
                        />
                        {category.name}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-6">
                  <p className="label mb-2">Price range (PKR)</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="min-price" className="sr-only">Minimum price</label>
                      <input
                        id="min-price"
                        type="number"
                        min={priceRange.min}
                        max={priceRange.max}
                        value={min}
                        onChange={(event) => setMin(event.target.value)}
                        placeholder={`Min ${priceRange.min}`}
                        className="input"
                      />
                    </div>
                    <div>
                      <label htmlFor="max-price" className="sr-only">Maximum price</label>
                      <input
                        id="max-price"
                        type="number"
                        min={priceRange.min}
                        max={priceRange.max}
                        value={max}
                        onChange={(event) => setMax(event.target.value)}
                        placeholder={`Max ${priceRange.max}`}
                        className="input"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm w-full mt-3"
                    onClick={() => updateParams({ page: 1 })}
                  >
                    Apply price filter
                  </button>
                </div>

                <div className="mt-6 pt-4 border-t" style={{ borderColor: "var(--brand-line)" }}>
                  <p className="text-xs" style={{ color: "var(--brand-muted)", lineHeight: 1.6 }}>
                    Free delivery on orders over Rs. 5,000. Cash on Delivery available on all orders.
                  </p>
                </div>
              </div>
            </aside>

            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm" style={{ color: "var(--brand-muted)" }}>
                  {total} product{total === 1 ? "" : "s"} found
                  {q ? ` for “${q}”` : ""}
                </p>
                <p className="text-sm" style={{ color: "var(--brand-muted)" }}>
                  Rs. {formatPKR(priceRange.min)} — Rs. {formatPKR(priceRange.max)}
                </p>
              </div>

              {loading ? (
                <div className="text-center py-20">Loading products…</div>
              ) : visible.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-xl border" style={{ borderColor: "var(--brand-line)" }}>
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--brand-navy)" }}>No products found</h3>
                  <p className="text-sm mt-2" style={{ color: "var(--brand-muted)" }}>Try a different search term or clear your filters.</p>
                  <button type="button" onClick={clearFilters} className="btn btn-primary mt-6">
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {visible.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Pagination">
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={safePage === 1 || loading}
                        onClick={() => updateParams({ page: safePage - 1 })}
                      >
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, index) => index + 1).map((item) => (
                        <button
                          key={item}
                          type="button"
                          className="btn btn-sm"
                          aria-current={item === safePage ? "page" : undefined}
                          style={
                            item === safePage
                              ? { background: "var(--brand-pink)", color: "#fff", borderColor: "var(--brand-pink)" }
                              : undefined
                          }
                          onClick={() => updateParams({ page: item })}
                        >
                          {item}
                        </button>
                      ))}
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={safePage === totalPages || loading}
                        onClick={() => updateParams({ page: safePage + 1 })}
                      >
                        Next
                      </button>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}