type Props = { etiqueta: string; valor: string; detalle?: string };

export function TarjetaCifra({ etiqueta, valor, detalle }: Props) {
  return (
    <div className="tarjeta">
      <p className="tarjeta-valor">{valor}</p>
      <p className="tarjeta-etiqueta">{etiqueta}</p>
      {detalle && <p className="tarjeta-detalle">{detalle}</p>}
    </div>
  );
}
