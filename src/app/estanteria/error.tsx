"use client";

import Link from "next/link";
import { buttonPrimary, buttonSecondary, cardBase } from "@/components/ui/styles";

type ErrorPageProps = {
  error: unknown;
  retry: () => void;
};

export default function ShelfError({ retry }: ErrorPageProps) {
  return (
    <div className={`${cardBase} mx-auto max-w-xl px-6 py-10 text-center`}>
      <h1 className="font-serif text-2xl font-semibold">Algo se ha torcido</h1>
      <p className="mt-3 text-ink-soft">
        No hemos podido cargar esta página. Tus libros están a salvo; prueba otra vez en un momento.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
        <button type="button" onClick={() => retry()} className={buttonPrimary}>
          Reintentar
        </button>
        <Link href="/estanteria" className={buttonSecondary}>
          Volver a tu estantería
        </Link>
      </div>
    </div>
  );
}
