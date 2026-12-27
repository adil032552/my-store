"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ShopPage() {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { addToCart } = useCart();

  React.useEffect(() => {
    const handleSearch = () => {
      if (!searchTerm && selectedCategory === "All") {
        setFilteredProducts(products);
        return;
      }
      const searchLower = searchTerm.toLowerCase();
      if (selectedCategory === "All") {
        setFilteredProducts(
          products.filter(
            (p) =>
              p.name.toLowerCase().includes(searchLower) ||
              p.description.toLowerCase().includes(searchLower)
          )
        );
      } else {
        setFilteredProducts(
          products.filter(
            (p) =>
              p.category === selectedCategory &&
              (p.name.toLowerCase().includes(searchLower) ||
                p.description.toLowerCase().includes(searchLower))
          )
        );
      }
    };
    handleSearch();
  }, [searchTerm, selectedCategory]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1111.13 7h.018a4 4 0 017.893 3.92M7 18a4 4 0 01-.88-7.9A5 5 0 1111.13 7h.018a4 4 0 017.893 3.92"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">Store</h1>
          </div>
          <nav>
            <select
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="All">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Home">Home</option>
            </select>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-8 px-6">
        {/* Search & Filter Section */}
        <div className="mb-6 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3">
            <svg className="w-5 h-5 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-l-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:border-indigo-500 transition-colors"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover transition-transform group-hover:scale-105"
              />
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-medium text-gray-900 dark:text-white line-clamp-2">{product.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-1 mt-1">{product.description}</p>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">${product.price.toFixed(2)}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 ml-2">{product.rating}⭐</span>
                </div>
              </div>
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950">
                <button
                  onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image })}
                  className="w-full bg-indigo-600 text-white text-sm font-medium rounded-lg py-1.5 hover:bg-indigo-700 transition-colors"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
