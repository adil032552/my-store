/**
 * Marwat Shop — Site configuration.
 *
 * The owner should replace placeholder values with genuine contact details.
 * If a value is not configured (empty string), the corresponding UI element
 * is hidden automatically.
 */

export const SITE_CONFIG = {
  // Brand
  name: "Marwat Shop",
  tagline: "Premium online shopping in Pakistan",

  // Contact (configure these before launch)
  email: "", // e.g. "hello@marwatshop.pk"
  phone: "", // e.g. "03001234567"
  whatsapp: "", // e.g. "03001234567" — used for floating WhatsApp button
  address: "", // e.g. "12-K Business Bay, Lahore, Pakistan"

  // Business hours
  hours: "Mon – Sat, 10:00 AM – 9:00 PM (PKT)",

  // Social media (hide icons when not configured)
  facebook: "", // e.g. "https://facebook.com/marwatshop"
  instagram: "", // e.g. "https://instagram.com/marwatshop"
  tiktok: "", // e.g. "https://tiktok.com/@marwatshop"
  youtube: "", // e.g. "https://youtube.com/@marwatshop"

  // Free delivery threshold (PKR)
  freeShippingThreshold: 5000,
  flatShippingFee: 250,

  // Currency
  currency: "PKR",
  currencySymbol: "Rs.",

  // Homepage hero (configurable)
  heroHeadline: "Discover Your Style.",
  heroHighlight: "Shop Smarter.",
  heroSubhead: "Explore quality products across fashion, electronics and everyday essentials at Marwat Shop.",
  heroBadge: "New Collection",

  // Admin email (for notifications)
  adminEmail: "", // e.g. "admin@marwatshop.pk"
} as const;

export type SiteConfig = typeof SITE_CONFIG;
