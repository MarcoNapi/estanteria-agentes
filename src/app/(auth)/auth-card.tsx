import type { ReactNode } from "react";
import { cardBase } from "@/components/ui/styles";

type AuthCardProps = {
  title: string;
  intro: string;
  children: ReactNode;
  footer: ReactNode;
};

export function AuthCard({ title, intro, children, footer }: AuthCardProps) {
  return (
    <div className={`${cardBase} px-5 py-7 sm:px-8 sm:py-9`}>
      <h1 className="font-serif text-3xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-ink-soft">{intro}</p>
      <div className="mt-7">{children}</div>
      <p className="mt-7 border-t border-line pt-5 text-sm text-ink-soft">{footer}</p>
    </div>
  );
}
