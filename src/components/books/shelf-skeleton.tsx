/** Esqueleto mientras se cargan los libros. */
export function ShelfSkeleton() {
  return (
    <div className="space-y-8" aria-busy="true">
      <p className="sr-only" role="status">
        Cargando tus libros…
      </p>
      <div className="h-40 animate-pulse rounded-sm border border-line bg-card lg:h-24" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-44 animate-pulse rounded-sm border border-line bg-card" />
        ))}
      </div>
    </div>
  );
}
