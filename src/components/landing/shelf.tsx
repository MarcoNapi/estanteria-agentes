type Spine = {
  title: string;
  height: string;
  width: string;
  tone: string;
  tilt?: boolean;
  wide?: boolean;
};

const SPINES: Spine[] = [
  { title: "Rayuela", height: "h-52", width: "w-11", tone: "bg-bottle text-card" },
  { title: "Pedro Páramo", height: "h-44", width: "w-9", tone: "bg-ochre-soft text-ink" },
  { title: "La Regenta", height: "h-56", width: "w-12", tone: "bg-oxblood text-card" },
  { title: "Ficciones", height: "h-40", width: "w-8", tone: "bg-ink text-paper" },
  { title: "Nada", height: "h-48", width: "w-10", tone: "bg-paper-deep text-ink", wide: true },
  { title: "Niebla", height: "h-44", width: "w-9", tone: "bg-bottle-dark text-card", wide: true },
  { title: "Los detectives salvajes", height: "h-56", width: "w-12", tone: "bg-ochre text-card", wide: true },
  { title: "Tiempo de silencio", height: "h-36", width: "w-10", tone: "bg-oxblood-soft text-oxblood", tilt: true, wide: true },
];

/** Ilustración decorativa: una balda con lomos de libros. */
export function Shelf() {
  return (
    <div aria-hidden="true" className="relative">
      <div className="flex items-end gap-1.5 overflow-hidden px-2">
        {SPINES.map((spine) => (
          <div
            key={spine.title}
            className={`${spine.height} ${spine.width} ${spine.tone} ${spine.wide ? "hidden sm:flex" : "flex"} ${
              spine.tilt ? "origin-bottom-left rotate-[8deg]" : ""
            } shrink-0 items-center justify-center rounded-t-[3px] border border-ink/15 shadow-[inset_-3px_0_0_rgba(0,0,0,0.08)]`}
          >
            <span className="font-serif text-xs font-medium tracking-wide [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
              {spine.title}
            </span>
          </div>
        ))}
      </div>
      <div className="h-3 rounded-[2px] bg-ink" />
      <div className="mx-3 h-2 bg-ink/20" />
    </div>
  );
}
