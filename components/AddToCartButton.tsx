"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { useCart } from "@/components/CartProvider";

type AddToCartButtonProps = {
  product: Product;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  function handleAddToCart() {
    addToCart(product, selectedSize);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  }

  return (
    <div className="mt-8">
      <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#863d28]">
        Selecciona talla
      </p>

      <div className="flex flex-wrap gap-3">
        {product.sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`rounded-full border px-5 py-2 font-bold transition ${
              selectedSize === size
                ? "border-[#24160f] bg-[#24160f] text-[#f7ead2]"
                : "border-[#24160f]/30 bg-transparent text-[#24160f] hover:border-[#24160f]"
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      <button
        onClick={handleAddToCart}
        className="mt-6 w-full rounded-full bg-[#cf5a2b] px-8 py-4 text-lg font-black text-white hover:bg-[#863d28]"
      >
        {added ? "Agregado a la cesta" : "Agregar a cesta"}
      </button>
    </div>
  );
}