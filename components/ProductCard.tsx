import Link from "next/link";
import { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[#24160f]/15 bg-white">
      <div className="flex aspect-[4/5] items-center justify-center bg-[#e2a138] text-3xl font-black text-[#24160f] transition group-hover:scale-105">
        {product.name}
      </div>

      <div className="p-5">
        <p className="text-sm font-bold uppercase tracking-widest text-[#863d28]">
          {product.category}
        </p>

        <h3 className="mt-2 text-2xl font-black">{product.name}</h3>

        <p className="mt-2 text-lg font-bold">
          ₡{product.price.toLocaleString("es-CR")}
        </p>

        <Link
          href={`/producto/${product.id}`}
          className="mt-5 inline-block rounded-full bg-[#24160f] px-5 py-2 text-sm font-bold text-[#f7ead2] hover:bg-[#cf5a2b]"
        >
          Ver pieza
        </Link>
      </div>
    </article>
  );
}