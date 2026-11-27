import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { safeNextPath } from "@/lib/validation/auth";
import { AuthCard } from "../auth-card";

export const metadata: Metadata = {
  title: "Entrar",
};

async function LoginFormWithNext({ searchParams }: { searchParams: PageProps<"/entrar">["searchParams"] }) {
  const { next } = await searchParams;
  return <LoginForm next={safeNextPath(next)} />;
}

export default function LoginPage({ searchParams }: PageProps<"/entrar">) {
  return (
    <AuthCard
      title="Hola de nuevo"
      intro="Entra para seguir con tus lecturas."
      footer={
        <>
          ¿Aún no tienes cuenta?{" "}
          <Link href="/registro" className="font-semibold text-bottle underline underline-offset-4 hover:text-bottle-dark">
            Crea una aquí
          </Link>
        </>
      }
    >
      <Suspense fallback={<LoginForm next="/estanteria" />}>
        <LoginFormWithNext searchParams={searchParams} />
      </Suspense>
    </AuthCard>
  );
}
