const STATUS_LABELS: Record<string, string> = {
  finished: "Terminado",
  in_progress: "En curso",
  waiting_for_correction: "Esperando corrección",
  searching_a_group: "Buscando grupo",
  creating_group: "Creando grupo",
};

export function formatNumber(value: number | null, decimals = 0): string {
  return value === null ? "—" : value.toFixed(decimals);
}

export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? (status || "—");
}
