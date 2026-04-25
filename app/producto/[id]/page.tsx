import Link from "next/link";
import { products } from "@/data/products";
import { AddToCartButton } from "@/components/AddToCartButton";

type ProductDetailPageProps = {
    params: Promise<{
      id: string;
    }>;
  };

  export default async function ProductDetailPage({
    params,
  }: ProductDetailPageProps) {
    const { id } = await params;
  
    const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <main className="px-6 py-20">
        <section className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-black">Producto no encontrado</h1>

          <Link
            href="/catalogo"
            className="mt-6 inline-block rounded-full bg-[#24160f] px-6 py-3 font-bold text-[#f7ead2]"
          >
            Volver al catálogo
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="px-6 py-16">
      <section className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div className="rounded-[2rem] bg-[#e2a138] p-8">
          <div className="flex aspect-[4/5] items-center justify-center rounded-[1.5rem] bg-[#24160f]/10 text-center text-5xl font-black text-[#24160f]">
            {product.name}
          </div>
        </div>

        <div>
          <Link
            href="/catalogo"
            className="text-sm font-bold uppercase tracking-widest text-[#863d28] hover:text-[#cf5a2b]"
          >
            ← Volver al catálogo
          </Link>

          <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-[#607a4a]">
            {product.category}
          </p>

          <h1 className="mt-4 text-5xl font-black">{product.name}</h1>

          <p className="mt-6 text-3xl font-black">
            ₡{product.price.toLocaleString("es-CR")}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-8">
            {product.description}
          </p>

          <AddToCartButton product={product} />
        </div>
      </section>
    </main>
  );
}