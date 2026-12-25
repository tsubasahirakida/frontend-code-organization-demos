import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // eslint-config-next の既定の除外を書き直したもの
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),

  // 型の情報を使うルール。await を忘れた Promise を止める
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: { projectService: true },
    },
    rules: {
      '@typescript-eslint/no-floating-promises': 'error',
    },
  },

  // 調べるための console.log を残さない
  { rules: { 'no-console': ['error', { allow: ['warn', 'error'] }] } },
  // scripts/ は結果を画面に出すのが仕事なので外す。上の行より後ろに置く
  { files: ['scripts/**'], rules: { 'no-console': 'off' } },
])

export default eslintConfig
