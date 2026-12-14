import { getSession } from "@/lib/auth/session.ts";
import { Bienvenida } from "./_components/Bienvenida.tsx";
import { Panel } from "./_components/Panel.tsx";

type Props = { searchParams: Promise<{ error?: string }> };

export default async function Inicio({ searchParams }: Props) {
  const session = await getSession();
  if (session) return <Panel accessToken={session.accessToken} />;
  const { error } = await searchParams;
  return <Bienvenida error={error} />;
}
