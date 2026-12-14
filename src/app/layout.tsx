import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { Cabecera } from "@/components/general/Cabecera.tsx";
import { PiePagina } from "@/components/general/PiePagina.tsx";
import "@/styles/tokens.css";
import "@/styles/globals.css";

// next/font la descarga al compilar y la sirve desde la propia web.
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "43-stats",
  description: "Tus datos de 42 de un vistazo.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={mono.variable}>
      <body>
        <Cabecera />
        <main>{children}</main>
        <PiePagina />
      </body>
    </html>
  );
}
