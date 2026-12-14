export function BotonSalir() {
  return (
    <form action="/api/auth/logout" method="post">
      <button className="boton boton-secundario" type="submit">Salir</button>
    </form>
  );
}
