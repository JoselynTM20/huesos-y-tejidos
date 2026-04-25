import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "Camiseta Cráneo Botánico",
    category: "Camisetas",
    price: 14500,
    sizes: ["S", "M", "L"],
    image: "/products/camiseta-1.jpg",
    description:
      "Pieza inspirada en la relación entre estructura ósea y naturaleza orgánica.",
  },
  {
    id: 2,
    name: "Tote Bag Huesos y Tejidos",
    category: "Accesorios",
    price: 9500,
    sizes: ["Única"],
    image: "/products/tote-1.jpg",
    description:
      "Bolso ilustrado con estética anatómica y gráfica artesanal.",
  },
  {
    id: 3,
    name: "Hoodie Tejido Orgánico",
    category: "Hoodies",
    price: 28500,
    sizes: ["M", "L", "XL"],
    image: "/products/hoodie-1.jpg",
    description:
      "Hoodie cómodo con ilustración conceptual inspirada en texturas vivas.",
  },
];
