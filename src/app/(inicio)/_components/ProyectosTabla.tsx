import { Aviso } from "@/components/general/Aviso.tsx";
import type { Project } from "@/lib/domain/types.ts";
import { ProyectoFila } from "./ProyectoFila.tsx";

export function ProyectosTabla({ proyectos }: { proyectos: Project[] }) {
  if (proyectos.length === 0) return <Aviso titulo="Todavía no hay proyectos." />;
  return (
    <section>
      <h2>Proyectos recientes</h2>
      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Proyecto</th>
              <th scope="col">Estado</th>
              <th scope="col">Nota</th>
            </tr>
          </thead>
          <tbody>
            {proyectos.map((proyecto) => <ProyectoFila key={proyecto.id} proyecto={proyecto} />)}
          </tbody>
        </table>
      </div>
    </section>
  );
}
