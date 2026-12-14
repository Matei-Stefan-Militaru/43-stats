import type { Metadata } from "next";
import { TextoPrivacidad } from "./_components/TextoPrivacidad.tsx";

export const metadata: Metadata = { title: "Privacidad · 43-stats" };

export default function Privacidad() {
  return (
    <>
      <h1>Privacidad</h1>
      <TextoPrivacidad />
    </>
  );
}
