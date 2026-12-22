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