import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // import の向き：共有 → features/ → app/
  {
    files: ["src/components/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              regex: "^(@/|(\\.\\./)+)(features|app)(/|$)",
              message: "共有のコンポーネントは features/ と app/ を import しない",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/features/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              // 同じ機能の中は相対パスで書くので、@/features は他の機能になる
              regex: "^@/(features|app)(/|$)",
              message: "ほかの機能と app/ は import しない。組み合わせるのは app/ の仕事",
            },
            {
              regex: "^\\.\\./\\.\\./",
              message: "機能の外へは相対パスで出ない。共有のものは @/ で書く",
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
