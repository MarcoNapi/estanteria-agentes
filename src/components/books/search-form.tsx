import Form from "next/form";
import { useId } from "react";
import { buttonSecondary, inputBase } from "@/components/ui/styles";
import { BOOK_LIMITS } from "@/lib/validation/book";
import type { BookStatus } from "@/lib/books/types";

type SearchFormProps = {
  status?: BookStatus;
  query?: string;
};

/** Buscador por título o autor; envía ?q= conservando el filtro de estado. */
export function SearchForm({ status, query }: SearchFormProps) {
  const inputId = `buscar-${useId()}`;
  return (
    <Form action="/estanteria" role="search" className="flex w-full gap-2 sm:max-w-sm">
      {status ? <input type="hidden" name="estado" value={status} /> : null}
      <label htmlFor={inputId} className="sr-only">
        Buscar por título o autor
      </label>
      <input
        id={inputId}
        name="q"
        type="search"
        defaultValue={query}
        maxLength={BOOK_LIMITS.searchMax}
        placeholder="Buscar por título o autor"
        className={`${inputBase} py-2`}
      />
      <button type="submit" className={`${buttonSecondary} py-2`}>
        Buscar
      </button>
    </Form>
  );
}
