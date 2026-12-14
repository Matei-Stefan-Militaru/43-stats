import Link from "next/link";
import { getSession } from "@/lib/auth/session.ts";
import { BotonSalir } from "./BotonSalir.tsx";

export async function Cabecera() {
  const session = await getSession();
  return (
    <header className="cabecera">
      <Link className="marca" href="/">43-stats</Link>
      {session && (
        <div className="cabecera-cuenta">
          <span>{session.login}</span>
          <BotonSalir />
        </div>
      )}
    </header>
  );
}
