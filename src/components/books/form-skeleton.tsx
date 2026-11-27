export function FormSkeleton() {
  return (
    <div className="space-y-5" aria-busy="true">
      <p className="sr-only" role="status">
        Cargando el formulario…
      </p>
      {[0, 1, 2].map((item) => (
        <div key={item} className="space-y-2">
          <div className="h-4 w-24 animate-pulse rounded-sm bg-paper-deep" />
          <div className="h-11 animate-pulse rounded-sm bg-paper-deep" />
        </div>
      ))}
    </div>
  );
}
