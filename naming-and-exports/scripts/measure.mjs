// 各ページの HTML が参照する JS の中に、目印の文字列があるかを調べる
// 使い方: サーバを起動したあと、別のターミナルで
//   node scripts/measure.mjs http://localhost:3000
//
// 数えるのは HTML が <script> で参照するファイルだけ(リンク先の先読みは含めない)。
// 大きさは圧縮前の本文のバイト数。
const base = process.argv[2] ?? 'http://localhost:3000'
// MARK_ERROR_MESSAGE は /tasks/new で使う。MARK_UNUSED_NOTICE はどのページでも使わない
const MARKERS = ['MARK_ERROR_MESSAGE', 'MARK_UNUSED_NOTICE']

async function get(path) {
  const res = await fetch(new URL(path, base))
  return res.text()
}

for (const route of ['/', '/tasks/1', '/tasks/new']) {
  const html = await get(route)
  const noModule = html.match(/src="([^"]+\.js)" noModule/)?.[1]
  const paths = [...new Set(html.match(/\/_next\/static\/[^"\\]+\.js/g))].filter(
    (path) => path !== noModule,
  )
  const scripts = await Promise.all(paths.map(get))
  const bytes = scripts.reduce((total, script) => total + Buffer.byteLength(script), 0)
  const found = MARKERS.filter((marker) => scripts.some((script) => script.includes(marker)))

  console.log(`${route.padEnd(11)} JS ${bytes}バイト / 目印: ${found.join(', ') || 'なし'}`)
}
