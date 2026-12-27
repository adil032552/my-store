"use client";

import React from "react";
import { useState } from "react";
import Link from "next/link";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ShopPage() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { addToCart } = useCart();

  React.useEffect(() => {
    const handleSearch = () => {
      const searchLower = searchTerm.toLowerCase();
      let result = products;
      if (selectedCategory !== "All") {
        result = result.filter((p) => p.category === selectedCategory);
      }
      if (searchTerm) {
        result = result.filter(
          (p) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower)
        );
      }
      setFilteredProducts(result);
    };
    handleSearch();
  }, [searchTerm, selectedCategory]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen">
      {/* ===== NAVBAR ===== */}
      <nav className="navbar-premium">
        <div className="container-premium flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-gold)] flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-[var(--color-navy)]">Marwat Shop</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Home</Link>
            <Link href="/shop" className="text-[var(--color-primary)] font-medium">Shop</Link>
            <Link href="/cart" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Cart</Link>
            <Link href="/auth" className="text-[var(--color-body)] hover:text-[var(--color-primary)] font-medium transition-colors">Login</Link>
          </div>
          <Link href="/cart" className="relative">
            <div className="w-10 h-10 rounded-xl bg-[var(--color-surface)] flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-white transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </Link>
        </div>
      </nav>

      {/* ===== PAGE HEADER ===== */}
      <section className="bg-gradient-to-r from-[var(--color-navy)] to-[var(--color-navy-light)] py-12">
        <div className="container-premium">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">All Products</h1>
          <p className="text-gray-300">Browse our complete collection of premium products</p>
        </div>
      </section>

      {/* ===== FILTERS ===== */}
      <div className="container-premium py-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-body-light)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="input-premium pl-12"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="input-premium w-full md:w-48"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </div>
      </div>

      {/* ===== PRODUCTS GRID ===== */}
      <div className="container-premium pb-16">
        <p className="text-sm text-[var(--color-body-light)] mb-6">{filteredProducts.length} products found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <Link href={`/shop/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-cover"
                />
              </Link>
              <div className="p-5">
                <span className="badge badge-primary mb-2">{product.category}</span>
                <Link href={`/shop/${product.id}`}>
                  <h3 className="font-bold text-[var(--color-navy)] line-clamp-2 hover:text-[var(--color-primary)] transition-colors">{product.name}</h3>
                </Link>
                <p className="text-sm text-[var(--color-body-light)] line-clamp-1 mt-1">{product.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xl font-bold text-[var(--color-primary)]">${product.price.toFixed(2)}</span>
                  <span className="text-sm text-[var(--color-body-light)]">⭐ {product.rating}</span>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image })}
                  className="btn-primary w-full text-sm !py-3"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-[var(--color-navy)] mb-2">No products found</h3>
            <p className="text-[var(--color-body-light)]">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* ===== FOOTER ===== */}
      <footer className="bg-[var(--color-navy)] text-white">
        <div className="container-premium py-8 text-center text-sm text-gray-400">
          © 2025 Marwat Shop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
