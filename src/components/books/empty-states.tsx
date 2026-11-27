import Link from "next/link";
import { buttonPrimary, buttonSecondary } from "@/components/ui/styles";

export function EmptyShelf() {
  return (
    <div className="rounded-sm border border-dashed border-line-strong bg-card/60 px-6 py-14 text-center">
      <h2 className="font-serif text-2xl font-semibold">Tu estantería está vacía</h2>
      <p className="mx-auto mt-3 max-w-md text-ink-soft">
        Empieza por el libro que tienes en la mesilla o por ese que llevas tiempo queriendo leer.
      </p>
      <Link href="/estanteria/nuevo" className={`${buttonPrimary} mt-6`}>
        Añadir mi primer libro
      </Link>
    </div>
  );
}

export function NoResults() {
  return (
    <div className="rounded-sm border border-dashed border-line-strong bg-card/60 px-6 py-12 text-center">
      <h2 className="font-serif text-xl font-semibold">No hay libros que coincidan</h2>
      <p className="mx-auto mt-2 max-w-md text-ink-soft">Prueba con otra búsqueda o mira todos tus libros.</p>
      <Link href="/estanteria" className={`${buttonSecondary} mt-5`}>
        Quitar filtros
      </Link>
    </div>
  );
}
