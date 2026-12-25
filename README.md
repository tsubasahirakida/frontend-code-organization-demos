# frontend-code-organization-demos

Zenn の本「フロントエンドのコードを「置き場所」から学ぶ」のデモコードです。小さなタスク管理アプリを、章ごとに作り変えます。

## フォルダ

章ごとに独立した Next.js のプロジェクトです。フォルダ名は章の slug です。

| フォルダ | 章 | 内容 |
| --- | --- | --- |
| `map/` | 第1章 管理するものを5つに分ける | 置き場所を考えずに書いた版。以降の章の出発点 |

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
