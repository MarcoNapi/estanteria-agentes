import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/auth/register-form";
import { AuthCard } from "../auth-card";

export const metadata: Metadata = {
  title: "Crear cuenta",
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Abre tu estantería"
      intro="Solo necesitas un correo y una contraseña. Tu cuenta queda lista al momento."
      footer={
        <>
          ¿Ya tienes cuenta?{" "}
          <Link href="/entrar" className="font-semibold text-bottle underline underline-offset-4 hover:text-bottle-dark">
            Entra aquí
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
