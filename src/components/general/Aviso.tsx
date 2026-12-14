import type { ReactNode } from "react";

export function Aviso({ titulo, children }: { titulo: string; children?: ReactNode }) {
  return (
    <div className="aviso" role="status">
      <h2>{titulo}</h2>
      {children}
    </div>
  );
}
