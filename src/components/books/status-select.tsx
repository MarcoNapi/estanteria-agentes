"use client";

import { startTransition, useActionState, useId, useOptimistic, type ChangeEvent } from "react";
import { changeStatus, type StatusChangeState } from "@/app/estanteria/actions";
import { BOOK_STATUSES, STATUS_LABELS, type BookStatus } from "@/lib/books/types";

type StatusSelectProps = {
  bookId: string;
  bookTitle: string;
  status: BookStatus;
};

const initialState: StatusChangeState = {};

const isStatus = (value: string): value is BookStatus => (BOOK_STATUSES as readonly string[]).includes(value);

/**
 * Selector de cambio rápido de estado: guarda al elegir una opción (FUN-06).
 * Muestra el estado elegido mientras se guarda; si el guardado falla, vuelve al estado guardado
 * (el valor optimista se descarta al terminar la acción y queda el `status` que llega del servidor).
 */
export function StatusSelect({ bookId, bookTitle, status }: StatusSelectProps) {
  const [state, formAction, pending] = useActionState(changeStatus, initialState);
  const [shownStatus, setShownStatus] = useOptimistic(status);
  const selectId = `estado-${useId()}`;

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const next = event.target.value;
    if (!isStatus(next) || next === status) return;
    const formData = new FormData();
    formData.set("id", bookId);
    formData.set("status", next);
    startTransition(() => {
      setShownStatus(next);
      formAction(formData);
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <label htmlFor={selectId} className="sr-only">
        Estado de {bookTitle}
      </label>
      <select
        id={selectId}
        name="status"
        value={shownStatus}
        disabled={pending}
        aria-describedby={state.message ? `${selectId}-error` : undefined}
        onChange={handleChange}
        className="rounded-sm border border-line-strong bg-card py-1.5 pl-2.5 pr-8 text-sm font-semibold text-ink disabled:opacity-60"
      >
        {BOOK_STATUSES.map((option) => (
          <option key={option} value={option}>
            {STATUS_LABELS[option]}
          </option>
        ))}
      </select>
      <span aria-live="polite" className="text-xs text-ink-muted">
        {pending ? "Guardando…" : null}
      </span>
      {state.message && !pending ? (
        <p id={`${selectId}-error`} role="alert" className="w-full text-xs font-medium text-oxblood">
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
