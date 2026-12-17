
export type Prioridad = "High" | "Medium" | "Low";

export type FiltroEstado = "all" | "pending" | "completed";

export type FiltroPrioridad = "all" | Prioridad;

export interface Tarea {
  id: number;
  titulo: string;
  completada: boolean;
  prioridad: Prioridad;
}

export interface Estadisticas {
  total: number;
  completadas: number;
  pendientes: number;
  porcentajeCompletado: number;
  porPrioridad: Record<Prioridad, number>;
}
