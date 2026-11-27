"use client";

import { useId, useState } from "react";
import { Field, fieldA11y } from "@/components/forms/field";
import { inputBase } from "@/components/ui/styles";
import type { BookFormValues } from "@/lib/books/form-state";
import { BOOK_STATUSES, STATUS_LABELS, type BookStatus } from "@/lib/books/types";
import { BOOK_LIMITS, type BookField } from "@/lib/validation/book";

type BookFieldsProps = {
  values: BookFormValues;
  errors?: Partial<Record<BookField, string>>;
};

const RATING_OPTIONS = [
  { value: "", label: "Sin valorar" },
  { value: "5", label: "5 de 5" },
  { value: "4", label: "4 de 5" },
  { value: "3", label: "3 de 5" },
  { value: "2", label: "2 de 5" },
  { value: "1", label: "1 de 5" },
];

const isStatus = (value: string): value is BookStatus => (BOOK_STATUSES as readonly string[]).includes(value);

export function BookFields({ values, errors = {} }: BookFieldsProps) {
  const [status, setStatus] = useState<BookStatus>(values.status);
  const uid = useId();
  const fid = (name: BookField) => `${name}-${uid}`;
  const finishedHint = "Si la dejas vacía, se pondrá la fecha de hoy.";

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Field id={fid("title")} label="Título" error={errors.title}>
          <input {...fieldA11y(fid("title"), errors.title)} name="title" type="text" defaultValue={values.title} maxLength={BOOK_LIMITS.titleMax} className={inputBase} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field id={fid("author")} label="Autor o autora" error={errors.author}>
          <input {...fieldA11y(fid("author"), errors.author)} name="author" type="text" defaultValue={values.author} maxLength={BOOK_LIMITS.authorMax} className={inputBase} />
        </Field>
      </div>
      <Field id={fid("status")} label="Estado" error={errors.status}>
        <select
          {...fieldA11y(fid("status"), errors.status)}
          name="status"
          value={status}
          onChange={(event) => {
            if (isStatus(event.target.value)) setStatus(event.target.value);
          }}
          className={inputBase}
        >
          {BOOK_STATUSES.map((option) => (
            <option key={option} value={option}>
              {STATUS_LABELS[option]}
            </option>
          ))}
        </select>
      </Field>
      <Field id={fid("pages")} label="Páginas" optional error={errors.pages}>
        <input
          {...fieldA11y(fid("pages"), errors.pages)}
          name="pages"
          type="number"
          inputMode="numeric"
          min={BOOK_LIMITS.pagesMin}
          max={BOOK_LIMITS.pagesMax}
          defaultValue={values.pages}
          className={inputBase}
        />
      </Field>
      <fieldset hidden={status !== "leido"} className="grid gap-5 rounded-sm border border-line bg-paper/60 p-4 sm:col-span-2 sm:grid-cols-2">
        <legend className="px-1 text-sm font-semibold text-bottle">Solo para libros leídos</legend>
        <Field id={fid("rating")} label="Valoración" optional error={errors.rating}>
          <select {...fieldA11y(fid("rating"), errors.rating)} name="rating" defaultValue={values.rating} className={inputBase}>
            {RATING_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id={fid("finished_at")} label="Fecha de fin" optional error={errors.finished_at} hint={finishedHint}>
          <input {...fieldA11y(fid("finished_at"), errors.finished_at, finishedHint)} name="finished_at" type="date" defaultValue={values.finished_at} className={inputBase} />
        </Field>
      </fieldset>
      <div className="sm:col-span-2">
        <Field id={fid("notes")} label="Notas" optional error={errors.notes} hint={`Hasta ${BOOK_LIMITS.notesMax} caracteres.`}>
          <textarea
            {...fieldA11y(fid("notes"), errors.notes, `Hasta ${BOOK_LIMITS.notesMax} caracteres.`)}
            name="notes"
            rows={4}
            defaultValue={values.notes}
            maxLength={BOOK_LIMITS.notesMax}
            className={inputBase}
          />
        </Field>
      </div>
    </div>
  );
}
