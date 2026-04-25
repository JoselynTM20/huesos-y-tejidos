"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CestaPage() {
  const { cart, removeFromCart, clearCart, total } = useCart();

  if (cart.length === 0) {
    return (
      <main className="px-6 py-20">
        <section className="mx-auto max-w-4xl text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#863d28]">
            Cesta
          </p>

          <h1 className="mt-4 text-5xl font-black">Tu cesta está vacía</h1>

          <p className="mt-4 text-lg">
            Todavía no has agregado ninguna pieza.
          </p>

          <Link
            href="/catalogo"
            className="mt-8 inline-block rounded-full bg-[#24160f] px-8 py-3 font-bold text-[#f7ead2] hover:bg-[#cf5a2b]"
          >
            Explorar catálogo
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="px-6 py-16">
      <section className="mx-auto max-w-5xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#863d28]">
          Cesta
        </p>

        <h1 className="mt-4 text-5xl font-black">Tus piezas seleccionadas</h1>

        <div className="mt-10 space-y-5">
          {cart.map((item) => (
            <article
              key={`${item.id}-${item.selectedSize}`}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-[#24160f]/15 bg-white p-6 md:flex-row md:items-center"
            >
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-[#863d28]">
                  {item.category}
                </p>

                <h2 className="mt-2 text-2xl font-black">{item.name}</h2>

                <p className="mt-2">
                  Talla: <strong>{item.selectedSize}</strong>
                </p>

                <p>
                  Cantidad: <strong>{item.quantity}</strong>
                </p>
              </div>

              <div className="text-left md:text-right">
                <p className="text-2xl font-black">
                  ₡{(item.price * item.quantity).toLocaleString("es-CR")}
                </p>

                <button
                  onClick={() => removeFromCart(item.id, item.selectedSize)}
                  className="mt-4 rounded-full border border-[#863d28] px-5 py-2 text-sm font-bold text-[#863d28] hover:bg-[#863d28] hover:text-white"
                >
                  Eliminar
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-[#607a4a] p-8 text-[#f7ead2]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em]">
                Total estimado
              </p>

              <p className="mt-2 text-4xl font-black">
                ₡{total.toLocaleString("es-CR")}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={clearCart}
                className="rounded-full border border-[#f7ead2] px-6 py-3 font-bold hover:bg-[#f7ead2] hover:text-[#24160f]"
              >
                Vaciar cesta
              </button>

              <button className="rounded-full bg-[#e2a138] px-6 py-3 font-black text-[#24160f] hover:bg-[#cf5a2b] hover:text-white">
                Finalizar compra
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}