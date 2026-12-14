import { BotonesJson } from "./BotonesJson.tsx";

type Props = { data: unknown; fetchedAt: number; fromCache: boolean; login: string };

const fecha = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeStyle: "medium",
  timeZone: "Europe/Madrid",
});

/** La respuesta de /v2/me completa, sin quitar ni renombrar campos. */
export function RespuestaIntra({ data, fetchedAt, fromCache, login }: Props) {
  const json = JSON.stringify(data, null, 2);
  return (
    <details className="json">
      <summary>Respuesta de la intra (/v2/me)</summary>
      <p className="suave">
        {fecha.format(fetchedAt)}{fromCache ? " · desde la caché (60 s)" : ""}
      </p>
      <BotonesJson json={json} fichero={`v2-me-${login}.json`} />
      <pre tabIndex={0}>{json}</pre>
    </details>
  );
}
