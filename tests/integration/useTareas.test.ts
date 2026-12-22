// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react"; //permite ejecutar un hook de react dentro de un entorno valido de react para poder probarlo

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

});