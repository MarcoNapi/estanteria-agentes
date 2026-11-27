import type { Metadata } from "next";
import { Suspense } from "react";
import { BookForm } from "@/components/books/book-form";
import { FormSkeleton } from "@/components/books/form-skeleton";
import { PageHeading } from "@/components/books/page-heading";
import { cardBase } from "@/components/ui/styles";
import { requireUser } from "@/lib/auth/user";
import { EMPTY_BOOK_VALUES } from "@/lib/books/form-state";
import { createBook } from "./actions";

export const metadata: Metadata = {
  title: "Añadir libro",
};

async function NewBookForm() {
  await requireUser();
  return <BookForm action={createBook} values={EMPTY_BOOK_VALUES} submitLabel="Guardar libro" />;
}

export default function NewBookPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeading title="Añadir libro" intro="Apunta lo esencial; el resto lo puedes completar más adelante." />
      <div className={`${cardBase} px-5 py-6 sm:px-8 sm:py-8`}>
        <Suspense fallback={<FormSkeleton />}>
          <NewBookForm />
        </Suspense>
      </div>
    </div>
  );
}
