import Link from "next/link";

type PageHeadingProps = {
  title: string;
  intro: string;
};

export function PageHeading({ title, intro }: PageHeadingProps) {
  return (
    <div>
      <Link href="/estanteria" className="text-sm font-semibold text-bottle underline-offset-4 hover:underline">
        <span aria-hidden="true">← </span>Volver a tu estantería
      </Link>
      <h1 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-2 text-ink-soft">{intro}</p>
    </div>
  );
}
