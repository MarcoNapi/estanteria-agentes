import Link from "next/link";
import { buttonPrimary, cardBase } from "@/components/ui/styles";

export default function ShelfNotFound() {
  return (
    <div className={`${cardBase} mx-auto max-w-xl px-6 py-10 text-center`}>
      <h1 className="font-serif text-2xl font-semibold">Este libro no está en tu estantería</h1>
      <p className="mt-3 text-ink-soft">Puede que lo hayas borrado o que el enlace no sea correcto.</p>
      <Link href="/estanteria" className={`${buttonPrimary} mt-6`}>
        Volver a tu estantería
      </Link>
    </div>
  );
}
