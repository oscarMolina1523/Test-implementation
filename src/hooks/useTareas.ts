
import { useMemo, useRef, useState } from "react";

import type {
  Tarea,
  Prioridad,
  FiltroEstado,
  FiltroPrioridad,
} from "../types/tarea";

import {
  validarTitulo,
  crearTarea,
  editarTarea,
  eliminarTarea,
  alternarCompletada,
  filtrarTareas,
  calcularEstadisticas,
} from "../utils/tareas";

const TAREAS_INICIALES: Tarea[] = [
  {
    id: 1,
    titulo: "Definir estructura de componentes",
    completada: true,
    prioridad: "High",
  },
  {
    id: 2,
    titulo: "Configurar filtros",
    completada: false,
    prioridad: "Medium",
  },
  {
    id: 3,
    titulo: "Revisar estilos de la interfaz",
    completada: false,
    prioridad: "Low",
  },
];

export function useTareas() {
  const [tareas, setTareas] =
    useState<Tarea[]>(TAREAS_INICIALES);

  const siguienteId = useRef(4);

  const [busqueda, setBusqueda] = useState("");

  const [filtroEstado, setFiltroEstado] =
    useState<FiltroEstado>("all");

  const [filtroPrioridad, setFiltroPrioridad] =
    useState<FiltroPrioridad>("all");

  const agregar = (
    titulo: string,
    prioridad: Prioridad
  ): string | null => {
    const error = validarTitulo(titulo);

    if (error) return error;

    const nuevaTarea = crearTarea(
      siguienteId.current++,
      titulo,
      prioridad
    );

    setTareas((prev) => [nuevaTarea, ...prev]);

    return null;
  };

  const editar = (
    id: number,
    titulo: string,
    prioridad: Prioridad
  ): string | null => {
    const error = validarTitulo(titulo);

    if (error) return error;

    setTareas((prev) =>
      editarTarea(prev, id, titulo, prioridad)
    );

    return null;
  };

  const eliminar = (id: number) => {
    setTareas((prev) => eliminarTarea(prev, id));
  };

  const alternar = (id: number) => {
    setTareas((prev) => alternarCompletada(prev, id));
  };

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltroEstado("all");
    setFiltroPrioridad("all");
  };

  const tareasFiltradas = useMemo(
    () =>
      filtrarTareas(
        tareas,
        busqueda,
        filtroEstado,
        filtroPrioridad
      ),
    [tareas, busqueda, filtroEstado, filtroPrioridad]
  );

  const estadisticas = useMemo(
    () => calcularEstadisticas(tareas),
    [tareas]
  );

  return {
    tareas,
    tareasFiltradas,
    estadisticas,
    busqueda,
    setBusqueda,
    filtroEstado,
    setFiltroEstado,
    filtroPrioridad,
    setFiltroPrioridad,
    agregar,
    editar,
    eliminar,
    alternar,
    limpiarFiltros,
  };
}
