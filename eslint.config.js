import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import tseslint from "typescript-eslint";
import { globalIgnores } from "eslint/config";

export default tseslint.config([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs["recommended-latest"],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    ignores: ["/src/routeTree.gen.ts"],
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "double"],
      "semi-style": ["error", "last"],
      "semi-spacing": [
        "error",
        {
          before: false,
          after: true,
        },
      ],
      "comma-dangle": [
        "error",
        {
          arrays: "only-multiline",
          objects: "only-multiline",
          imports: "only-multiline",
          exports: "only-multiline",
          functions: "only-multiline",
        },
      ],
      indent: ["error", 2],
      curly: ["error", "multi-line"],
      "@typescript-eslint/no-empty-object-type": "off",
    },
  },
]);
