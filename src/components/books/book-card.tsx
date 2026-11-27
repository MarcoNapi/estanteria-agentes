import Link from "next/link";
import { formatDate } from "@/lib/books/dates";
import { formatNumber } from "@/lib/books/stats";
import type { Book } from "@/lib/books/types";
import { Rating } from "./rating";
import { STATUS_TONES, StatusBadge } from "./status-badge";
import { StatusSelect } from "./status-select";

/** Tarjeta de un libro en el listado. */
export function BookCard({ book }: { book: Book }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-sm border border-line bg-card pl-2">
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 ${STATUS_TONES[book.status].spine}`} />
      <div className="flex flex-1 flex-col gap-3 px-4 pb-4 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-serif text-lg font-semibold leading-snug break-words">{book.title}</h3>
            <p className="mt-0.5 text-ink-soft break-words">{book.author}</p>
          </div>
          <StatusBadge status={book.status} />
        </div>

        <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-muted">
          {book.pages ? (
            <div>
              <dt className="sr-only">Páginas</dt>
              <dd>{formatNumber(book.pages)} págs.</dd>
            </div>
          ) : null}
          {book.rating ? (
            <div>
              <dt className="sr-only">Valoración</dt>
              <dd>
                <Rating value={book.rating} />
              </dd>
            </div>
          ) : null}
          {book.finished_at ? (
            <div>
              <dt className="sr-only">Fecha de fin</dt>
              <dd>
                Terminado el <time dateTime={book.finished_at}>{formatDate(book.finished_at)}</time>
              </dd>
            </div>
          ) : null}
        </dl>

        {book.notes ? <p className="line-clamp-2 text-sm italic text-ink-soft">{book.notes}</p> : null}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
          <StatusSelect bookId={book.id} bookTitle={book.title} status={book.status} />
          <Link
            href={`/estanteria/${book.id}`}
            className="shrink-0 rounded-sm px-2 py-1.5 text-sm font-semibold text-bottle underline-offset-4 hover:underline"
          >
            Editar<span className="sr-only"> {book.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
