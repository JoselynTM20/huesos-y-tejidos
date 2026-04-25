import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="bg-[#607a4a] px-6 py-24 text-[#f7ead2]">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.35em]">
              Colección orgánica
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              Huesos,
              <br />
              tejidos
              <br />
              y piezas vivas.
            </h1>

            <p className="mt-6 max-w-md text-lg text-[#f7ead2]/85">
              Ropa y accesorios con ilustraciones inspiradas en anatomía,
              naturaleza y gráfica artesanal.
            </p>

            <Link
              href="/catalogo"
              className="mt-8 inline-block rounded-full bg-[#e2a138] px-8 py-3 font-bold text-[#24160f] hover:bg-[#cf5a2b] hover:text-white"
            >
              Explorar colección
            </Link>
          </div>

          <div className="rounded-[2rem] border border-[#f7ead2]/30 bg-[#24160f]/20 p-8">
            <div className="flex aspect-square items-center justify-center rounded-[1.5rem] bg-[#e2a138] text-center text-4xl font-black text-[#24160f]">
              H&T
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm uppercase tracking-[0.3em] text-[#863d28]">
            La idea
          </p>

          <h2 className="mt-4 max-w-3xl text-4xl font-black">
            Una tienda pensada como archivo visual, no como catálogo genérico.
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-8">
            Cada prenda se presenta como una pieza: con historia, textura,
            color y una estética que mezcla lo anatómico con lo natural.
          </p>
        </div>
      </section>
    </main>
  );
}