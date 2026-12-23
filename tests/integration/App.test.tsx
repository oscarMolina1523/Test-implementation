// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";

import {
  render,
  screen,
  within
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "../../src/App";

describe("Integración de Task Manager", () => {

  it("debe mostrar las tareas iniciales", () => {
    // Arrange y Act
    render(<App />); //renderiza nuestro componente dentro del dom simulado de jsdom

    // Assert
    expect(
      screen.getByText("Definir estructura de componentes") //busca un elemento que contenga este texto
    ).toBeInTheDocument();//comprueba que el elemento exista en el documento

    expect(
      screen.getByText("Configurar filtros")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Revisar estilos de la interfaz")
    ).toBeInTheDocument();
  });

  it("debe crear una tarea desde el formulario", async () => {
    // Arrange
    const user = userEvent.setup();//el user events nos permite simular acciones como que fueramos usuarios (escribir, seleccionar, click , borrar)

    render(<App />);

    // usamos getByRole ya que los section con nombre accesible(aria-label, aria-labelledby) exponen el rol implicito region
    const formulario = screen.getByRole("region", {
      name: "Crear tarea", //en este caso ese section usa el aria-label crear tarea, por lo que podemos usarlo para localizarlo
    });

    //el within nos permite buscar elementos dentro de la seccion especifica, en este caso lo que contenga la variable formulario
    const input = within(formulario).getByLabelText(
      "Nombre de la tarea"
    );

    const prioridad = within(formulario).getByLabelText(
      "Prioridad"
    );

    const boton = within(formulario).getByRole("button", {
      name: /agregar tarea/i,
    });

    // Act
    await user.type(input, "Aprender integración");

    await user.selectOptions(prioridad, "High");

    await user.click(boton);

    //Estamos verificando que la interfaz recibe el título y la prioridad, 
    // que el formulario llama correctamente al hook, que la tarea aparece en la lista,
    //  que el formulario se limpia y que el porcentaje de progreso se actualiza.
    // Assert
    expect(
      screen.getByText("Aprender integración")
    ).toBeInTheDocument();

    expect(input).toHaveValue("");

    expect(prioridad).toHaveValue("Medium");

    expect(
      screen.getByRole("progressbar", {
        name: "Progreso de tareas",
      })
    ).toHaveAttribute("aria-valuenow", "25");
  });
});