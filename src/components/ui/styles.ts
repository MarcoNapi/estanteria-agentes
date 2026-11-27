const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60";

export const buttonPrimary = `${buttonBase} bg-bottle text-card hover:bg-bottle-dark`;

export const buttonSecondary = `${buttonBase} border border-line-strong bg-card text-ink hover:border-ink-muted hover:bg-paper-deep`;

export const buttonDanger = `${buttonBase} bg-oxblood text-card hover:bg-[#62231f]`;

export const buttonGhost = `${buttonBase} text-ink-soft hover:bg-paper-deep hover:text-ink`;

export const inputBase =
  "block w-full rounded-sm border border-line-strong bg-card px-3 py-2.5 text-base text-ink placeholder:text-ink-muted/70 focus:border-bottle aria-invalid:border-oxblood";

export const labelBase = "block text-sm font-semibold text-ink-soft";

export const cardBase = "rounded-sm border border-line bg-card";
