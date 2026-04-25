import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-[#24160f]/20 bg-[#f7ead2]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-bold tracking-tight">
          Huesos y Tejidos
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/catalogo" className="hover:text-[#cf5a2b]">
            Catálogo
          </Link>
          <Link href="/cesta" className="hover:text-[#cf5a2b]">
            Cesta
          </Link>
          <Link
            href="/login"
            className="rounded-full bg-[#24160f] px-5 py-2 text-[#f7ead2] hover:bg-[#863d28]"
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}