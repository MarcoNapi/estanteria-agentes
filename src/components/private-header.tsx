import Link from "next/link";
import { Suspense } from "react";
import { signOut } from "@/app/estanteria/actions";
import { buttonGhost } from "@/components/ui/styles";
import { Wordmark } from "@/components/ui/wordmark";
import { requireUser } from "@/lib/auth/user";

async function UserEmail() {
  const { user } = await requireUser();
  return (
    <span className="hidden max-w-[16rem] truncate text-sm text-ink-muted sm:inline" title={user.email}>
      {user.email}
    </span>
  );
}

export function PrivateHeader() {
  return (
    <header className="border-b border-line bg-card/70">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link href="/estanteria" aria-label="Estantería, ir a tu listado" className="rounded-sm">
          <Wordmark />
        </Link>
        <div className="flex min-w-0 items-center gap-3">
          <Suspense fallback={null}>
            <UserEmail />
          </Suspense>
          <form action={signOut}>
            <button type="submit" className={`${buttonGhost} px-3`}>
              Cerrar sesión
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
