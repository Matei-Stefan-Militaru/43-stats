import { Aviso } from "@/components/general/Aviso.tsx";
import { BotonEntrar } from "@/components/general/BotonEntrar.tsx";

const ERRORES: Record<string, string> = {
  access_denied: "No has autorizado la aplicación en la intra.",
  login: "El inicio de sesión ha caducado o se ha cancelado. Vuelve a intentarlo.",
  intra: "No se ha podido hablar con la intra. Espera un momento y vuelve a intentarlo.",
  config: "La web no está configurada todavía (faltan variables de entorno).",
};

export function Bienvenida({ error }: { error?: string }) {
  return (
    <section className="bienvenida">
      <h1>Tus datos de 42</h1>
      <p>Nivel, puntos de corrección, wallet y proyectos, de un vistazo.</p>
      {error && Object.hasOwn(ERRORES, error) && <Aviso titulo={ERRORES[error]} />}
      <BotonEntrar />
    </section>
  );
}
