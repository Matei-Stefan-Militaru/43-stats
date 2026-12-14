import Image from "next/image";
import type { Profile } from "@/lib/domain/types.ts";

export function PerfilCabecera({ perfil }: { perfil: Profile }) {
  return (
    <div className="perfil">
      {perfil.image && <Image className="perfil-foto" src={perfil.image} alt="" width={96} height={96} />}
      <div>
        <h1>{perfil.name}</h1>
        <p className="suave">{perfil.login} · {perfil.campus}</p>
      </div>
    </div>
  );
}
