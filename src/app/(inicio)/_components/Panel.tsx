import { Aviso } from "@/components/general/Aviso.tsx";
import { BotonEntrar } from "@/components/general/BotonEntrar.tsx";
import { toProfile } from "@/lib/domain/profile.ts";
import { FtApiError } from "@/lib/ft-api/errors.ts";
import { fetchMe, type MeResult } from "@/lib/ft-api/me.ts";
import { CifrasResumen } from "./CifrasResumen.tsx";
import { PerfilCabecera } from "./PerfilCabecera.tsx";
import { ProyectosTabla } from "./ProyectosTabla.tsx";
import { RespuestaIntra } from "./RespuestaIntra.tsx";

export async function Panel({ accessToken }: { accessToken: string }) {
  let me: MeResult;
  try {
    me = await fetchMe(accessToken);
  } catch (error) {
    if (!(error instanceof FtApiError)) throw error;
    console.error("panel:", error);
    if (error.code === "unauthorized") {
      return (
        <Aviso titulo="Tu sesión con 42 ha caducado.">
          <BotonEntrar texto="Volver a entrar" />
        </Aviso>
      );
    }
    return (
      <Aviso
        titulo={
          error.code === "rate_limited"
            ? "Se ha llegado al límite de peticiones de 42. Recarga en unos segundos."
            : "La intra no responde. Recarga en un momento."
        }
      />
    );
  }

  const perfil = toProfile(me.data);
  return (
    <>
      <PerfilCabecera perfil={perfil} />
      <CifrasResumen perfil={perfil} />
      <ProyectosTabla proyectos={perfil.recentProjects} />
      <RespuestaIntra data={me.data} fetchedAt={me.fetchedAt} fromCache={me.fromCache} login={perfil.login} />
    </>
  );
}
