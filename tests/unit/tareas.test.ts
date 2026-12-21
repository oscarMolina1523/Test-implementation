//importamos las funciones necesarias para realizar las pruebas
import { describe, it, expect } from "vitest";

import { validarTitulo } from "../../src/utils/tareas";

// `describe` sirve para agrupar pruebas relacionadas con la función validarTitulo
//comunmente se le llama TEST SUITE o conjunto de pruebas
describe("validarTitulo", () => {

  // `it` define un caso de prueba individual. En este caso, estamos probando que la función validarTitulo acepte un título válido.
  it("debe aceptar un título válido", () => {

    // Arrange(preparar), son los datos que vamos a usar de prueba
    const titulo = "Aprender testing";

    // Act(ejecutar) , es la funcion que se va ejecutar y probar
    const resultado = validarTitulo(titulo);

    // `expect` sirve para comprobar si un resultado cumple con nuestras expectativas
    // Assertion (verificar)
    expect(resultado).toBeNull();//en este caso usamos tobenull porque la función validarTitulo devuelve null si el título es válido, si fuera de true o false usariamos toBe(true) o toBe(false)

  });

  it("debe rechazar un título vacío", () => {
    // Arrange
    const titulo = "";

    // Act
    const resultado = validarTitulo(titulo);

    // Assert
    expect(resultado).toBe("El nombre de la tarea es obligatorio.");//en este caso usamos toBe porque la función validarTitulo devuelve un string si el título es inválido, debe ser exactamente el mismo, si una letra cambia dara error
  });

});

//para correrlo solo debemos ejecutar el comando
//npm run test