import { test, expect } from "@playwright/test"; //anteriormente las importabamos de vitest ahora las importamos de playwright

// test("debe mostrar las tareas iniciales", async ({ page }) => { //page es una pestaña del navegador
//   // Arrange
//   await page.goto("/"); //le dice al navegador que vaya a nuestra aplicacion, gracias a las configuraciones que hicimos anteriormente no necesitamos poner localhost:5173

//   // Assert
//   await expect(
//     page.getByText("Definir estructura de componentes")
//   ).toBeVisible(); //deben ser visible, si el css es display:none por ejemplo no pasa el test

//   await expect(
//     page.getByText("Configurar filtros")
//   ).toBeVisible();

//   await expect(
//     page.getByText("Revisar estilos de la interfaz")
//   ).toBeVisible();
// });

test.describe("Task Manager - E2E", () => {

    //se ejecuta antes de cada prueba dentro de ese grupo
    //para evitar repetir este bloque 
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });

    test("debe mostrar las tareas iniciales", async ({ page }) => {
        await expect(
            page.getByText("Definir estructura de componentes")
        ).toBeVisible();

        await expect(
            page.getByText("Configurar filtros")
        ).toBeVisible();

        await expect(
            page.getByText("Revisar estilos de la interfaz")
        ).toBeVisible();
    });

    test("debe crear una tarea desde el formulario", async ({ page }) => {
        // Arrange
        const formulario = page.getByRole("region", {
            name: "Crear tarea",
        });

        const input = formulario.getByLabel("Nombre de la tarea");

        const prioridad = formulario.getByLabel("Prioridad");

        const boton = formulario.getByRole("button", {
            name: /agregar tarea/i,
        });

        // Act
        await input.fill("Aprender Playwright");

        await prioridad.selectOption("High");

        await boton.click();

        // Assert
        await expect(
            page.getByText("Aprender Playwright")
        ).toBeVisible();

        await expect(input).toHaveValue("");

        await expect(prioridad).toHaveValue("Medium");

        await expect(
            page.getByRole("progressbar", {
                name: "Progreso de tareas",
            })
        ).toHaveAttribute("aria-valuenow", "25");
    });

    test("debe mostrar un error si el título está vacío", async ({ page }) => {
        // Arrange
        const boton = page.getByRole("button", {
            name: /agregar tarea/i,
        });

        const lista = page.getByRole("region", {
            name: "Lista de tareas",
        });

        // Act
        await boton.click();

        // Assert
        await expect(
            page.getByRole("alert")
        ).toHaveText(
            "El nombre de la tarea es obligatorio."
        );

        await expect(
            lista.getByRole("listitem")
        ).toHaveCount(3);
    });

});

//para ejecutar solo debemos correr el siguiente comando, no abre una pestaña --> npm run test:e2e

//si quieres verlo con la pestaña que se abra usa este comando --> npm run test:e2e:headed