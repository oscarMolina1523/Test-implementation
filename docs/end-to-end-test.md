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