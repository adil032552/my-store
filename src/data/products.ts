export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  stock: number;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    description: "Premium noise-cancelling wireless headphones with 30hr battery life.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    category: "Electronics",
    rating: 4.5,
    stock: 25,
  },
  {
    id: "2",
    name: "Smart Watch",
    description: "Fitness tracking smart watch with heart rate monitor and GPS.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    category: "Electronics",
    rating: 4.3,
    stock: 18,
  },
  {
    id: "3",
    name: "Running Shoes",
    description: "Lightweight breathable running shoes for everyday training.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    category: "Fashion",
    rating: 4.6,
    stock: 40,
  },
  {
    id: "4",
    name: "Leather Backpack",
    description: "Handcrafted genuine leather backpack with laptop compartment.",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    category: "Fashion",
    rating: 4.7,
    stock: 12,
  },
  {
    id: "5",
    name: "Coffee Maker",
    description: "Programmable 12-cup coffee maker with thermal carafe.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600&q=80",
    category: "Home",
    rating: 4.2,
    stock: 30,
  },
  {
    id: "6",
    name: "Desk Lamp",
    description: "Adjustable LED desk lamp with touch control and USB port.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    category: "Home",
    rating: 4.4,
    stock: 50,
  },
  {
    id: "7",
    name: "Sunglasses",
    description: "Polarized UV400 sunglasses with classic aviator frame.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80",
    category: "Fashion",
    rating: 4.1,
    stock: 35,
  },
  {
    id: "8",
    name: "Bluetooth Speaker",
    description: "Portable waterproof bluetooth speaker with 360° sound.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80",
    category: "Electronics",
    rating: 4.5,
    stock: 22,
  },
];

export const categories = ["All", "Electronics", "Fashion", "Home"];
