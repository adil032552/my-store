import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        slug: true,
        name: true,
        description: true,
        shortDescription: true,
        price: true,
        originalPrice: true,
        stock: true,
        rating: true,
        reviewCount: true,
        isFeatured: true,
        isBestSeller: true,
        isActive: true,
        category: {
          select: {
            id: true,
            slug: true,
            name: true,
          },
        },
        images: {
          orderBy: { position: "asc" },
          select: {
            url: true,
            altText: true,
            position: true,
          },
        },
        variants: {
          select: {
            id: true,
            sku: true,
            size: true,
            color: true,
            priceDelta: true,
            stock: true,
          },
          orderBy: { sku: "asc" },
        },
      },
    });

    if (!product || !product.isActive) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    return NextResponse.json({
      product: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        description: product.description,
        shortDescription: product.shortDescription,
        price: Number(product.price),
        originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
        category: product.category.name,
        image: product.images[0]?.url ?? "/images/products/placeholder.jpg",
        images: product.images.map((image) => ({
          url: image.url,
          altText: image.altText,
          position: image.position,
        })),
        rating: product.rating,
        reviewCount: product.reviewCount,
        stock: product.stock,
        isFeatured: product.isFeatured,
        isBestSeller: product.isBestSeller,
        variants: product.variants.map((variant) => ({
          id: variant.id,
          sku: variant.sku,
          size: variant.size,
          color: variant.color,
          priceDelta: Number(variant.priceDelta),
          stock: variant.stock,
        })),
      },
    });
  } catch (error) {
    console.error("Error fetching product:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}