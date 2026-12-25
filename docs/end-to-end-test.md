Primero instalaremos la dependencia como desarrollador de Playwright

```bash
npm install -D @playwright/test
```

luego necesitamos instalar un navegador compatible con playwright para esta prueba, se instalara en los archivos del sistema, luego puedes desintalarlo si lo deseas

```bash
npx playwright install chromium
```

para verificar la version ejecutamos el siguiente comando

```bash
npx playwright --version
```

ahora debemos crear dentro de la carpeta `test` la carpeta `e2e` y el archivo `tareas.spect.ts` usamos la terminacion `.spec.ts` solo para distinguir facilmente las pruebas e2e de las de vitest, playwright admite ambas extensiones pero para facilidad de distinguir lo haremos asi.

crearemos el archivo `playwright.config.ts` al mismo nivel del archivo `vitest.config.ts` y agregaremos el siguiente codigo en su interior

```javascript
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: true,

  retries: 0,

  reporter: [
    ["list"],
    ["html", { open: "never" }],
  ],

  use: {
    baseURL: "http://localhost:5173",

    headless: true,

    screenshot: "only-on-failure",

    video: "retain-on-failure",

    trace: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
      },
    },
  ],

  webServer: {
    command: "npm run dev -- --port 5173 --strictPort",

    url: "http://localhost:5173",

    reuseExistingServer: !process.env.CI,

    timeout: 120000,
  },
});
```

en caso de error de tipado ejecutar `npm i --save-dev @types/node` si el error persiste , verificar qeu en el archivo `tsconfig.node.json` el archivo incluya

```bash
  "include": [
    "vite.config.ts",
    "vitest.config.ts",
    "playwright.config.ts"
  ]
```

ahora modificaremos el archivo `package.json`, no quitaremos ninguno de los scripts existentes solo agregaremos estos nuevos

```javascript
"test:e2e": "playwright test",
"test:e2e:headed": "playwright test --headed",
"test:e2e:ui": "playwright test --ui",
"test:e2e:debug": "playwright test --debug",
"test:e2e:report": "playwright show-report"
```

| Comando | Finalidad |
| :--- | :--- |
| `npm run test:e2e` | Ejecutar todas las pruebas E2E. |
| `npm run test:e2e:headed` | Ejecutarlas viendo el navegador. |
| `npm run test:e2e:ui` | Abrir la interfaz gráfica de Playwright. |
| `npm run test:e2e:debug` | Depurar las pruebas paso a paso. |
| `npm run test:e2e:report` | Abrir el reporte HTML generado. |

en tu archivo `.gitignore` agrega el siguiente codigo, para evitar subir los archivos que genere al repositorio

```javascript
# Playwright
/test-results/
/playwright-report/
/playwright/.cache/
/playwright/.auth/
```

dentro del archivo `tareas.spec.ts` agrega el siguiente codigo

```javascript
import { test, expect } from "@playwright/test";

test("debe mostrar las tareas iniciales", async ({ page }) => {
  // Arrange
  await page.goto("/");

  // Assert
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
```
es similar a lo que haciamos con las pruebas de integracion, las palabras con casi las mismas pero el import es de playwright

| Locator | Qué busca |
| :--- | :--- |
| `getByRole()` | Rol accesible: botón, checkbox, input, etc. |
| `getByText()` | Texto de un elemento. |
| `getByLabel()` | Campo asociado a una etiqueta. |
| `getByPlaceholder()` | Placeholder de un input. |
| `getByTestId()` | Atributo `data-testid`. |
| `locator()` | Selector CSS u otras estrategias. |

a continucaion una comparacion

| React Testing Library | Playwright |
| :--- | :--- |
| `screen.getByRole()` | `page.getByRole()` |
| `screen.getByLabelText()` | `page.getByLabel()` |
| `screen.getByText()` | `page.getByText()` |
| `screen.getByPlaceholderText()` | `page.getByPlaceholder()` |
| `within(formulario)` | `formulario.getByRole()` y similares |

algunas de las acciones que podemos realizar son

| Acción | Finalidad |
| :--- | :--- |
| `click()` | Hacer clic. |
| `fill()` | Establecer el valor de un input. |
| `clear()` | Limpiar un input. |
| `check()` | Marcar un checkbox. |
| `uncheck()` | Desmarcar un checkbox. |
| `selectOption()` | Seleccionar una opción de un select HTML. |
| `press()` | Presionar una tecla. |
| `hover()` | Colocar el cursor encima. |
| `pressSequentially()` | Escribir carácter por carácter. |


para correr las pruebas sin necesidad de que abra una pestaña en el navegador usa `npm run test:e2e` 
en caso de que tengas muchas pruebas y deseas que solo se ejecute una en especifico puedes usar el comando 
`npx playwright test -g "ciclo de vida"` esto ejecutara las pruebas que coincidan con ese texto, solo las que coinciden,
las demas las ignora, por ejemplo el siguiente test se ejecutara ya que el test tiene el texto `ciclo de vida` dentro y coincide.

```javascript
test("debe completar el ciclo de vida de una tarea", async ({ page }) => {});
```

con el comando `npm run test:e2e:ui` podras ver las pruebas, solo deberas seleccionar una y darle click al boton de `play o ejecutar` y veras toda la ejecucion.

## Comando para generar automaticamente las pruebas E2E

si quieres agilizar las pruebas `e2e` puedes hacer los siguiente:

primero corre tu aplicacion con `npm run dev`, el cual te mostrara `http://localhost:5173`, luego en otra terminal
ejecutaras el siguiente comando `npx playwright codegen http://localhost:5173`, esto abrira una pestaña con la app y otra donde se escribira el
codigo del test de manera automatica, solo tienes que usar la app como quieres la prueba y de manera automatica en la otra pestaña
te ira escribiendo el test de acuerdo a lo que vas haciendo, luego solo debes copearlo y pegarlo en tu proyecto.