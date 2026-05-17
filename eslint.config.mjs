import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import importPlugin from "eslint-plugin-import";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { import: importPlugin },
    rules: {
      // Enforce bulletproof-react unidirectional flow: shared -> features -> app.
      "import/no-restricted-paths": [
        "error",
        {
          zones: [
            { target: "./src/features", from: "./src/app" },
            {
              target: "./src/(components|hooks|lib|stores|types|utils|config)/**/*",
              from: "./src/features",
            },
            {
              target: "./src/(components|hooks|lib|stores|types|utils|config)/**/*",
              from: "./src/app",
            },
          ],
        },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
