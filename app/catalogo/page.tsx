import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export default function CatalogoPage() {
  return (
    <main className="px-6 py-16">
      <section className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#863d28]">
          Catálogo
        </p>

        <h1 className="mt-4 text-5xl font-black">Archivo de piezas</h1>

        <p className="mt-4 max-w-2xl text-lg leading-8">
          Una selección de prendas y accesorios inspirados en huesos, tejidos,
          naturaleza e ilustración anatómica.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}