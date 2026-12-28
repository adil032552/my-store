import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const patchSchema = z.object({
  name: z.string().trim().min(2).max(160).optional(),
  slug: z.string().trim().min(3).max(160).regex(/^[a-z0-9-]+$/).optional(),
  image: z.string().trim().max(500).nullable().optional(),
  parentId: z.string().min(1).nullable().optional(),
  isActive: z.boolean().optional(),
});

/** GET /api/admin/categories/[id] — single category for admins. */
export const GET = withAuth(async (_request: Request, _user, context: { params: Promise<{ id: string }> }) => {
  const { id } = await context.params;
  const category = await prisma.category.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      slug: true,
      imageUrl: true,
      parentId: true,
      isActive: true,
      createdAt: true,
      _count: { select: { products: true, children: true } },
    },
  });
  if (!category) return errorResponse("Category not found.", 404);
  return json({ category: { ...category, createdAt: category.createdAt.toISOString() } });
});

/** PATCH /api/admin/categories/[id] — update a category (admin only). */
export const PATCH = withAuth(async (request: Request, _user, context: { params: Promise<{ id: string }> }) => {
  const { id } = await context.params;

  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid category data.", 422);

  if (parsed.data.slug) {
    const taken = await prisma.category.findFirst({ where: { slug: parsed.data.slug, id: { not: id } }, select: { id: true } });
    if (taken) return errorResponse("A category with this slug already exists.", 409);
  }

  if (parsed.data.parentId) {
    const parent = await prisma.category.findUnique({ where: { id: parsed.data.parentId } });
    if (!parent) return errorResponse("Parent category not found.", 422);
    if (parent.parentId === id) return errorResponse("A category cannot be its own parent.", 422);
  }

  const updated = await prisma.category.update({
    where: { id },
    data: {
      ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
      ...(parsed.data.slug !== undefined ? { slug: parsed.data.slug } : {}),
      ...(parsed.data.image !== undefined ? { imageUrl: parsed.data.image } : {}),
      ...(parsed.data.parentId !== undefined ? { parentId: parsed.data.parentId } : {}),
      ...(parsed.data.isActive !== undefined ? { isActive: parsed.data.isActive } : {}),
    },
  });

  return json({ category: { id: updated.id, slug: updated.slug, name: updated.name, isActive: updated.isActive } });
});

/** DELETE /api/admin/categories/[id] — delete when empty, otherwise deactivate. */
export const DELETE = withAuth(async (_request: Request, _user, context: { params: Promise<{ id: string }> }) => {
  const { id } = await context.params;

  const children = await prisma.category.count({ where: { parentId: id } });
  const products = await prisma.product.count({ where: { categoryId: id } });
  if (children > 0 || products > 0) {
    await prisma.category.update({ where: { id }, data: { isActive: false } });
    return json({ ok: true, deactivated: true, message: "Category has children or products, so it was deactivated instead of deleted." });
  }

  await prisma.category.delete({ where: { id } });
  return json({ ok: true, deactivated: false });
});