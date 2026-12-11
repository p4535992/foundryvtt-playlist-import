/**
 * Configure JavaScript linting for Foundry, Node and development scripts.
 * @module
 */

import js from "@eslint/js";
import globals from "globals";

const foundryGlobals = Object.fromEntries(
  ["Hooks", "game", "ui", "foundry", "CONFIG", "CONST", "canvas", "Handlebars", "BUILD_MODE", "Folder", "Playlist"].map(
    (name) => [name, "readonly"],
  ),
);

export default [
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      ".generated/**",
      "artifacts/**",
      ".release-stage/**",
      ".vite-cache/**",
      "coverage/**",
      ".test-tmp/**",
      "src/scripts/lib/libwrapper-shim.js",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module" },
    rules: {
      "array-callback-return": "error",
      eqeqeq: ["error", "always", { null: "ignore" }],
      "no-console": "off",
      "no-duplicate-imports": ["error", { includeExports: true }],
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-new-wrappers": "error",
      "no-throw-literal": "error",
      "no-var": "error",
      "no-void": ["error", { allowAsStatement: true }],
      "no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
    },
  },
  {
    files: ["src/**/*.{js,mjs}"],
    languageOptions: { globals: { ...globals.browser, ...foundryGlobals } },
    rules: {
      // The published runtime predates the current style rules: loose equality and
      // function-scoped declarations are reported as debt instead of blocking the build.
      eqeqeq: "warn",
      "no-var": "warn",
      // The legacy import flow wraps awaited work in an async Promise executor; the
      // refactor is tracked separately because it changes the import sequencing.
      "no-async-promise-executor": "warn",
      // Hook and callback signatures are fixed by the Foundry API.
      "no-unused-vars": [
        "error",
        { args: "none", vars: "all", varsIgnorePattern: "^_", caughtErrorsIgnorePattern: "^_" },
      ],
    },
  },
  {
    files: ["build/**/*.{js,mjs,cjs}", "tests/**/*.{js,mjs,cjs}", "*.config.{js,mjs,cjs}"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.cjs"],
    languageOptions: { sourceType: "commonjs" },
  },
];
