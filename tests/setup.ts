import "@testing-library/jest-dom/vitest";

import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

//afterEach ejecuta determinado codigo despues de cada prueba
afterEach(() => {
  //esta validacion evita limpiar el DOM cuando estamos ejecutando pruebas unitarias 
  if (typeof document !== "undefined") {
    cleanup();//desmonta los componentes renderizados durante la prueba anterior
  }
});