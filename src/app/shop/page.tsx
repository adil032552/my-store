"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ShopPage() {
  const [filteredProducts, setFilteredProducts] = React.useState<Product[]>(products);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const { count } = useCart();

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
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Page header band */}
      <section className="page-header-band">
        <div className="container-narrow">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--wp-color-pure-white)] mb-2">All Products</h1>
          <p className="text-[var(--wp-color-secondary-accent)]">Browse our complete collection of premium products</p>
        </div>
      </section>

      {/* Filters */}
      <div className="container-narrow py-6">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--wp-color-neutral)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
          <select value={selectedCategory} onChange={handleCategoryChange} className="input-premium w-full md:w-48">
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home">Home</option>
          </select>
        </div>
      </div>

      {/* Products */}
      <div className="container-narrow pb-16">
        <p className="text-sm text-[var(--wp-color-body)] mb-6">{filteredProducts.length} products found</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-[var(--wp-color-heading)] mb-2">No products found</h3>
            <p className="text-[var(--wp-color-body)]">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
