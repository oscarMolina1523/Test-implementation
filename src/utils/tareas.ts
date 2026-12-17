
import type {
  Tarea,
  Prioridad,
  Estadisticas,
  FiltroEstado,
  FiltroPrioridad,
} from "../types/tarea";

export const PRIORIDADES: Prioridad[] = [
  "High",
  "Medium",
  "Low",
];

export function validarTitulo(titulo: string): string | null {
  const valor = titulo.trim();

  if (!valor) {
    return "El nombre de la tarea es obligatorio.";
  }

  if (valor.length < 3) {
    return "El nombre debe tener al menos 3 caracteres.";
  }

  if (valor.length > 100) {
    return "El nombre no puede superar los 100 caracteres.";
  }

  return null;
}

export function crearTarea(
  id: number,
  titulo: string,
  prioridad: Prioridad
): Tarea {
  return {
    id,
    titulo: titulo.trim(),
    prioridad,
    completada: false,
  };
}

export function editarTarea(
  tareas: Tarea[],
  id: number,
  titulo: string,
  prioridad: Prioridad
): Tarea[] {
  return tareas.map((tarea) =>
    tarea.id === id
      ? {
          ...tarea,
          titulo: titulo.trim(),
          prioridad,
        }
      : tarea
  );
}

export function eliminarTarea(
  tareas: Tarea[],
  id: number
): Tarea[] {
  return tareas.filter((tarea) => tarea.id !== id);
}

export function alternarCompletada(
  tareas: Tarea[],
  id: number
): Tarea[] {
  return tareas.map((tarea) =>
    tarea.id === id
      ? { ...tarea, completada: !tarea.completada }
      : tarea
  );
}

export function filtrarTareas(
  tareas: Tarea[],
  busqueda: string,
  estado: FiltroEstado,
  prioridad: FiltroPrioridad
): Tarea[] {
  const consulta = busqueda.trim().toLowerCase();

  return tareas.filter((tarea) => {
    const coincideBusqueda = tarea.titulo
      .toLowerCase()
      .includes(consulta);

    const coincideEstado =
      estado === "all" ||
      (estado === "completed" && tarea.completada) ||
      (estado === "pending" && !tarea.completada);

    const coincidePrioridad =
      prioridad === "all" ||
      tarea.prioridad === prioridad;

    return (
      coincideBusqueda &&
      coincideEstado &&
      coincidePrioridad
    );
  });
}

export function calcularEstadisticas(
  tareas: Tarea[]
): Estadisticas {
  const total = tareas.length;

  const completadas = tareas.filter(
    (tarea) => tarea.completada
  ).length;

  const porPrioridad: Record<Prioridad, number> = {
    High: 0,
    Medium: 0,
    Low: 0,
  };

  tareas.forEach((tarea) => {
    porPrioridad[tarea.prioridad]++;
  });

  return {
    total,
    completadas,
    pendientes: total - completadas,
    porcentajeCompletado:
      total === 0
        ? 0
        : Math.round((completadas / total) * 100),
    porPrioridad,
  };
}
