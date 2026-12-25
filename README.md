# frontend-code-organization-demos

Zenn の本「フロントエンドのコードを「置き場所」から学ぶ」のデモコードです。小さなタスク管理アプリを、章ごとに作り変えます。

## フォルダ

章ごとに独立した Next.js のプロジェクトです。フォルダ名は章の slug です。

| フォルダ | 章 | 内容 |
| --- | --- | --- |
| `map/` | 第1章 管理するものを5つに分ける | 置き場所を考えずに書いた版。以降の章の出発点 |
| `flat-by-type/` | 第2章 種類で分ける | `components/` `hooks/` `lib/` `types/` に分けた版にラベルを追加。ラベル追加前後はタグ `flat-by-type-before-labels`、`flat-by-type-labels` |
| `atomic-design/` | 第3章 Atomic Design | `components/` を `atoms/` `molecules/` `organisms/` `templates/` に分けた版にラベルを追加。タグ `atomic-design-before-labels`、`atomic-design-labels` |
| `container-presentational/` | 第4章 Container と Presentational | 同じ一覧を3通りに分けて `/container`、`/hook`、`/server` に並べた版 |
| `colocation-and-nextjs/` | 第5章 コロケーションと app/ の中の置き方 | 1つのルートでしか使わないものを、ルートの横の `_components/` に移した版 |
| `features/` | 第6章 機能で分ける | タスク機能を `src/features/tasks/` にまとめた版にラベルを追加し、2つ目の機能 `features/summary/` を足した版。タグ `features-before-labels`、`features-labels`、`features-summary` |
| `feature-sliced-design/` | 第7章 Feature-Sliced Design | FSD の層とスライスに作り変え、Next.js の `app/` をプロジェクトのルートに置いた版にラベルを追加。タグ `feature-sliced-design-before-labels`、`feature-sliced-design-labels` |
| `choosing-structure/` | 第8章 4つの置き方を比べる | アプリはなし。4つの置き方のタグから数字を出すスクリプトと、その結果 |
| `naming-and-exports/` | 第9章 ファイル名、export、index.ts | `features/` のラベル追加版のファイル名を kebab-case にした版。barrel の実験はタグ `naming-and-exports-barrel`、`-barrel-log`、`-barrel-sideeffects`、`-mixed-barrel`(ビルドが失敗する版)。完成版はタグ `naming-and-exports-kebab` |
| `css-cascade/` | 第10章 グローバル CSS で起きること | `globals.css` を `@layer` で分けた版。名前の衝突、読み込み順、詳細度の実験はコミット履歴で追える。値を読むスクリプトは `scripts/`。タグ `css-cascade-layers` |
| `choosing-css/` | 第11章 CSS Modules、Tailwind、CSS-in-JS | アプリ全体を Tailwind CSS 4 に書き換えた版(タグ `choosing-css-tailwind`)。同じボタンを3通りに書いた比較はタグ `choosing-css-buttons` |
| `tokens-in-css/` | 第12章 色と余白に名前を付ける | 色、角丸、ページの見出しに意味の名前を付け、`globals.css` の `@theme` にまとめた版。色のクラスを数えるスクリプトは `scripts/count-colors.mjs`。タグ `tokens-in-css-semantic` |
| `dark-mode/` | 第13章 ダークモード | `light-dark()` で色に暗いときの値を足し、OS・ライト・ダークの3択を付けた版。値を読むスクリプトは `scripts/`。OS に合わせるだけの版はタグ `dark-mode-system`、`<head>` のスクリプトがない版は `dark-mode-toggle-no-script`、完成版は `dark-mode-toggle` |
| `variants/` | 第14章 見た目の種類を管理する | `Button` と `Badge` の種類を cva の表にした版。三項演算子、cva、tailwind-merge、tailwind-variants の比較はタグ `variants-compare`、完成版は `variants-cva` |
| `storybook-what-for/` | 第15章 Storybook は何のためのものか | Storybook 11 を入れ、5つの状態を1ファイルの story にした版(`npm run storybook`)。手作りの `/preview` ページはコミット履歴で追える。タグ `storybook-what-for-done` |
| `writing-stories/` | 第16章 story を書く | コンポーネントごとに story を書き、配色の切り替えを足した版。story を読むスクリプトは `scripts/read-stories.mjs` と `scripts/story-colors.mjs`。タグ `writing-stories-done` |
| `storybook-testing/` | 第17章 story をテストにする | story に `play` を書き、アクセシビリティの違反でテストを失敗させる版(`npm run test-storybook`)。Vitest は 5 系。タグ `storybook-testing-done` |
| `storybook-and-nextjs/` | 第18章 Next.js での制約と、Storybook を入れない判断 | `TaskForm` と `StatusButtons` が Server Action を props で受け取る形にして story を足した版。追加と状態の変更を確かめるスクリプトは `scripts/check-actions.mjs`。async コンポーネント、モジュールのモック、`next/navigation` の実験はタグ `storybook-and-nextjs-experiments-2`(一部のテストはわざと失敗する)、完成版は `storybook-and-nextjs-done` |
| `visual-regression/` | 第19章 見た目の差分テスト | 全15個の story を Playwright で撮って比べる版(`npm run vrt`、Linux のコンテナでは `npm run vrt:linux`)。基準の画像は macOS と Linux の2組。story の計算後の値を書き出す `scripts/story-snapshot.mjs`。タグ `visual-regression-final` |
| `test-strategy/` | 第20章 どこを何で確かめるか | 単体テスト(Vitest)、story のテスト、E2E テスト(Playwright)を足した版(`npm test`)。実行時間を測るのは `npm run test:time`。第19章の見た目の差分テストも残している。完成版はタグ `test-strategy-final` |
| `kinds-of-state/` | 第21章 状態の4種類 | `variants/` と同じアプリに、値がどこまで残るかを確かめる `scripts/lifetime.mjs` を足した版。タグ `kinds-of-state-done` |
| `server-and-url-state/` | 第22章 サーバの状態と URL の状態 | 一覧の絞り込みを URL のクエリに移し、サーバで絞り込む版。nuqs で書き直した版はタグ `server-and-url-state-nuqs`、TanStack Query と `router.refresh` で取り直す実験は `server-and-url-state-live`(裏のタブでは取り直さない形は `server-and-url-state-live-visibility`)、完成版は `server-and-url-state-final` |
| `global-state/` | 第23章 グローバルな状態 | 追加と状態の変更の通知を Context で出す版。描画の回数を Context と Zustand で数える実験と、モジュールの変数のストアが共有される実験はタグ `global-state-lab`、完成版は `global-state-final`(JavaScript なしでも追加と状態の変更ができる形。通知の関数を直接呼ぶ最初の版は `global-state-done`) |
| `tsconfig/` | 第25章 tsconfig | Node.js で直接動かす `scripts/count-tasks.ts` を足し、`package.json` の `imports`(`#src/`)と `scripts/tsconfig.json` で型の検査を実行時にそろえた版(`npm run typecheck`、`node scripts/count-tasks.ts`)。`noUncheckedIndexedAccess` も足している。タグ `tsconfig-done` |
| `eslint-flat-config/` | 第26章 ESLint の flat config | 生成された設定に、`await` の付け忘れを止める型つきのルールと `no-console` を足し、警告も失敗にする版(`npm run lint`)。時間を測るのは `scripts/time.mjs`。タグ `eslint-flat-config-done` |
| `formatters-and-alternatives/` | 第27章 Prettier、Biome、Oxlint | Prettier と Tailwind のプラグインを足した版(`npm run format`、`npm run format:check`)。Biome と Oxlint の設定と、わざと崩した `sample.tsx` はタグ `formatters-and-alternatives-biome-2`、完成版は `formatters-and-alternatives-done` |
| `boundaries/` | 第28章 import の向きを検査する | `no-restricted-imports` で「共有 → `features/` の禁止」と「機能どうしの禁止」を足し、Knip で使っていないものと循環を調べる版(`npm run lint`、`npm run knip`)。eslint-plugin-boundaries と dependency-cruiser の設定はタグ `boundaries-compare`、違反を足した版は `boundaries-violations`、入口から届かないファイルを dependency-cruiser で探す設定を足したものは `boundaries-reachable`、FSD の版に Steiger をかけたものは `boundaries-steiger`、`boundaries-steiger-violations`、完成版は `boundaries-final` |
| `environment-and-hooks/` | 第29章 環境をそろえるファイルと Git フック | Node.js と npm の版、改行、書き方をそろえるファイルと、`npm run check`、husky と lint-staged を足した版。フックはこのリポジトリでは動かない(`.git` がルートにあるため)ので、フォルダを別の場所にコピーして `git init` して試す。`ci.example.yml` は GitHub Actions の例で、実行していない。完成版はタグ `environment-and-hooks-final-2` |

## 動かし方

Node.js 22.13 以上を用意して、章のフォルダで実行します。

```bash
cd map
npm ci
npm run dev
```

`http://localhost:3000` を開きます。データはサーバのメモリに持つので、サーバを再起動すると初期データに戻ります。

ほかのコマンドは `npm run build`、`npm start`、`npm run lint` です。

`npm ci` で `ERESOLVE overriding peer dependency` という警告が出ます。`eslint-config-next` が使うプラグインの一部が、ESLint 10 を対応範囲に含めていないためです。
