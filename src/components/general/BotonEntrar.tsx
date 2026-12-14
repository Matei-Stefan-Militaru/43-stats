export function BotonEntrar({ texto = "Entrar con 42" }: { texto?: string }) {
  // Enlace normal (no <Link>): la ruta redirige fuera de la web y no debe precargarse.
  // eslint-disable-next-line @next/next/no-html-link-for-pages
  return <a className="boton" href="/api/auth/login">{texto}</a>;
}
