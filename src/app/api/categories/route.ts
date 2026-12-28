import { NextResponse } from "next/server";

import { prisma } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug") ?? undefined;

  if (slug) {
    const category = await prisma.category.findUnique({
      where: { slug },
      select: {
        id: true,
        slug: true,
        name: true,
        imageUrl: true,
        parent: { select: { id: true, slug: true, name: true } },
        _count: { select: { products: true } },
      },
    });
    if (!category) return NextResponse.json({ error: "Category not found." }, { status: 404 });
    return NextResponse.json({ category });
  }

  const categories = await prisma.category.findMany({
    where: { isActive: true, parentId: null },
    select: {
      id: true,
      slug: true,
      name: true,
      imageUrl: true,
      children: {
        where: { isActive: true },
        select: { id: true, slug: true, name: true, imageUrl: true },
      },
    },
    orderBy: { name: "asc" },
  });

  return NextResponse.json({ categories });
}