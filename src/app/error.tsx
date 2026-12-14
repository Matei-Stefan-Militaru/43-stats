"use client";

import { Aviso } from "@/components/general/Aviso.tsx";

export default function ErrorGeneral({ reset }: { error: Error; reset: () => void }) {
  return (
    <Aviso titulo="Algo ha fallado.">
      <button className="boton" type="button" onClick={reset}>Reintentar</button>
    </Aviso>
  );
}
