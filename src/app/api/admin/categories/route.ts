import { withAuth } from "@/lib/with-auth";
import { errorResponse, json } from "@/lib/api";
import { prisma } from "@/lib/db";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  parentId: z.string().min(1).optional(),
  q: z.string().trim().max(120).optional(),
});

const categorySchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(160),
  slug: z.string().trim().min(3).max(160).regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers and hyphens."),
  image: z.string().trim().max(500).optional().nullable(),
  parentId: z.string().min(1).optional().nullable(),
  isActive: z.boolean().optional(),
});

/** GET /api/admin/categories — paginated category list for admins. */
export const GET = withAuth(async (request: Request) => {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse(Object.fromEntries(url.searchParams));
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid query.", 422);

  const { page, limit, parentId, q } = parsed.data;
  const where: Record<string, any> = {};
  if (parentId) where.parentId = parentId;
  if (q) where.OR = [{ name: { contains: q, mode: "insensitive" } }, { slug: { contains: q, mode: "insensitive" } }];

  const [items, total] = await Promise.all([
    prisma.category.findMany({
      where,
      orderBy: { name: "asc" },
      skip: (page - 1) * limit,
      take: limit,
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
    }),
    prisma.category.count({ where }),
  ]);

  return json({
    items: items.map((category) => ({ ...category, createdAt: category.createdAt.toISOString() })),
    pagination: { page, limit, total, totalPages: Math.max(1, Math.ceil(total / limit)) },
  });
});

/** POST /api/admin/categories — create a category (admin only). */
export const POST = withAuth(async (request: Request) => {
  const body = await request.json().catch(() => null);
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) return errorResponse(parsed.error.issues[0]?.message ?? "Invalid category data.", 422);

  const data = parsed.data;
  if (data.parentId) {
    const parent = await prisma.category.findUnique({ where: { id: data.parentId } });
    if (!parent) return errorResponse("Parent category not found.", 422);
  }

  const existing = await prisma.category.findUnique({ where: { slug: data.slug } });
  if (existing) return errorResponse("A category with this slug already exists.", 409);

  const created = await prisma.category.create({
    data: {
      name: data.name,
      slug: data.slug,
      imageUrl: data.image ?? null,
      parentId: data.parentId ?? null,
      isActive: data.isActive ?? true,
    },
  });

  return json({ category: { id: created.id, slug: created.slug, name: created.name } }, 201);
});

export { querySchema, categorySchema };