"use client";

import React from "react";
import Link from "next/link";
import { products, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <Link href={`/shop/${product.id}`}>
        <img src={product.image} alt={product.name} className="w-full h-52 object-cover" />
      </Link>
      <div className="p-5">
        <span className="badge badge-primary mb-2">{product.category}</span>
        <Link href={`/shop/${product.id}`}>
          <h3 className="font-bold text-[var(--wp-color-heading)] line-clamp-2 hover:text-[var(--wp-color-primary)] transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-[var(--wp-color-body)] line-clamp-1 mt-1">{product.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xl font-bold text-[var(--wp-color-primary)]">${product.price.toFixed(2)}</span>
          <span className="text-sm text-[var(--wp-color-body)]">★ {product.rating}</span>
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
  );
}
