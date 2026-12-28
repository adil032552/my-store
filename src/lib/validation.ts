import { z } from "zod";

const email = z.string().trim().toLowerCase().email("Enter a valid email address.").max(190);
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9]{10,15}$/, "Enter a valid phone number (10–15 digits).");
const password = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .max(128, "Password is too long.");

export const registerSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters.").max(120),
  email,
  password,
  phone: phone.optional(),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password.").max(128),
});

export const profileSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters.").max(120),
  email,
  phone: phone.optional(),
});

export const addressSchema = z.object({
  type: z.enum(["HOME", "WORK"]).optional(),
  fullName: z.string().trim().min(3, "Full name must be at least 3 characters.").max(120),
  phone,
  address1: z.string().trim().min(10, "Address must be at least 10 characters.").max(255),
  address2: z.string().trim().max(255).optional().nullable(),
  city: z.string().trim().min(2, "City is required.").max(80),
  province: z.string().trim().min(2, "Province is required.").max(80),
  postalCode: z.string().trim().max(20).optional().nullable(),
  country: z.string().trim().min(2, "Country is required.").max(80).default("Pakistan"),
  isDefault: z.boolean().optional(),
});

export const cartItemInputSchema = z.object({
  productId: z.string().min(1, "Product is required."),
  quantity: z.coerce.number().int().min(1).max(999).default(1),
});

export const updateCartItemSchema = z.object({
  productId: z.string().min(1, "Product is required."),
  quantity: z.coerce.number().int().min(0, "Quantity must be at least 1.").max(999),
});

export const checkoutSchema = z.object({
  name: z.string().trim().min(3, "Full name is required.").max(120),
  email,
  phone,
  address1: z.string().trim().min(10, "Address is required.").max(255),
  address2: z.string().trim().max(255).optional().nullable(),
  city: z.string().trim().min(2, "City is required.").max(80),
  province: z.string().trim().min(2, "Province is required.").max(80).optional(),
  postalCode: z.string().trim().max(20).optional().nullable(),
  country: z.string().trim().min(2, "Country is required.").max(80).default("Pakistan"),
  paymentMethod: z.enum(["CASH_ON_DELIVERY", "BANK_TRANSFER"]),
  notes: z.string().trim().max(500).optional().nullable(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(999),
      })
    )
    .min(1, "Your cart is empty.")
    .max(100, "Too many products in this order."),
});

export const adminProductSchema = z.object({
  name: z.string().trim().min(3).max(160),
  slug: z.string().trim().min(3).max(160).regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers and hyphens."),
  description: z.string().trim().min(10, "Description must be at least 10 characters.").max(10000),
  shortDescription: z.string().trim().max(500).optional().nullable(),
  categoryId: z.string().min(1, "Category is required."),
  brand: z.string().trim().max(120).optional().nullable(),
  price: z.coerce.number().positive("Price must be greater than zero.").max(999999999),
  originalPrice: z.coerce.number().positive().max(999999999).optional().nullable(),
  stock: z.coerce.number().int().min(0).max(1000000).default(0),
  rating: z.coerce.number().min(0).max(5).default(0),
  reviewCount: z.coerce.number().int().min(0).default(0),
  isFeatured: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
  isActive: z.boolean().optional(),
  images: z
    .array(
      z.object({
        url: z.string().trim().min(1, "Image URL is required.").max(500),
        altText: z.string().trim().max(200).optional().nullable(),
        position: z.coerce.number().int().optional(),
      })
    )
    .optional(),
  variants: z
    .array(
      z.object({
        sku: z.string().trim().min(2).max(80),
        size: z.string().trim().max(60).optional().nullable(),
        color: z.string().trim().max(60).optional().nullable(),
        priceDelta: z.coerce.number().max(9999999).optional(),
        stock: z.coerce.number().int().min(0).max(1000000).optional(),
      })
    )
    .optional(),
});

export const adminInventorySchema = z.object({
  stock: z.coerce.number().int().min(0).max(1000000),
});

export const adminOrderStatusSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED"]),
});

export const adminCustomerSchema = z.object({
  role: z.enum(["CUSTOMER", "ADMIN"]),
  isActive: z.boolean(),
});

export const passwordResetRequestSchema = z.object({
  email,
});

export const passwordResetConfirmSchema = z.object({
  token: z.string().min(20, "Invalid reset token.").max(200),
  password,
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(128),
  newPassword: password,
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;