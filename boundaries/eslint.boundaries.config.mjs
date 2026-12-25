// eslint-plugin-boundaries との比較用。完成形の eslint.config.mjs には入れていない
// 実行: npx eslint -c eslint.boundaries.config.mjs
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import boundaries from "eslint-plugin-boundaries";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
  {
    files: ["src/**/*.{ts,tsx}"],
    plugins: { boundaries },
    settings: {
      // フォルダに種類の名前を付ける
      "boundaries/elements": [
        { type: "app", pattern: "src/app" },
        { type: "shared", pattern: "src/components" },
        { type: "feature", pattern: "src/features/*", capture: ["name"] },
      ],
    },
    rules: {
      // 種類どうしの向き。ここにないものはエラー
      "boundaries/dependencies": [
        "error",
        {
          default: "disallow",
          policies: [
            {
              from: { element: { type: "app" } },
              allow: { to: { element: { types: { anyOf: ["app", "feature", "shared"] } } } },
            },
            {
              from: { element: { type: "feature" } },
              allow: { to: { element: { type: "shared" } } },
            },
            {
              from: { element: { type: "feature" } },
              allow: {
                to: {
                  element: { type: "feature", captured: { name: "{{ from.element.captured.name }}" } },
                },
              },
            },
            {
              from: { element: { type: "shared" } },
              allow: { to: { element: { type: "shared" } } },
            },
          ],
        },
      ],
    },
  },
]);

export default eslintConfig;
