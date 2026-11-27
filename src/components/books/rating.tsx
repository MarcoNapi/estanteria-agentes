type RatingProps = {
  value: number;
};

/** Valoración como estrellas con texto alternativo y "4/5" visible. */
export function Rating({ value }: RatingProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span role="img" aria-label={`Valoración: ${value} de 5`} className="inline-flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            aria-hidden="true"
            viewBox="0 0 20 20"
            className={`h-3.5 w-3.5 ${star <= value ? "fill-ochre" : "fill-line"}`}
          >
            <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z" />
          </svg>
        ))}
      </span>
      <span aria-hidden="true" className="text-sm font-semibold tabular-nums text-ink-soft">
        {value}/5
      </span>
    </span>
  );
}
