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
        ).toHaveCount(3); //se encarga que locator encuentre 3 elementos, similar al tohavelength de vitest
    });

    test("debe completar una tarea y actualizar el progreso", async ({ page }) => {
        // Arrange
        const checkbox = page.getByRole("checkbox", {
            name: "Configurar filtros",
        });

        const progreso = page.getByRole("progressbar", {
            name: "Progreso de tareas",
        });

        await expect(checkbox).not.toBeChecked();

        await expect(progreso).toHaveAttribute(
            "aria-valuenow",
            "33"
        );

        // Act
        await checkbox.check();

        // Assert
        await expect(checkbox).toBeChecked();

        await expect(progreso).toHaveAttribute(
            "aria-valuenow",
            "67"
        );
    });

    test("debe eliminar una tarea desde la interfaz", async ({ page }) => {
        // Arrange
        const botonEliminar = page.getByRole("button", {
            name: "Eliminar Configurar filtros",
        });

        const lista = page.getByRole("region", {
            name: "Lista de tareas",
        });

        // Act
        await botonEliminar.click();

        // Assert
        await expect(
            lista.getByText("Configurar filtros")
        ).toHaveCount(0);

        await expect(
            lista.getByRole("listitem")
        ).toHaveCount(2);

        await expect(
            page.getByRole("progressbar", {
                name: "Progreso de tareas",
            })
        ).toHaveAttribute("aria-valuenow", "50");
    });

    test("debe editar el título y la prioridad", async ({ page }) => {
        // Arrange
        await page.getByRole("button", {
            name: "Editar Configurar filtros",
        }).click();

        const tareaEnEdicion = page.getByRole("listitem").filter({
            has: page.getByRole("button", {
                name: "Guardar",
                exact: true,
            }),
        });

        // Act
        await tareaEnEdicion.getByLabel("Nombre", {
            exact: true,
        }).fill("Configurar pruebas E2E");

        await tareaEnEdicion
            .getByLabel("Prioridad")
            .selectOption("High");

        await tareaEnEdicion.getByRole("button", {
            name: "Guardar",
            exact: true,
        }).click();

        // Assert
        const tareaEditada = page.getByRole("listitem").filter({
            hasText: "Configurar pruebas E2E",
        });

        await expect(tareaEditada).toBeVisible();

        await expect(
            tareaEditada.getByText("High", { exact: true })
        ).toBeVisible();

        await expect(
            page.getByText("Configurar filtros", { exact: true })
        ).toHaveCount(0);
    });

    test("debe filtrar las tareas mediante el buscador", async ({ page }) => {
        // Arrange
        const buscador = page.getByRole("searchbox", {
            name: "Buscar",
        });

        const lista = page.getByRole("region", {
            name: "Lista de tareas",
        });

        // Act
        await buscador.fill("FILTROS");

        // Assert
        await expect(
            lista.getByText("Configurar filtros")
        ).toBeVisible();

        await expect(
            lista.getByText("Definir estructura de componentes")
        ).toHaveCount(0);

        await expect(
            lista.getByText("Revisar estilos de la interfaz")
        ).toHaveCount(0);

        await expect(
            lista.getByRole("listitem")
        ).toHaveCount(1);
    });

    test("debe completar el ciclo de vida de una tarea", async ({ page }) => {
        const formulario = page.getByRole("region", {
            name: "Crear tarea",
        });

        const lista = page.getByRole("region", {
            name: "Lista de tareas",
        });

        const progreso = page.getByRole("progressbar", {
            name: "Progreso de tareas",
        });

        //test.step nos permite dividir una prueba larga en pasos con nombres descriptivos, asi sabemos mas facil quien fallo
        // 1. Crear
        await test.step("Crear una tarea", async () => {
            await formulario
                .getByLabel("Nombre de la tarea")
                .fill("Aprender E2E");

            await formulario
                .getByLabel("Prioridad")
                .selectOption("High");

            await formulario.getByRole("button", {
                name: /agregar tarea/i,
            }).click();

            await expect(
                lista.getByText("Aprender E2E")
            ).toBeVisible();

            await expect(
                lista.getByRole("listitem")
            ).toHaveCount(4);

            await expect(progreso).toHaveAttribute(
                "aria-valuenow",
                "25"
            );
        });

        // 2. Editar
        await test.step("Editar la tarea", async () => {
            await lista.getByRole("button", {
                name: "Editar Aprender E2E",
            }).click();

            const tareaEnEdicion = lista.getByRole("listitem").filter({
                has: page.getByRole("button", {
                    name: "Guardar",
                    exact: true,
                }),
            });

            await tareaEnEdicion.getByLabel("Nombre", {
                exact: true,
            }).fill("Dominar Playwright");

            await tareaEnEdicion
                .getByLabel("Prioridad")
                .selectOption("Low");

            await tareaEnEdicion.getByRole("button", {
                name: "Guardar",
            }).click();

            const tareaEditada = lista.getByRole("listitem").filter({
                hasText: "Dominar Playwright",
            });

            await expect(tareaEditada).toBeVisible();

            await expect(
                tareaEditada.getByText("Low", { exact: true })
            ).toBeVisible();
        });

        // 3. Completar
        await test.step("Completar la tarea", async () => {
            const checkbox = lista.getByRole("checkbox", {
                name: "Dominar Playwright",
            });

            await checkbox.check();

            await expect(checkbox).toBeChecked();

            await expect(progreso).toHaveAttribute(
                "aria-valuenow",
                "50"
            );
        });

        // 4. Eliminar
        await test.step("Eliminar la tarea", async () => {
            await lista.getByRole("button", {
                name: "Eliminar Dominar Playwright",
            }).click();

            await expect(
                lista.getByText("Dominar Playwright")
            ).toHaveCount(0);

            await expect(
                lista.getByRole("listitem")
            ).toHaveCount(3);

            await expect(progreso).toHaveAttribute(
                "aria-valuenow",
                "33"
            );
        });
    });
});

//para ejecutar solo debemos correr el siguiente comando, no abre una pestaña --> npm run test:e2e

//si quieres verlo con la pestaña que se abra usa este comando --> npm run test:e2e:headed