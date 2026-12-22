//importamos las funciones necesarias para realizar las pruebas
import { describe, it, expect } from "vitest";

import { crearTarea, eliminarTarea, validarTitulo } from "../../src/utils/tareas";
import { Tarea } from "../../src/types/tarea";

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

//en esta nuevo test vamos a testear una funcion que devuelve y recibe objetos
describe("crearTarea", () => {

  it("debe crear una tarea con los datos correctos", () => {
    // Arrange
    const id = 4;
    const titulo = "Aprender testing";
    const prioridad = "High";

    // Act
    const resultado = crearTarea(id, titulo, prioridad);

    // Assert
    //en este caso usamos toEqual porque estamos comparando objetos completos, pero que viven en espacios de 
    //memoria diferentes , por eso no puede ser toBe sino toEqual, que compara el contenido de los objetos y no su referencia en memoria
    expect(resultado).toEqual({
      id: 4,
      titulo: "Aprender testing",
      prioridad: "High",
      completada: false,
    });
  });

  it("debe eliminar los espacios exteriores del título", () => {
    const resultado = crearTarea(
      5,
      "  Aprender testing  ",
      "Medium"
    );

    expect(resultado.titulo).toBe("Aprender testing");//podemos probar propiedades individuales de un objeto
  });

  it("debe crear las tareas como pendientes", () => {
    const resultado = crearTarea(
      6,
      "Nueva tarea",
      "Low"
    );

    expect(resultado.completada).toBe(false);//podemos probar propiedades individuales de un objeto
  });

});

describe("eliminarTarea", () => {

  it("debe eliminar la tarea con el ID indicado", () => {
    // Arrange
    const tareas: Tarea[] = [
      {
        id: 1,
        titulo: "Primera tarea",
        completada: false,
        prioridad: "High",
      },
      {
        id: 2,
        titulo: "Segunda tarea",
        completada: true,
        prioridad: "Low",
      },
    ];

    // Act
    const resultado = eliminarTarea(tareas, 1); //la funcion recibe un arreglo de tareas y el id del item a eliminar

    // Assert
    expect(resultado).toHaveLength(1);//verificamos que el arreglo resultante tenga una longitud de 1 ya que eliminamos una tarea

    expect(resultado[0].id).toBe(2);//el id de la primera tarea del arreglo debe ser 2 ya que eliminamos la tarea con id 1
  });

});

//para correrlo solo debemos ejecutar el comando
//npm run test o npm run test:unit para correr solo las pruebas unitarias

//en caso de querer ver en el navegador las pruebas deberas ejecutar el comando
//npm run test:ui
//el cual te pedira que pegues en la web el link que te da en la consola que ya va con el token, y ahi podras ver las pruebas en el navegador