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

  it("debe mostrar un error al intentar agregar un título vacío", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<App />);

    const boton = screen.getByRole("button", {
      name: /agregar tarea/i,
    });

    // Act
    await user.click(boton);

    // Assert
    expect(
      screen.getByRole("alert")
    ).toHaveTextContent(
      "El nombre de la tarea es obligatorio."
    );

    const lista = screen.getByRole("region", {
      name: "Lista de tareas",
    });

    expect(
      within(lista).getAllByRole("listitem")
    ).toHaveLength(3);
  });

  it("debe completar una tarea y actualizar el progreso", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<App />);

    const checkbox = screen.getByRole("checkbox", {
      name: "Configurar filtros",
    });

    expect(checkbox).not.toBeChecked();

    // Act
    await user.click(checkbox);

    // Assert
    expect(checkbox).toBeChecked();

    expect(
      screen.getByRole("progressbar", {
        name: "Progreso de tareas",
      })
    ).toHaveAttribute("aria-valuenow", "67");
  });

  it("debe eliminar una tarea desde la interfaz", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<App />);

    const boton = screen.getByRole("button", {
      name: "Eliminar Configurar filtros",
    });

    // Act
    await user.click(boton);

    // Assert
    expect(
      screen.queryByText("Configurar filtros")
    ).not.toBeInTheDocument();

    const lista = screen.getByRole("region", {
      name: "Lista de tareas",
    });

    expect(
      within(lista).getAllByRole("listitem")
    ).toHaveLength(2);

    expect(
      screen.getByRole("progressbar", {
        name: "Progreso de tareas",
      })
    ).toHaveAttribute("aria-valuenow", "50");
  });

  it("debe editar el título y la prioridad de una tarea", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<App />);

    const botonEditar = screen.getByRole("button", {
      name: "Editar Configurar filtros",
    });

    // Act
    await user.click(botonEditar);

    const input = screen.getByLabelText("Nombre", {
      exact: true,
    });

    await user.clear(input);

    await user.type(input, "Configurar pruebas");

    const item = screen.getByRole("button", {
      name: "Guardar",
    }).closest("li");//lo usamos para limitar la busqueda a la tarea que estamos editando

    if (!item) {
      throw new Error("No se encontró la tarea en edición");
    }

    const prioridad = within(item).getByLabelText(
      "Prioridad"
    );

    await user.selectOptions(prioridad, "High");

    await user.click(
      within(item).getByRole("button", {
        name: "Guardar",
      })
    );

    // Assert
    expect(
      screen.getByText("Configurar pruebas")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Configurar filtros")
    ).not.toBeInTheDocument();

    expect(
      within(item).getByText("High")
    ).toBeInTheDocument();

    expect(
      screen.queryByRole("button", {
        name: "Guardar",
      })
    ).not.toBeInTheDocument();
  });

  it("debe filtrar las tareas mediante el buscador", async () => {
    // Arrange
    const user = userEvent.setup();

    render(<App />);

    //el role searchbox esta disponible porque el input tiene el type: search
    const buscador = screen.getByRole("searchbox", {
      name: "Buscar",
    });

    // Act
    await user.type(buscador, "filtros");

    // Assert
    expect(
      screen.getByText("Configurar filtros")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Definir estructura de componentes")
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText("Revisar estilos de la interfaz")
    ).not.toBeInTheDocument();

    const lista = screen.getByRole("region", {
      name: "Lista de tareas",
    });

    expect(
      within(lista).getAllByRole("listitem")
    ).toHaveLength(1);
  });
});