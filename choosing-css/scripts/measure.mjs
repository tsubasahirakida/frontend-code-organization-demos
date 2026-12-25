// 書き方ごとのルートで、ブラウザに届く大きさを比べる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/measure.mjs http://localhost:3000
//
// 大きさは応答の本文だけ(ヘッダーは含めない)。
// 「圧縮後」はサーバが gzip で実際に送ったバイト数。
import http from 'node:http'
import { gunzipSync } from 'node:zlib'

const base = process.argv[2] ?? 'http://localhost:3000'
const ROUTES = ['/plain', '/modules', '/tailwind', '/styled', '/styled-client']

function get(path, headers = {}) {
  return new Promise((resolve, reject) => {
    const options = { headers: { 'Accept-Encoding': 'gzip', ...headers } }
    http
      .get(new URL(path, base), options, (res) => {
        // RSC ペイロードの要求は、?_rsc を付けた URL にリダイレクトされる
        if (res.statusCode === 307) {
          res.resume()
          resolve(get(res.headers.location, headers))
          return
        }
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
  const rsc = await get(route, { RSC: '1' })
  const inline = html.text.match(/<style[^>]*>[\s\S]*?<\/style>/g) ?? []
  console.log(route)
  console.log(`  JS    ${await total(scriptsIn(html.text))}`)
  console.log(`  CSS   ${await total(stylesheetsIn(html.text))}`)
  console.log(`  HTML  ${html.raw} (圧縮後 ${html.gzip}) うち <style> ${inline.join('').length}`)
  console.log(`  RSC   ${rsc.raw} (圧縮後 ${rsc.gzip})`)
}
