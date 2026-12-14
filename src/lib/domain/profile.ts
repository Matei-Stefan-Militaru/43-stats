import type { FtMe, Profile } from "./types.ts";

const CURSUS_SLUG = "42cursus";
const RECENT_LIMIT = 15;
const IMAGE_PREFIX = "https://cdn.intra.42.fr/";

/** Convierte la respuesta de /v2/me en lo que enseña la pantalla. */
export function toProfile(raw: unknown): Profile {
  const me = (raw ?? {}) as FtMe;
  const main = me.cursus_users?.find((c) => c.cursus?.slug === CURSUS_SLUG);
  const cursusId = main?.cursus?.id;

  // Sin 42cursus (solo piscina) se muestran todos los proyectos.
  const projects = (me.projects_users ?? []).filter(
    (p) => cursusId === undefined || (p.cursus_ids ?? []).includes(cursusId),
  );
  const sorted = [...projects].sort((a, b) => (b.updated_at ?? "").localeCompare(a.updated_at ?? ""));
  const image = me.image?.link;

  return {
    login: me.login ?? "—",
    name: me.usual_full_name ?? me.displayname ?? me.login ?? "—",
    image: image?.startsWith(IMAGE_PREFIX) ? image : null,
    campus: (me.campus ?? []).map((c) => c.name).filter(Boolean).join(", ") || "—",
    level: main?.level ?? null,
    correctionPoints: me.correction_point ?? null,
    wallet: me.wallet ?? null,
    inProgress: sorted.filter((p) => p.status === "in_progress").map((p) => p.project?.name ?? "—"),
    recentProjects: sorted.slice(0, RECENT_LIMIT).map((p, index) => ({
      id: String(p.id ?? index),
      name: p.project?.name ?? "—",
      status: p.status ?? "",
      mark: p.final_mark ?? null,
      validated: p["validated?"] ?? null,
    })),
  };
}
