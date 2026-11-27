import type { Book, BookStatus } from "@/lib/books/types";

type BookInsert = {
  id?: string;
  title: string;
  author: string;
  status?: BookStatus;
  rating?: number | null;
  pages?: number | null;
  notes?: string | null;
  finished_at?: string | null;
};

export type Database = {
  public: {
    Tables: {
      estanteria_books: {
        Row: Book;
        Insert: BookInsert;
        Update: Partial<BookInsert>;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
