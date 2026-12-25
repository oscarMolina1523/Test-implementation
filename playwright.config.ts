import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e", //donde se encuentran los tests

  fullyParallel: true, //permite que los tests se ejecuten en paralelo

  retries: 0, //cuantas veces debe reintentar un test fallido

  reporter: [ //define como queremos ver los resportes
    ["list"], //muestra los resultados en la terminal
    ["html", { open: "never" }], //genera un reporte que podemos abrir en el navegador y evita que el reporte se abra despues de cada ejecucion
  ],

  use: {
    //define la base de nuestra aplicacion, es decir nos permite acortarla para luego 
    //en lugar de escribir --> await page.goto("http://localhost:5173/"); escribiria --> await page.goto("/");
    baseURL: "http://localhost:5173",

    headless: true, //indica si el navegador se mostrara sin mostrar la interfaz grafica

    screenshot: "only-on-failure", //toma captura de pantalla cuando falla

    video: "retain-on-failure", //video de las pruebas fallidas

    trace: "retain-on-failure", //registro detallado de las acciones y estado de la pagina
  },

  //navegador y dispositivo que usaremos
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  //accede a nuestra aplicacion
  webServer: {
    command: "npm run dev -- --port 5173 --strictPort",

    url: "http://localhost:5173",

    reuseExistingServer: !process.env.CI,

    timeout: 120000,
  },
});