// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react"; //permite ejecutar un hook de react dentro de un entorno valido de react para poder probarlo

import { useTareas } from "../../src/hooks/useTareas";

describe("Integración de useTareas", () => {

    it("debe inicializar las tareas y sus estadísticas", () => {
        // Arrange y Act
        const { result } = renderHook(() => useTareas());

        // Assert
        expect(result.current.tareas).toHaveLength(3);

        expect(result.current.estadisticas).toEqual({
            total: 3,
            completadas: 1,
            pendientes: 2,
            porcentajeCompletado: 33,
            porPrioridad: {
                High: 1,
                Medium: 1,
                Low: 1,
            },
        });
    });

    it("debe agregar una tarea y actualizar las estadísticas", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        // Act <-- la clausula act sirve para manejar estados ya que internamente el hook usa estados para actualizar la info
        // de esta manera agrupamos las actualizaciones y evitamos errores de renderizado
        act(() => {
            result.current.agregar("Aprender integración", "High");
        });

        // Assert
        expect(result.current.tareas).toHaveLength(4);

        expect(result.current.tareas[0]).toEqual({
            id: 4,
            titulo: "Aprender integración",
            prioridad: "High",
            completada: false,
        });

        expect(result.current.estadisticas).toEqual({
            total: 4,
            completadas: 1,
            pendientes: 3,
            porcentajeCompletado: 25,
            porPrioridad: {
                High: 2,
                Medium: 1,
                Low: 1,
            },
        });
    });

    it("no debe agregar una tarea con título vacío", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        const tareasIniciales = result.current.tareas;

        let error: string | null = null;

        // Act
        act(() => {
            error = result.current.agregar("", "High");
        });

        // Assert
        expect(error).toBe(
            "El nombre de la tarea es obligatorio."
        );

        expect(result.current.tareas).toEqual(tareasIniciales);

        expect(result.current.tareas).toHaveLength(3);

        expect(result.current.estadisticas.total).toBe(3);
    });

    it("debe completar una tarea y actualizar el progreso", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        // Act
        act(() => {
            result.current.alternar(2);//lo que hace es marcarla como completada solo espera el id
        });

        // Assert
        const tarea = result.current.tareas.find(
            (item) => item.id === 2
        );

        expect(tarea?.completada).toBe(true);

        expect(result.current.estadisticas.completadas).toBe(2);

        expect(result.current.estadisticas.pendientes).toBe(1);

        expect(
            result.current.estadisticas.porcentajeCompletado
        ).toBe(67);
    });

    it("debe actualizar las tareas al cambiar la búsqueda", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        // Act
        act(() => {
            result.current.setBusqueda("FILTROS");
        });

        // Assert
        expect(result.current.tareasFiltradas).toHaveLength(1);

        expect(
            result.current.tareasFiltradas[0].titulo
        ).toBe("Configurar filtros");

        expect(result.current.tareas).toHaveLength(3);
    });

    it("debe combinar los filtros de estado y prioridad", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        // Act
        act(() => {
            result.current.setFiltroEstado("pending");
            result.current.setFiltroPrioridad("Medium");
        });

        // Assert
        expect(result.current.tareasFiltradas).toHaveLength(1);

        expect(result.current.tareasFiltradas[0].id).toBe(2);

        expect(result.current.estadisticas.total).toBe(3);
    });

    it("debe restaurar los filtros y mostrar todas las tareas", () => {
        // Arrange
        const { result } = renderHook(() => useTareas());

        act(() => {
            result.current.setBusqueda("filtros");
            result.current.setFiltroEstado("pending");
            result.current.setFiltroPrioridad("Medium");
        });

        expect(result.current.tareasFiltradas).toHaveLength(1);

        // Act
        act(() => {
            result.current.limpiarFiltros();
        });

        // Assert
        expect(result.current.busqueda).toBe("");

        expect(result.current.filtroEstado).toBe("all");

        expect(result.current.filtroPrioridad).toBe("all");

        expect(result.current.tareasFiltradas).toHaveLength(3);
    });
});

//para correrlo solo debemos ejecutar el comando
//npm run test o npm run test:integration para correr solo las pruebas de integración