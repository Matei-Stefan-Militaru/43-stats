import { TarjetaCifra } from "@/components/general/TarjetaCifra.tsx";
import { formatNumber } from "@/lib/domain/format.ts";
import type { Profile } from "@/lib/domain/types.ts";

export function CifrasResumen({ perfil }: { perfil: Profile }) {
  return (
    <section className="cifras" aria-label="Resumen">
      <TarjetaCifra
        etiqueta="Nivel 42cursus"
        valor={perfil.level === null ? "Sin 42cursus" : formatNumber(perfil.level, 2)}
      />
      <TarjetaCifra etiqueta="Puntos de corrección" valor={formatNumber(perfil.correctionPoints)} />
      <TarjetaCifra etiqueta="Wallet" valor={formatNumber(perfil.wallet)} />
      <TarjetaCifra
        etiqueta="Proyectos en curso"
        valor={String(perfil.inProgress.length)}
        detalle={perfil.inProgress.join(", ") || undefined}
      />
    </section>
  );
}
