import Link from "next/link";

export function PiePagina() {
  return (
    <footer className="pie">
      <p>Proyecto personal no oficial, no afiliado a 42. Solo lee tus datos y no los guarda.</p>
      <Link href="/privacidad">Privacidad</Link>
    </footer>
  );
}
