import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookForm } from "@/components/books/book-form";
import { DeleteBook } from "@/components/books/delete-book";
import { FormSkeleton } from "@/components/books/form-skeleton";
import { PageHeading } from "@/components/books/page-heading";
import { cardBase } from "@/components/ui/styles";
import { requireUser } from "@/lib/auth/user";
import { getBook } from "@/lib/data/books";
import { bookIdSchema } from "@/lib/validation/book";
import { updateBook } from "./actions";

export const metadata: Metadata = {
  title: "Editar libro",
};

async function EditBookContent({ params }: { params: PageProps<"/estanteria/[id]">["params"] }) {
  const { supabase, user } = await requireUser();
  const id = bookIdSchema.safeParse((await params).id);
  if (!id.success) {
    notFound();
  }

  const book = await getBook(supabase, user.id, id.data);
  if (!book) {
    notFound();
  }

  const values = {
    title: book.title,
    author: book.author,
    status: book.status,
    rating: book.rating?.toString() ?? "",
    pages: book.pages?.toString() ?? "",
    notes: book.notes ?? "",
    finished_at: book.finished_at ?? "",
  };

  return (
    <>
      <div className={`${cardBase} px-5 py-6 sm:px-8 sm:py-8`}>
        <p className="mb-6 font-serif text-xl font-semibold break-words">{book.title}</p>
        <BookForm action={updateBook} values={values} submitLabel="Guardar cambios" bookId={book.id} />
      </div>
      <DeleteBook bookId={book.id} bookTitle={book.title} />
    </>
  );
}

export default function EditBookPage({ params }: PageProps<"/estanteria/[id]">) {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <PageHeading title="Editar libro" intro="Cambia lo que necesites y guarda." />
      <Suspense
        fallback={
          <div className={`${cardBase} px-5 py-6 sm:px-8 sm:py-8`}>
            <FormSkeleton />
          </div>
        }
      >
        <EditBookContent params={params} />
      </Suspense>
    </div>
  );
}
