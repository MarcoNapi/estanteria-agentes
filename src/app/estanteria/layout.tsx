import { PrivateHeader } from "@/components/private-header";

export default function ShelfLayout({ children }: LayoutProps<"/estanteria">) {
  return (
    <div className="flex min-h-dvh flex-col">
      <PrivateHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">{children}</main>
    </div>
  );
}
