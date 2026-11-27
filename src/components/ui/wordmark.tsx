type WordmarkProps = {
  size?: "sm" | "lg";
};

/** Logotipo: tres lomos de libro y el nombre en serif. */
export function Wordmark({ size = "sm" }: WordmarkProps) {
  const text = size === "lg" ? "text-3xl" : "text-xl";
  return (
    <span className="inline-flex items-end gap-2 text-ink">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={size === "lg" ? "h-8 w-8" : "h-6 w-6"}
        fill="currentColor"
      >
        <rect x="3" y="5" width="4" height="15" rx="0.5" className="fill-bottle" />
        <rect x="8.5" y="3" width="4" height="17" rx="0.5" className="fill-oxblood" />
        <rect x="14" y="7" width="3.5" height="13" rx="0.5" transform="rotate(-12 15.75 20)" className="fill-ochre" />
        <rect x="2" y="20.5" width="20" height="1.5" />
      </svg>
      <span className={`font-serif ${text} font-semibold leading-none tracking-tight`}>Estantería</span>
    </span>
  );
}
