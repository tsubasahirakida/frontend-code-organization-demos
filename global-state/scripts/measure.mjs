// ルートごとに、ブラウザに届く JS と CSS の大きさを足す(第4章と同じ測り方)
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/measure.mjs http://localhost:3000
//
// 大きさは応答の本文だけ(ヘッダーは含めない)。
// 「圧縮後」はサーバが gzip で実際に送ったバイト数。
import http from 'node:http'
import { gunzipSync } from 'node:zlib'

const base = process.argv[2] ?? 'http://localhost:3000'
const ROUTES = ['/', '/tasks/1', '/tasks/new', '/lab/one', '/lab/split', '/lab/zustand']

function get(path) {
  return new Promise((resolve, reject) => {
    http
      .get(new URL(path, base), { headers: { 'Accept-Encoding': 'gzip' } }, (res) => {
        const chunks = []
        res.on('data', (chunk) => chunks.push(chunk))
        res.on('end', () => {
          const sent = Buffer.concat(chunks)
          const body = res.headers['content-encoding'] === 'gzip' ? gunzipSync(sent) : sent
          resolve({ raw: body.length, gzip: sent.length, text: body.toString() })
        })
      })
      .on('error', reject)
  })
}

// HTML が参照する JS。noModule の付いたファイルは、今のブラウザは読まないので除く
function scriptsIn(html) {
  const noModule = html.match(/src="([^"]+\.js)" noModule/)?.[1]
  const all = html.match(/\/_next\/static\/chunks\/[^"\\]+\.js/g) ?? []
  return [...new Set(all)].filter((path) => path !== noModule)
}

function stylesheetsIn(html) {
  const links = html.match(/<link rel="stylesheet" href="[^"]+"/g) ?? []
  return links.map((link) => link.split('href="')[1].slice(0, -1))
}

async function total(paths) {
  const files = await Promise.all(paths.map((path) => get(path)))
  const sum = (key) => files.reduce((value, file) => value + file[key], 0)
  return `${sum('raw')} (圧縮後 ${sum('gzip')}) ${files.length}ファイル`
}

for (const route of ROUTES) {
  const html = await get(route)
  console.log(route)
  console.log(`  JS  ${await total(scriptsIn(html.text))}`)
  console.log(`  CSS ${await total(stylesheetsIn(html.text))}`)
}
