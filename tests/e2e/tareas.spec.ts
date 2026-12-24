import { test, expect } from "@playwright/test"; //anteriormente las importabamos de vitest ahora las importamos de playwright

test("debe mostrar las tareas iniciales", async ({ page }) => { //page es una pestaña del navegador
  // Arrange
  await page.goto("/"); //le dice al navegador que vaya a nuestra aplicacion, gracias a las configuraciones que hicimos anteriormente no necesitamos poner localhost:5173

  // Assert
  await expect(
    page.getByText("Definir estructura de componentes")
  ).toBeVisible(); //deben ser visible, si el css es display:none por ejemplo no pasa el test

  await expect(
    page.getByText("Configurar filtros")
  ).toBeVisible();

  await expect(
    page.getByText("Revisar estilos de la interfaz")
  ).toBeVisible();
});

//para ejecutar solo debemos correr el siguiente comando, no abre una pestaña --> npm run test:e2e

//si quieres verlo con la pestaña que se abra usa este comando --> npm run test:e2e:headed