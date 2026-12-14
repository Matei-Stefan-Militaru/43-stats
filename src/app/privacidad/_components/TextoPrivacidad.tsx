import { Apartado } from "./Apartado.tsx";

export function TextoPrivacidad() {
  return (
    <>
      <Apartado titulo="Qué se lee">
        <p>Al entrar con 42 se pide el permiso <code>public</code> y se lee tu propio perfil (/v2/me).</p>
      </Apartado>
      <Apartado titulo="Qué se guarda">
        <p>
          No hay base de datos. Tu token va cifrado en una cookie que caduca con él (unas 2 horas),
          y la respuesta de la intra se guarda temporalmente en la memoria del servidor (se reutiliza
          durante 60 segundos), sin escribirla en disco.
        </p>
      </Apartado>
      <Apartado titulo="Quién lo ve">
        <p>Solo tú. No hay analítica ni cookies de terceros. El alojamiento es Vercel.</p>
      </Apartado>
    </>
  );
}
