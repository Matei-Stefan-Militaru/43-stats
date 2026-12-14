import { formatNumber, statusLabel } from "@/lib/domain/format.ts";
import type { Project } from "@/lib/domain/types.ts";

export function ProyectoFila({ proyecto }: { proyecto: Project }) {
  const resultado = proyecto.validated === null ? "" : proyecto.validated ? "nota-ok" : "nota-ko";
  return (
    <tr>
      <td>{proyecto.name}</td>
      <td>{statusLabel(proyecto.status)}</td>
      <td className={`cifra ${resultado}`}>
        {formatNumber(proyecto.mark)}
        {proyecto.validated === false && " (suspendido)"}
      </td>
    </tr>
  );
}
