"use client";

import Link from "next/link";
import { FormMessage } from "@/components/forms/form-message";
import { SubmitButton } from "@/components/forms/submit-button";
import { useFormAction } from "@/components/forms/use-form-action";
import { buttonSecondary } from "@/components/ui/styles";
import type { BookFormState, BookFormValues } from "@/lib/books/form-state";
import { BookFields } from "./book-fields";

type BookFormProps = {
  action: (state: BookFormState, formData: FormData) => Promise<BookFormState>;
  values: BookFormValues;
  submitLabel: string;
  bookId?: string;
};

const initialState: BookFormState = {};

/** Formulario de alta y edición de libros. Los errores aparecen junto a cada campo. */
export function BookForm({ action, values, submitLabel, bookId }: BookFormProps) {
  const { state, formAction, pending, onSubmit } = useFormAction(action, initialState);

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="space-y-6">
      {bookId ? <input type="hidden" name="id" value={bookId} /> : null}
      <FormMessage message={state.message} />
      <BookFields values={values} errors={state.fieldErrors} />
      <div className="flex flex-col-reverse gap-3 border-t border-line pt-5 sm:flex-row sm:justify-end">
        <Link href="/estanteria" className={buttonSecondary}>
          Cancelar
        </Link>
        <SubmitButton pending={pending} label={submitLabel} />
      </div>
    </form>
  );
}
