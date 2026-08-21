import tee from "@/assets/product-tee.jpg";
import hoodie from "@/assets/product-hoodie.jpg";
import cap from "@/assets/product-cap.jpg";
import backpack from "@/assets/product-backpack.jpg";
import patches from "@/assets/product-patches.jpg";
import modular from "@/assets/modular-backpack.jpg";

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: "playeras" | "hoodies" | "gorras" | "mochilas" | "parches";
  price: number;
  compareAt?: number;
  image: string;
  gallery: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  stock: number;
  rating: number;
  reviews: number;
  description: string;
  badge?: string;
  bestseller?: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "tee-intention-black",
    name: "Tee Intention Black",
    category: "playeras",
    price: 549,
    compareAt: 699,
    image: tee,
    gallery: [tee, hoodie, cap],
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Negro", hex: "#0F0F0F" }, { name: "Hueso", hex: "#F2EBDD" }],
    stock: 8,
    rating: 4.9,
    reviews: 142,
    description: "Playera oversize de algodón premium 240gsm. Corte boxy, caída perfecta y bordado tonal en el pecho. Hecha para vestir con intención.",
    badge: "BESTSELLER",
    bestseller: true,
  },
  {
    id: "2",
    slug: "hoodie-night-rider",
    name: "Hoodie Night Rider",
    category: "hoodies",
    price: 1199,
    compareAt: 1499,
    image: hoodie,
    gallery: [hoodie, tee, modular],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [{ name: "Negro", hex: "#0F0F0F" }],
    stock: 5,
    rating: 4.8,
    reviews: 98,
    description: "Hoodie oversize 100% algodón felpa pesada 420gsm. Forro polar interno, capucha doble y cordones tonales. Diseñado para la calle.",
    bestseller: true,
  },
  {
    id: "3",
    slug: "snapback-eagle-gold",
    name: "Snapback Eagle Gold",
    category: "gorras",
    price: 449,
    image: cap,
    gallery: [cap, tee],
    sizes: ["Único"],
    colors: [{ name: "Negro / Oro", hex: "#0F0F0F" }],
    stock: 14,
    rating: 4.7,
    reviews: 56,
    description: "Snapback estructurada con bordado 3D dorado. Visera plana, ajuste universal.",
  },
  {
    id: "4",
    slug: "modular-backpack-r1",
    name: "Modular Backpack R1",
    category: "mochilas",
    price: 1899,
    compareAt: 2299,
    image: backpack,
    gallery: [backpack, modular],
    sizes: ["25L"],
    colors: [{ name: "Negro Tactical", hex: "#0F0F0F" }],
    stock: 3,
    rating: 5.0,
    reviews: 211,
    description: "Mochila modular con sistema MOLLE + paneles velcro. Compartimento para laptop 15\", base impermeable, herrajes metálicos. Personalizable con todos nuestros parches.",
    badge: "NUEVO",
    bestseller: true,
  },
  {
    id: "5",
    slug: "patch-pack-essentials",
    name: "Patch Pack Essentials",
    category: "parches",
    price: 299,
    image: patches,
    gallery: [patches, modular],
    sizes: ["Set x6"],
    colors: [{ name: "Multicolor", hex: "#FDF001" }],
    stock: 22,
    rating: 4.9,
    reviews: 87,
    description: "Set de 6 parches bordados con velcro: rayo, calavera, águila, rosa, estrella y smiley. Compatibles con toda la línea modular.",
  },
  {
    id: "6",
    slug: "tee-cause-rosa",
    name: "Tee Cause — Rosa",
    category: "playeras",
    price: 599,
    image: tee,
    gallery: [tee],
    sizes: ["S", "M", "L", "XL"],
    colors: [{ name: "Negro", hex: "#0F0F0F" }],
    stock: 12,
    rating: 4.9,
    reviews: 64,
    description: "El 20% de cada playera se dona a fundaciones contra el cáncer de mama. Diseño en colaboración con artistas locales.",
    badge: "CAUSA",
  },
];

export const categories = [
  { slug: "playeras", name: "Playeras", count: 12 },
  { slug: "hoodies", name: "Hoodies", count: 8 },
  { slug: "gorras", name: "Gorras", count: 6 },
  { slug: "mochilas", name: "Mochilas", count: 4 },
  { slug: "parches", name: "Parches", count: 18 },
];

export const formatMXN = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);
