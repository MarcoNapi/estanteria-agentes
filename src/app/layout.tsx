import type { Metadata, Viewport } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Estantería, tu registro de lecturas",
    template: "%s | Estantería",
  },
  description:
    "Apunta los libros que quieres leer, los que estás leyendo y los que has terminado, y consulta tus estadísticas de lectura.",
};

export const viewport: Viewport = {
  themeColor: "#f4eee2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${fraunces.variable} ${sourceSans.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
