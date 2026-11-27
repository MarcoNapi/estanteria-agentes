import Link from "next/link";
import { Shelf } from "@/components/landing/shelf";
import { buttonPrimary, buttonSecondary } from "@/components/ui/styles";
import { Wordmark } from "@/components/ui/wordmark";

const ADVANTAGES = [
  {
    numeral: "I",
    title: "Tres estantes, todo en orden",
    text: "Pendientes, leyendo y leídos. Cambia un libro de estante desde su tarjeta, sin formularios.",
  },
  {
    numeral: "II",
    title: "Tus números, sin hojas de cálculo",
    text: "Páginas leídas, valoración media y libros terminados este año, siempre al día.",
  },
  {
    numeral: "III",
    title: "Solo para tus ojos",
    text: "Tu estantería es privada. Nadie más puede ver, cambiar ni borrar tus libros.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 pt-6 sm:px-6">
        <Wordmark />
        <nav aria-label="Cuenta" className="flex items-center gap-1 sm:gap-2">
          <Link href="/entrar" className="rounded-sm px-3 py-2 text-sm font-semibold text-ink-soft hover:text-ink">
            Entrar
          </Link>
          <Link href="/registro" className={`${buttonSecondary} px-3 sm:px-4`}>
            Crear cuenta
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-5xl gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-[1.1fr_1fr] md:items-end md:pt-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-bottle">Registro personal de lecturas</p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl">
              Cada libro, en su sitio.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Estantería es tu cuaderno de lecturas: apunta lo que quieres leer, sigue lo que tienes entre manos y
              guarda lo que has terminado con tu valoración.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/registro" className={`${buttonPrimary} px-6 py-3 text-base`}>
                Crear cuenta
              </Link>
              <Link href="/entrar" className={`${buttonSecondary} px-6 py-3 text-base`}>
                Entrar
              </Link>
            </div>
          </div>
          <Shelf />
        </section>

        <section aria-labelledby="ventajas" className="border-y border-line bg-card/60">
          <div className="mx-auto w-full max-w-5xl px-4 py-14 sm:px-6">
            <h2 id="ventajas" className="font-serif text-2xl font-semibold tracking-tight">
              Pensada para quien lee
            </h2>
            <ol className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
              {ADVANTAGES.map((advantage) => (
                <li key={advantage.numeral} className="border-t-2 border-ink pt-4">
                  <span className="font-serif text-sm font-semibold text-bottle">{advantage.numeral}</span>
                  <h3 className="mt-1 font-serif text-xl font-semibold">{advantage.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{advantage.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer className="mx-auto w-full max-w-5xl px-4 py-8 text-sm text-ink-muted sm:px-6">
        Estantería. Un registro de lecturas sencillo y privado.
      </footer>
    </div>
  );
}
