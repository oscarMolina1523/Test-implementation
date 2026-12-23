Para empezar a hacer test de integracion primero instalaremos las siguientes dependencias como desarrolladores

```bash
npm install -D @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event jsdom
```

| Dependencia | Finalidad |
| :--- | :--- |
| `@testing-library/react` | Renderizar componentes y ejecutar hooks de React durante las pruebas. |
| `@testing-library/dom` | Proporcionar herramientas para consultar elementos del DOM. |
| `@testing-library/jest-dom` | Agregar nuevas afirmaciones para comprobar elementos HTML. |
| `@testing-library/user-event` | Simular interacciones del usuario, como escribir o hacer clic. |
| `jsdom` | Simular un entorno DOM dentro de Node.js. |


Luego modificaremos el archivo `vitest.config.ts` que creamos en los test unitarios

```javascript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "node",

    include: [
      "tests/unit/**/*.test.ts",
      "tests/integration/**/*.test.{ts,tsx}",
    ],

    setupFiles: ["./tests/setup.ts"],

    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      include: [
        "src/utils/**/*.ts",
        "src/hooks/**/*.ts",
        "src/App.tsx",
      ],
    },
  },
});
```

Que fue lo que se modifico ahora?

`plugins: [react()]` --> Permite que nuestra configuración de Vitest también procese correctamente los componentes JSX y TSX de React.
`include` --> Anteriormente Vitest solamente buscaba pruebas dentro de tests/unit. Ahora también buscará pruebas dentro de tests/integration, incluyendo archivos .ts y .tsx.
`setupFiles` --> Indica que existe un archivo de configuración que debe ejecutarse antes de cada archivo de pruebas. Lo utilizaremos para preparar React Testing Library.
`coverage.include` --> Anteriormente medíamos únicamente la cobertura de nuestras utilidades. Ahora también mediremos la cobertura de nuestro hook y de App.tsx.
`environment: "node"` --> Conservamos Node.js como entorno predeterminado para que nuestras pruebas unitarias continúen funcionando como antes.

Ahora dentro de la carpeta `test` que se encuentra al nivel de la carpeta raiz, crearemos un nuevo archivo de nombre `setup.ts`
el cual contendra la siguiente logica

```javascript
import "@testing-library/jest-dom/vitest";

import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

afterEach(() => {
  if (typeof document !== "undefined") {
    cleanup();
  }
});
```

lo que hace el primer `import` es agregar los nuevos matchers, anteriormente en los test unitarios usabamos este tipo de comparaciones

```javascript
expect(resultado).toBeNull();
expect(resultado).toBe(true);
expect(resultado).toEqual(objeto);
```
pero ahora usaremos este tipo de comparacion para los test de integracion

| Matcher | Finalidad |
| :--- | :--- |
| `toBeInTheDocument()` | Comprobar que existe un elemento en el DOM. |
| `toHaveTextContent()` | Comprobar el contenido de un elemento. |
| `toBeDisabled()` | Comprobar que un elemento está deshabilitado. |
| `toBeChecked()` | Comprobar que un checkbox está seleccionado. |
| `toHaveValue()` | Comprobar el valor de un input. |
| `toBeVisible()` | Comprobar la visibilidad de un elemento según el DOM y sus estilos. |

Ahora en el `package.json` vamos a agregar estos 2 nuevos scripts, sin borrar los anteriores, de esta manera podremos probar los test unitarios 
separados de los test de integracion

```javascript
"test:unit": "vitest run tests/unit",
"test:integration": "vitest run tests/integration"
```

Ahora deberas crera un nueva carpeta dentro de la carpeta `test` con el nombre `integration` y dentro de esa carpeta crearas dos nuevos archivos
el primero se llamara `useTareas.test.ts` y el segundo `App.test.tsx`

en el archivo `useTareas.test.ts` pondremos el siguiente codigo

```javascript
// @vitest-environment jsdom   <---esto le indica a vitest que debe ejecutarse utilizando jsondom en lugar de nodejs, no se descomnetarea
import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";

import { useTareas } from "../../src/hooks/useTareas";

describe("Integración de useTareas", () => {

  it("debe inicializar las tareas y sus estadísticas", () => {
    // Arrange y Act
    const { result } = renderHook(() => useTareas());

    // Assert
    expect(result.current.tareas).toHaveLength(3);

    expect(result.current.estadisticas).toEqual({
      total: 3,
      completadas: 1,
      pendientes: 2,
      porcentajeCompletado: 33,
      porPrioridad: {
        High: 1,
        Medium: 1,
        Low: 1,
      },
    });
  });

});
```

Ahora crear el archivo `App.test.tsx` en `tests/integration` y poner este codigo

```javascript
// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { describe, it, expect } from "vitest";

import {
  render,
  screen,
} from "@testing-library/react";

import App from "../../src/App";

describe("Integración de Task Manager", () => {

  it("debe mostrar las tareas iniciales", () => {
    // Arrange y Act
    render(<App />);

    // Assert
    expect(
      screen.getByText("Definir estructura de componentes")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Configurar filtros")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Revisar estilos de la interfaz")
    ).toBeInTheDocument();
  });

});
```
podemos hacer uso de varias acciones para buscar por tipos, como en la tabla

| Query | Finalidad |
| :--- | :--- |
| `getByRole()` | Buscar por rol accesible, como botón o checkbox. |
| `getByLabelText()` | Buscar inputs mediante su etiqueta. |
| `getByText()` | Buscar elementos mediante su texto. |
| `getByPlaceholderText()` | Buscar por placeholder. |
| `getByTestId()` | Buscar mediante un atributo data-testid. |

| Método | Si encuentra el elemento | Si no lo encuentra |
| :--- | :--- | :--- |
| `getBy` | Devuelve el elemento inmediatamente. | Lanza un error. |
| `queryBy` | Devuelve el elemento inmediatamente. | Devuelve `null`. |
| `findBy` | Devuelve una promesa con el elemento cuando aparece. | Reintenta hasta que vence el tiempo de espera y falla. |

