import { buttonPrimary } from "@/components/ui/styles";

type SubmitButtonProps = {
  pending: boolean;
  label: string;
  pendingLabel?: string;
  className?: string;
};

export function SubmitButton({ pending, label, pendingLabel = "Guardando…", className }: SubmitButtonProps) {
  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={className ?? buttonPrimary}>
      {pending ? pendingLabel : label}
    </button>
  );
}
