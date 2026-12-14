"use client";

import { useState } from "react";

export function BotonesJson({ json, fichero }: { json: string; fichero: string }) {
  const [aviso, setAviso] = useState("");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(json);
      setAviso("Copiado");
    } catch {
      setAviso("No se ha podido copiar; usa Descargar.");
    }
  }

  function descargar() {
    const url = URL.createObjectURL(new Blob([json], { type: "application/json" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fichero;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="acciones">
      <button className="boton boton-secundario" type="button" onClick={copiar}>Copiar</button>
      <button className="boton boton-secundario" type="button" onClick={descargar}>Descargar .json</button>
      <span className="suave" aria-live="polite">{aviso}</span>
    </div>
  );
}
