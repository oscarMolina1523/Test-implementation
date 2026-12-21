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

  it("debe rechazar un título con solo espacios", () => {
    const resultado = validarTitulo("   ");

    expect(resultado).toBe(
      "El nombre de la tarea es obligatorio."
    );
  });

  it("debe rechazar un título de 2 caracteres", () => {
    const resultado = validarTitulo("AB");

    expect(resultado).toBe(
      "El nombre debe tener al menos 3 caracteres."
    );
  });

  it("debe aceptar exactamente 3 caracteres", () => {
    const resultado = validarTitulo("ABC");

    expect(resultado).toBeNull();
  });

  it("debe aceptar un título de 4 caracteres", () => {
    const resultado = validarTitulo("ABCD");

    expect(resultado).toBeNull();
  });

  it("debe aceptar un título de 99 caracteres", () => {
    const titulo = "A".repeat(99);

    const resultado = validarTitulo(titulo);

    expect(resultado).toBeNull();
  });

  it("debe aceptar exactamente 100 caracteres", () => {
    const titulo = "A".repeat(100);

    const resultado = validarTitulo(titulo);

    expect(resultado).toBeNull();
  });

  it("debe rechazar un título de 101 caracteres", () => {
    const titulo = "A".repeat(101); //el repeat es una funcion interna de javascript que repite un string n veces, en este caso 101 veces

    const resultado = validarTitulo(titulo);

    expect(resultado).toBe(
      "El nombre no puede superar los 100 caracteres."
    );
  });

  it("debe ignorar los espacios en un título corto", () => {
    const resultado = validarTitulo("  AB  ");

    expect(resultado).toBe(
      "El nombre debe tener al menos 3 caracteres."
    );
  });

  it("debe aceptar un título válido con espacios", () => {
    const resultado = validarTitulo("  ABC  ");

    expect(resultado).toBeNull();
  });

});

//para correrlo solo debemos ejecutar el comando
//npm run test