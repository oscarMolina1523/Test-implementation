## UNIT TEST
Primero instalamos las dependencias que necesitamos en entorno de desarrollo

```bash
npm install -D vitest @vitest/ui @vitest/coverage-v8
```

A continuacion el porque instalamos cada cosa

| Dependencia | Finalidad |
| --- | --- |
| `vitest` | Es el motor que encuentra, ejecuta y evalúa nuestras pruebas. |
| `@vitest/ui` | Permite visualizar los resultados desde una interfaz gráfica en el navegador. |
| `@vitest/coverage-v8` | Permite conocer qué partes de nuestro código fueron ejecutadas por las pruebas. |


Agregamos en el `package.json`los siguientes scripts

```json
"scripts": {
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview",
  "test": "vitest",
  "test:run": "vitest run",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest run --coverage"
}
```

los cuales realizaran las siguientes acciones

| Comando | Comportamiento |
| --- | --- |
| `npm run test` | Ejecuta las pruebas y vuelve a ejecutarlas cuando modificamos archivos relevantes. |
| `npm run test:run` | Ejecuta las pruebas una sola vez y termina. |
| `npm run test:ui` | Abre el entorno visual de Vitest. |
| `npm run test:coverage` | Ejecuta las pruebas y genera un reporte de cobertura. |

Ahora procedemos a crear un nuevo archivo llamado `vitest.config.ts` debe estar al mismo nivel que el archivo `vite.config.ts`, ojo no pensar que son el mismo archivo
dentro del archivo `vitest.config.ts` pegamos el siguiente codigo

```javascript
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "node",
        include: ["tests/unit/**/*.test.ts"],
        coverage: {
            provider: "v8",
            reporter: ["text", "html"],
            include: ["src/utils/**/*.ts"],
        },
    },
});
````

| Configuración | Finalidad |
| --- | --- |
| `environment: "node"` | Ejecutamos las pruebas sin necesidad de un navegador ni DOM. |
| `include` | Indicamos dónde se encuentran nuestras pruebas, `tests/unit/` carpeta de pruebas unitarias, `**/` permite buscar en subcarpetas, `*.test.ts` archivos cuyos nombres termina en `.test.ts`. |
| `provider: "v8"` | Utilizamos V8 para medir la cobertura. |
| `reporter: ["text", "html"]` | Generamos resultados en la terminal y en una página HTML. |
| `coverage.include` | Indicamos qué archivos queremos analizar para medir la cobertura. |


Creamos una carpeta al nivel de `src` con el nombre tests, como vamos a crear test unitarios, creamos dentro de esa misma carpeta
una subcarpeta `unit`, dentro escribiremos el codigo de los test unitarios, con la terminacion en `.test.ts` para mantener un estandar

En cada test estaremos usando el formato:

````javascript
describe("nombre de la agrupacion de test", () => {

    it("que deberia retornar o hacer", () => {

        // Arrange o datos para la prueba

        // Act o funcion a testear

        // Assert o resultado esperado del test

    });

    // Agregar los demás casos de prueba en caso de haber

});
````

Para correrlo solo debes ejecutar el comando `npm run test` y te mostrara cuantos pasaron y otras cosas

en caso de querer ver en el navegador las pruebas deberas ejecutar el comando
`npm run test:ui`
el cual te pedira que pegues en la web el link que te da en la consola que ya va con el token, y ahi podras ver las pruebas en el navegador

para ver cuanto de nuestro codigo esta cubierto por pruebas ejecutamos el comando
`npm run test:coverage`
el cual generara una carpeta llamada coverage en nuestra carpeta raiz del proyecto y un archivo
`index.html` en la ruta `coverage/index.html` el cual abriremos en el navegador y podremos ver
cuanto de nuestro codigo esta cubierto, en le gitignore agrega `coverage/` ya que no necesitas subir 
esos datos al repositorio