import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { serializeProduct } from "@/lib/catalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const GET = withAuth(async () => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalOrders,
      totalCustomers,
      pendingOrders,
      completedOrders,
      revenueResult,
      recentOrdersRaw,
      latestProductsRaw,
      lowStockRaw,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.order.count(),
      prisma.user.count({ where: { role: "CUSTOMER" } }),
      prisma.order.count({ where: { status: "PENDING" } }),
      prisma.order.count({ where: { status: "DELIVERED" } }),
      prisma.order.aggregate({ _sum: { total: true }, where: { status: { not: "CANCELLED" } } }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: { id: true, orderNumber: true, status: true, total: true, createdAt: true, fullName: true },
      }),
      prisma.product.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true, slug: true, name: true, price: true, stock: true,
          images: { take: 1, select: { url: true } },
          category: { select: { name: true } },
        },
      }),
      prisma.product.findMany({
        where: { stock: { lt: 10 }, isActive: true },
        orderBy: { stock: "asc" },
        take: 5,
        select: {
          id: true, slug: true, name: true, stock: true,
          images: { take: 1, select: { url: true } },
        },
      }),
    ]);

    return json({
      totalProducts,
      totalCategories,
      totalOrders,
      totalCustomers,
      pendingOrders,
      completedOrders,
      totalRevenue: Number(revenueResult._sum.total ?? 0),
      recentOrders: recentOrdersRaw.map((o) => ({
        id: o.id,
        orderNumber: o.orderNumber,
        status: o.status,
        total: Number(o.total),
        createdAt: o.createdAt.toISOString(),
        fullName: o.fullName,
      })),
      latestProducts: latestProductsRaw.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price: Number(p.price),
        stock: p.stock,
        image: p.images[0]?.url ?? "/images/products/placeholder.jpg",
        category: p.category.name,
      })),
      lowStockProducts: lowStockRaw.map((p) => ({
        id: p.id,
        name: p.name,
        slug: p.slug,
        stock: p.stock,
        image: p.images[0]?.url ?? "/images/products/placeholder.jpg",
      })),
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    return errorResponse("Failed to load dashboard data.", 500);
  }
}, { admin: true });
