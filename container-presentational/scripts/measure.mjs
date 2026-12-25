// 3つの書き方で、ブラウザに届く大きさを比べる
// 使い方: npm run build と npm run start のあと、別のターミナルで
//   node scripts/measure.mjs http://localhost:3000
//
// 大きさは応答の本文だけ(ヘッダーは含めない)。
// 「圧縮後」はサーバが gzip で実際に送ったバイト数。
import http from 'node:http'
import { gunzipSync } from 'node:zlib'

const base = process.argv[2] ?? 'http://localhost:3000'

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
  const all = html.match(/\/_next\/static\/chunks\/[^"\\]+\.js/g)
  return all.filter((path) => path !== noModule)
}

// ヘッダーの「タスクを追加」のリンクが、/tasks/new の JS を先読みする
const prefetched = scriptsIn((await get('/tasks/new')).text)

for (const route of ['/container', '/hook', '/server']) {
  const html = await get(route)
  const rsc = await get(route, { RSC: '1' })
  const paths = [...new Set([...scriptsIn(html.text), ...prefetched])]
  const scripts = await Promise.all(paths.map(async (path) => ({ path, ...(await get(path)) })))
  const sum = (key) => scripts.reduce((total, script) => total + script[key], 0)
  const overdue = scripts.filter((script) => script.text.includes('期限切れ'))

  console.log(route)
  console.log(`  JS    ${sum('raw')} (圧縮後 ${sum('gzip')}) ${scripts.length}ファイル`)
  console.log(`  RSC   ${rsc.raw} (圧縮後 ${rsc.gzip})`)
  console.log(`  HTML  ${html.raw} (圧縮後 ${html.gzip})`)
  console.log(`  「期限切れ」を含む JS: ${overdue.map((s) => s.path.split('/').pop()).join(', ') || 'なし'}`)
}
