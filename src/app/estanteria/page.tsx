import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BookCard } from "@/components/books/book-card";
import { EmptyShelf, NoResults } from "@/components/books/empty-states";
import { FilterTabs } from "@/components/books/filter-tabs";
import { SearchForm } from "@/components/books/search-form";
import { ShelfSkeleton } from "@/components/books/shelf-skeleton";
import { StatsPanel } from "@/components/books/stats-panel";
import { buttonPrimary } from "@/components/ui/styles";
import { requireUser } from "@/lib/auth/user";
import { currentYear } from "@/lib/books/dates";
import { computeStats } from "@/lib/books/stats";
import { listBooks, listStatsInput } from "@/lib/data/books";
import { parseListFilters } from "@/lib/validation/book";

export const metadata: Metadata = {
  title: "Tu estantería",
};

async function ShelfContent({ searchParams }: { searchParams: PageProps<"/estanteria">["searchParams"] }) {
  const { supabase, user } = await requireUser();
  const filters = parseListFilters(await searchParams);
  const [books, statsInput] = await Promise.all([
    listBooks(supabase, user.id, filters),
    listStatsInput(supabase, user.id),
  ]);
  const stats = computeStats(statsInput, currentYear());
  const filtering = Boolean(filters.estado || filters.q);

  return (
    <div className="space-y-8">
      <StatsPanel stats={stats} />

      {stats.total === 0 ? (
        <EmptyShelf />
      ) : (
        <section aria-labelledby="listado" className="space-y-5">
          <h2 id="listado" className="sr-only">
            Listado de libros
          </h2>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <FilterTabs current={filters.estado} query={filters.q} stats={stats} />
            <SearchForm status={filters.estado} query={filters.q} />
          </div>

          {filtering ? (
            <p className="text-sm text-ink-muted" aria-live="polite">
              {books.length === 1 ? "1 libro" : `${books.length} libros`}
              {filters.q ? ` para «${filters.q}»` : null}
            </p>
          ) : null}

          {books.length === 0 ? (
            <NoResults />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {books.map((book) => (
                <li key={book.id}>
                  <BookCard book={book} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}

export default function ShelfPage({ searchParams }: PageProps<"/estanteria">) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-4xl font-semibold tracking-tight">Tu estantería</h1>
          <p className="mt-2 text-ink-soft">Lo que quieres leer, lo que tienes entre manos y lo que ya has terminado.</p>
        </div>
        <Link href="/estanteria/nuevo" className={`${buttonPrimary} self-start sm:self-auto`}>
          Añadir libro
        </Link>
      </div>
      <Suspense fallback={<ShelfSkeleton />}>
        <ShelfContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
