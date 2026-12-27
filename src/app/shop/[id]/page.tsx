"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ProductDetailPage() {
  const params = useParams();
  const product = products.find((p) => p.id === params.id);
  const { addToCart } = useCart();
  const [qty, setQty] = React.useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Product not found</h1>
          <Link href="/shop" className="text-indigo-600 hover:underline">Back to shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <Link href="/shop" className="text-indigo-600 hover:underline mb-6 inline-block">
          ← Back to shop
        </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-xl border border-gray-200 dark:border-gray-700 dark:bg-gray-900 p-8">
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-indigo-600 dark:text-indigo-400 font-medium">{product.category}</span>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{product.name}</h1>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-yellow-500">{"★".repeat(Math.round(product.rating))}</span>
              <span className="text-sm text-gray-500 dark:text-gray-400">{product.rating} ({product.stock} in stock)</span>
            </div>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mt-4">
              ${product.price.toFixed(2)}
            </p>
            <p className="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">{product.description}</p>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  −
                </button>
                <span className="px-4 py-2">{qty}</span>
                <button
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                  className="px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => addToCart({ productId: product.id, name: product.name, price: product.price, image: product.image }, qty)}
                className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
