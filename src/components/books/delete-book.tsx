"use client";

import { useId, useState } from "react";
import { deleteBook, type DeleteBookState } from "@/app/estanteria/[id]/actions";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { useFormAction } from "@/components/forms/use-form-action";
import { buttonDanger, buttonSecondary } from "@/components/ui/styles";

type DeleteBookProps = {
  bookId: string;
  bookTitle: string;
};

const initialState: DeleteBookState = {};

/** Borrado con confirmación en dos pasos (FUN-02). */
export function DeleteBook({ bookId, bookTitle }: DeleteBookProps) {
  const [confirming, setConfirming] = useState(false);
  const headingId = `borrar-${useId()}`;
  const { state, formAction, pending, onSubmit } = useFormAction(deleteBook, initialState);

  return (
    <section aria-labelledby={headingId} className="rounded-sm border border-oxblood/25 bg-card px-5 py-5 sm:px-8">
      <h2 id={headingId} className="font-serif text-lg font-semibold">
        Borrar libro
      </h2>
      {confirming ? (
        <form action={formAction} onSubmit={onSubmit} className="mt-3 space-y-4">
          <input type="hidden" name="id" value={bookId} />
          <p role="alert" className="text-ink-soft">
            ¿Seguro que quieres borrar «{bookTitle}»? No se puede deshacer.
          </p>
          <FormMessage message={state.message} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <SubmitButton pending={pending} label="Sí, borrar" pendingLabel="Borrando…" className={buttonDanger} />
            <button type="button" onClick={() => setConfirming(false)} disabled={pending} className={buttonSecondary}>
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-soft">Se quitará de tu estantería y de tus estadísticas.</p>
          <button type="button" onClick={() => setConfirming(true)} className={`${buttonSecondary} text-oxblood`}>
            Borrar este libro
          </button>
        </div>
      )}
    </section>
  );
}
