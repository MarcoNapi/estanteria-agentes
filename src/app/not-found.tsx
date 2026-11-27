import type { Metadata } from "next";
import Link from "next/link";
import { buttonPrimary } from "@/components/ui/styles";
import { Wordmark } from "@/components/ui/wordmark";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-4 text-center">
      <Wordmark size="lg" />
      <h1 className="mt-10 font-serif text-3xl font-semibold">Aquí no hay ningún libro</h1>
      <p className="mt-3 text-ink-soft">La página que buscas no existe o ha cambiado de sitio.</p>
      <Link href="/" className={`${buttonPrimary} mt-8`}>
        Ir a la portada
      </Link>
    </main>
  );
}
