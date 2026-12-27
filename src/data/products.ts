/**
 * Marwat Shop product catalogue.
 *
 * Prices are in PKR (Pakistani Rupee). Every record lives here so home, shop
 * and product detail pages render the same products.
 */

export type Category =
  | "Electronics"
  | "Men"
  | "Women"
  | "Kids"
  | "Fashion"
  | "Accessories"
  | "Home & Living"
  | "Beauty"
  | "Sports"
  | "Gadgets";

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  /** Struck-through original price in PKR (used for the discount badge). */
  originalPrice: number;
  category: Category;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  stock: number;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  specs: Spec[];
  sizes?: string[];
  colors?: string[];
};

export const img = (name: string) => `/images/products/${name}`;

export const products: Product[] = [
  {
    id: "p001",
    name: "Wireless Noise-Cancelling Headphones",
    description:
      "Immersive over-ear headphones with adaptive noise cancellation, plush memory-foam cushions and up to 40 hours of playback on a single charge. Built for long commutes, study sessions and travel.",
    shortDescription: "Over-ear headphones with adaptive noise cancellation and 40h battery life.",
    price: 12499,
    originalPrice: 15999,
    category: "Electronics",
    image: img("headphones.jpg"),
    images: [img("headphones.jpg"), img("headphones-2.jpg"), img("headphones-3.jpg")],
    rating: 4.5,
    reviewCount: 312,
    stock: 25,
    isFeatured: true,
    isBestSeller: true,
    specs: [
      { label: "Battery life", value: "40 hours (ANC on 30 hours)" },
      { label: "Connection", value: "Bluetooth 5.3 / USB-C" },
      { label: "Weight", value: "254 g" },
    ],
    colors: ["Black", "Silver"],
  },
  {
    id: "p002",
    name: "True Wireless Earbuds with Charging Case",
    description:
      "Compact true wireless earbuds with ambient transparency mode, touch controls and a pocket-sized case that provides three extra full charges.",
    shortDescription: "Compact wireless earbuds with ambient mode and charging case.",
    price: 8499,
    originalPrice: 12999,
    category: "Electronics",
    image: img("earbuds.jpg"),
    images: [img("earbuds.jpg"), img("earbuds-2.jpg")],
    rating: 4.4,
    reviewCount: 198,
    stock: 40,
    isNew: true,
    specs: [
      { label: "Battery life", value: "6 hrs / 18 hrs with case" },
      { label: "Connection", value: "Bluetooth 5.2, multipoint" },
      { label: "Water resistance", value: "IPX4" },
    ],
    colors: ["White", "Black"],
  },
  {
    id: "p003",
    name: "Fitness Smart Watch with GPS",
    description:
      "A lightweight smart watch with built-in GPS, heart-rate and SpO2 tracking, 100+ sport modes and a bright always-on display. 7-day battery and 5ATM water resistance.",
    shortDescription: "Smart watch with GPS, heart-rate tracking and 7-day battery.",
    price: 18999,
    originalPrice: 24999,
    category: "Gadgets",
    image: img("smartwatch.jpg"),
    images: [img("smartwatch.jpg"), img("smartwatch-2.jpg")],
    rating: 4.3,
    reviewCount: 145,
    stock: 18,
    isFeatured: true,
    specs: [
      { label: "Display", value: '1.85" AMOLED always-on' },
      { label: "Battery life", value: "Up to 7 days" },
      { label: "Water resistance", value: "5ATM" },
    ],
    sizes: ["40 mm", "44 mm"],
    colors: ["Black", "Silver"],
  },
  {
    id: "p004",
    name: "Portable Bluetooth Speaker",
    description:
      "A rugged pocket speaker with 360-degree sound, deep bass and 18 hours of playtime. IPX7 waterproof, so it handles spills, rain and poolside afternoons without a blink.",
    shortDescription: "Waterproof portable speaker with 18-hour battery and 360° sound.",
    price: 9999,
    originalPrice: 12499,
    category: "Electronics",
    image: img("speaker.jpg"),
    images: [img("speaker.jpg")],
    rating: 4.5,
    reviewCount: 220,
    stock: 22,
    isBestSeller: true,
    specs: [
      { label: "Battery life", value: "18 hours" },
      { label: "Water resistance", value: "IPX7" },
      { label: "Weight", value: "620 g" },
    ],
    colors: ["Midnight", "Sand"],
  },
  {
    id: "p005",
    name: "Everyday Running Shoes",
    description:
      "Lightweight running shoes with a responsive foam midsole and breathable knit upper. Designed for everyday training and casual wear.",
    shortDescription: "Lightweight breathable running shoes for everyday training.",
    price: 8999,
    originalPrice: 11999,
    category: "Sports",
    image: img("running-shoes.jpg"),
    images: [img("running-shoes.jpg"), img("running-shoes-2.jpg")],
    rating: 4.6,
    reviewCount: 410,
    stock: 40,
    isBestSeller: true,
    isFeatured: true,
    specs: [
      { label: "Drop", value: "8 mm" },
      { label: "Upper", value: "Engineered knit" },
      { label: "Sole", value: "Responsive foam" },
    ],
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["Black", "White", "Pink"],
  },
  {
    id: "p006",
    name: "Insulated Stainless Steel Water Bottle",
    description:
      "A double-wall stainless steel bottle that keeps drinks cold for 24 hours and hot for 12. Leak-proof lid with a carry loop.",
    shortDescription: "Double-wall insulated bottle that keeps drinks cold for 24 hours.",
    price: 2499,
    originalPrice: 3499,
    category: "Sports",
    image: img("water-bottle.jpg"),
    images: [img("water-bottle.jpg")],
    rating: 4.2,
    reviewCount: 560,
    stock: 120,
    specs: [
      { label: "Capacity", value: "750 ml" },
      { label: "Material", value: "316 stainless steel" },
      { label: "Weight", value: "320 g" },
    ],
    colors: ["White", "Black", "Sage"],
  },
  {
    id: "p007",
    name: "Premium Cotton T-Shirt (Men)",
    description:
      "A heavyweight 100% cotton T-shirt with a relaxed fit and double-stitched seams. Pre-washed for softness and shape retention.",
    shortDescription: "Heavyweight 100% cotton T-shirt with a relaxed fit.",
    price: 3499,
    originalPrice: 4499,
    category: "Men",
    image: img("men-tee.jpg"),
    images: [img("men-tee.jpg"), img("men-tee-2.jpg")],
    rating: 4.4,
    reviewCount: 260,
    stock: 90,
    isBestSeller: true,
    specs: [
      { label: "Fabric", value: "100% cotton, 220 gsm" },
      { label: "Fit", value: "Relaxed" },
      { label: "Care", value: "Machine wash cold" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Navy"],
  },
  {
    id: "p008",
    name: "Slim Fit Denim Jacket (Men)",
    description:
      "A classic rigid denim jacket in medium blue with a slim cut, brass buttons and a reinforced yoke. Pairs with anything from jeans to a shirt.",
    shortDescription: "Classic rigid denim jacket with a slim fit.",
    price: 12999,
    originalPrice: 16999,
    category: "Men",
    image: img("denim-jacket.jpg"),
    images: [img("denim-jacket.jpg")],
    rating: 4.6,
    reviewCount: 178,
    stock: 35,
    isNew: true,
    specs: [
      { label: "Fabric", value: "100% cotton denim, 12 oz" },
      { label: "Fit", value: "Slim" },
      { label: "Closure", value: "Snap buttons" },
    ],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Blue", "Black"],
  },
  {
    id: "p009",
    name: "Formal Cotton Shirt (Men)",
    description:
      "A crisp formal shirt with a spread collar and machine-wrinkle-resistant cotton blend. Ready for office days, meetings and weddings.",
    shortDescription: "Crisp spread-collar formal shirt with wrinkle-resistant cotton.",
    price: 5999,
    originalPrice: 7999,
    category: "Men",
    image: img("formal-shirt.jpg"),
    images: [img("formal-shirt.jpg")],
    rating: 4.1,
    reviewCount: 95,
    stock: 60,
    specs: [
      { label: "Fabric", value: "Cotton blend, 140 gsm" },
      { label: "Collar", value: "Spread" },
      { label: "Fit", value: "Regular" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Light Blue", "Navy"],
  },
  {
    id: "p010",
    name: "Embroidered Lawn Kurti (Women)",
    description:
      "An elegant straight-cut kurti in premium lawn fabric with embroidery on the neckline and cuffs. Comfortable for everyday wear and festive occasions.",
    shortDescription: "Straight-cut lawn kurti with elegant embroidery detail.",
    price: 6499,
    originalPrice: 8999,
    category: "Women",
    image: img("women-kurti.jpg"),
    images: [img("women-kurti.jpg"), img("women-kurti-2.jpg")],
    rating: 4.8,
    reviewCount: 305,
    stock: 75,
    isFeatured: true,
    specs: [
      { label: "Fabric", value: "Cotton lawn, 180 gsm" },
      { label: "Length", value: "Knee length" },
      { label: "Care", value: "Hand wash cold" },
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Ivory", "Teal", "Mustard"],
  },
  {
    id: "p011",
    name: "Eid Embroidered Dupatta Set (Women)",
    description:
      "A festive two-piece set with an embroidered dupatta and matching shalwar. Lightweight fabric and delicate threadwork makes it ideal for celebrations.",
    shortDescription: "Festive embroidery dupatta set with matching shalwar.",
    price: 14999,
    originalPrice: 19999,
    category: "Women",
    image: img("dupatta-set.jpg"),
    images: [img("dupatta-set.jpg")],
    rating: 4.9,
    reviewCount: 122,
    stock: 20,
    isNew: true,
    specs: [
      { label: "Fabric", value: "Cotton blend" },
      { label: "Dupatta length", value: "2.5 m" },
      { label: "Care", value: "Hand wash cold" },
    ],
    sizes: ["Free Size"],
    colors: ["Royal Blue", "Red", "Gold"],
  },
  {
    id: "p012",
    name: "Leather Handbag with Shoulder Strap",
    description:
      "A structured handbag in textured leather with a shoulder strap, interior pockets and a magnetic closure. Light enough for daily use.",
    shortDescription: "Structured leather handbag with shoulder strap and pockets.",
    price: 9999,
    originalPrice: 14999,
    category: "Accessories",
    image: img("handbag.jpg"),
    images: [img("handbag.jpg"), img("handbag-2.jpg")],
    rating: 4.5,
    reviewCount: 211,
    stock: 30,
    isFeatured: true,
    specs: [
      { label: "Material", value: "Textured leather" },
      { label: "Interior", value: "2 pockets + zip" },
      { label: "Strap", value: "Adjustable shoulder" },
    ],
    colors: ["Tan", "Black", "Brown"],
  },
  {
    id: "p013",
    name: "Polarized UV400 Sunglasses",
    description:
      "Classic aviator sunglasses with polarized lenses that cut glare and block 100% of UVA and UVB rays. Sprung hinges and a lightweight metal frame.",
    shortDescription: "Polarized aviator sunglasses blocking 100% UVA/UVB.",
    price: 3999,
    originalPrice: 5999,
    category: "Accessories",
    image: img("sunglasses.jpg"),
    images: [img("sunglasses.jpg")],
    rating: 4.0,
    reviewCount: 88,
    stock: 85,
    specs: [
      { label: "Lens", value: "Polarized, UV400" },
      { label: "Frame", value: "Metal" },
      { label: "Weight", value: "28 g" },
    ],
    colors: ["Gold", "Black", "Silver"],
  },
  {
    id: "p014",
    name: "Kids' Sneakers",
    description:
      "Lightweight sneakers for active kids with a padded collar, non-slip rubber sole and a breathable upper. Easy on-and-off with elastic laces.",
    shortDescription: "Lightweight sneakers with padded collar and non-slip sole.",
    price: 4499,
    originalPrice: 5999,
    category: "Kids",
    image: img("kids-shoes.jpg"),
    images: [img("kids-shoes.jpg")],
    rating: 4.3,
    reviewCount: 167,
    stock: 55,
    specs: [
      { label: "Upper", value: "Synthetic mesh" },
      { label: "Sole", value: "Rubber, non-slip" },
      { label: "Closure", value: "Elastic laces" },
    ],
    sizes: ["3", "4", "5", "6", "7", "8"],
    colors: ["Red", "Blue", "Pink"],
  },
  {
    id: "p015",
    name: "Kids' Backpack with Laptop Sleeve",
    description:
      "A sturdy school backpack with an insulated laptop sleeve, padded shoulder straps and a water-resistant coating. Sized for small backs.",
    shortDescription: "School backpack with insulated laptop sleeve and padded straps.",
    price: 2999,
    originalPrice: 3999,
    category: "Kids",
    image: img("kids-backpack.jpg"),
    images: [img("kids-backpack.jpg")],
    rating: 4.2,
    reviewCount: 140,
    stock: 100,
    isNew: true,
    specs: [
      { label: "Capacity", value: "20 L" },
      { label: "Laptop sleeve", value: "Up to 15.6 in" },
      { label: "Weight", value: "480 g" },
    ],
    colors: ["Navy", "Red", "Purple"],
  },
  {
    id: "p016",
    name: "Dimmable LED Desk Lamp",
    description:
      "An adjustable LED desk lamp with stepless dimming, three color temperatures and a flexible gooseneck. USB-rechargeable for power outages.",
    shortDescription: "Adjustable dimmable LED desk lamp with USB charging.",
    price: 5499,
    originalPrice: 7499,
    category: "Home & Living",
    image: img("desk-lamp.jpg"),
    images: [img("desk-lamp.jpg"), img("desk-lamp-2.jpg")],
    rating: 4.4,
    reviewCount: 190,
    stock: 45,
    isFeatured: true,
    specs: [
      { label: "Brightness", value: "Up to 800 lumens" },
      { label: "Color temperature", value: "2700K–6500K" },
      { label: "Power", value: "USB-C, 12-hour battery" },
    ],
    colors: ["White", "Black"],
  },
  {
    id: "p017",
    name: "Ceramic Coffee Mug Set (4)",
    description:
      "A set of four stoneware mugs with a matte glaze, comfortable handles and a 350 ml capacity. Dishwasher and microwave safe.",
    shortDescription: "Set of four matte stoneware mugs, 350 ml, dishwasher safe.",
    price: 3999,
    originalPrice: 5499,
    category: "Home & Living",
    image: img("mug-set.jpg"),
    images: [img("mug-set.jpg")],
    rating: 4.6,
    reviewCount: 240,
    stock: 80,
    specs: [
      { label: "Capacity", value: "350 ml per mug" },
      { label: "Material", value: "Stoneware, matte glaze" },
      { label: "Care", value: "Dishwasher and microwave safe" },
    ],
    colors: ["White", "Beige", "Grey"],
  },
  {
    id: "p018",
    name: "Hair Care Shampoo & Conditioner Kit",
    description:
      "A gentle shampoo and conditioner duo formulated for dry hair. Sulfate-free cleansers, natural oils and a lightweight finish.",
    shortDescription: "Sulfate-free shampoo and conditioner duo for dry hair.",
    price: 4299,
    originalPrice: 5999,
    category: "Beauty",
    image: img("hair-kit.jpg"),
    images: [img("hair-kit.jpg")],
    rating: 4.3,
    reviewCount: 322,
    stock: 110,
    specs: [
      { label: "Shampoo", value: "250 ml" },
      { label: "Conditioner", value: "250 ml" },
      { label: "Key ingredients", value: "Argan oil, coconut" },
    ],
  },
  {
    id: "p019",
    name: "Wireless Charging Pad",
    description:
      "A slim charging pad that works with Qi-enabled devices, with a non-slip surface and an indicator LED. Folds flat for easy storage.",
    shortDescription: "Slim Qi wireless charging pad with non-slip surface.",
    price: 6999,
    originalPrice: 9499,
    category: "Gadgets",
    image: img("charging-pad.jpg"),
    images: [img("charging-pad.jpg")],
    rating: 4.1,
    reviewCount: 155,
    stock: 40,
    specs: [
      { label: "Output", value: "15 W wired / 10 W wireless" },
      { label: "Compatibility", value: "Qi-enabled devices" },
      { label: "Power", value: "5 V / 3 A input" },
    ],
    colors: ["White", "Black"],
  },
  {
    id: "p020",
    name: "Leather Phone Case",
    description:
      "A slim genuine-leather phone case with a soft microfiber lining, precise button cutouts and a raised camera lip for protection.",
    shortDescription: "Slim leather phone case with microfiber lining and raised camera lip.",
    price: 3499,
    originalPrice: 4999,
    category: "Accessories",
    image: img("phone-case.jpg"),
    images: [img("phone-case.jpg")],
    rating: 4.5,
    reviewCount: 98,
    stock: 140,
    isBestSeller: true,
    specs: [
      { label: "Material", value: "Genuine leather" },
      { label: "Lining", value: "Microfiber" },
      { label: "Compatibility", value: "Check model" },
    ],
    colors: ["Black", "Brown", "Tan"],
  },
];

export const categoryList: Category[] = [
  "Electronics",
  "Men",
  "Women",
  "Kids",
  "Fashion",
  "Accessories",
  "Home & Living",
  "Beauty",
  "Sports",
  "Gadgets",
];

export const getProductById = (id: string): Product | undefined =>
  products.find((p) => p.id === id);

export const getRelatedProducts = (product: Product, limit = 4): Product[] => {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
};
