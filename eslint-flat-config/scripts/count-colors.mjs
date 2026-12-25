// src/ の下で、色を指定するクラスが何種類・何か所・何ファイルに出るかを数える
// 使い方: node scripts/count-colors.mjs
//
// 数えるのは、bg- text- border- outline- で始まるクラスのうち、
// 後ろが Tailwind の既定の色の名前か、このアプリで付けた意味の名前のもの。
// hover: や disabled: が付いたクラスは、付けたままの形で1種類にはせず、色の名前で数える。
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const PALETTE =
  '(?:white|black|(?:gray|blue|green|amber|red|slate|violet|indigo|emerald|yellow)-\\d{2,3})'
const SEMANTIC =
  '(?:background|surface|subtle|foreground|muted|line|primary-subtle|on-primary|primary|success-subtle|success|warning|danger|on-danger)'

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return files(path)
    return /\.tsx?$/.test(entry.name) ? [path] : []
  })
}

function count(colors) {
  const pattern = new RegExp(`(?<![\\w-])(?:bg|text|border|outline)-${colors}(?![\\w-])`, 'g')
  const found = new Map()
  const usedFiles = new Set()
  let total = 0
  for (const file of files('src')) {
    for (const [name] of readFileSync(file, 'utf8').matchAll(pattern)) {
      found.set(name, (found.get(name) ?? 0) + 1)
      usedFiles.add(file)
      total++
    }
  }
  return { found, total, files: usedFiles.size }
}

for (const [title, colors] of [
  ['素の色の名前', PALETTE],
  ['意味の名前', SEMANTIC],
]) {
  const { found, total, files: fileCount } = count(colors)
  console.log(`${title}: ${found.size}種類 / ${total}か所 / ${fileCount}ファイル`)
  for (const [name, n] of [...found].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))) {
    console.log(`  ${String(n).padStart(2)} ${name}`)
  }
}
