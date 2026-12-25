// 4つの置き方のタグを git から読んで、第8章の表の数字を出す。
// 使い方: リポジトリのどこからでも node choosing-structure/count.mjs
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const repo = fileURLToPath(new URL('..', import.meta.url))

function git(...args) {
  const out = execFileSync('git', ['-c', 'core.quotepath=false', ...args], {
    cwd: repo,
    encoding: 'utf8',
  })
  return out.split('\n').filter(Boolean)
}

const APPROACHES = ['flat-by-type', 'atomic-design', 'features', 'feature-sliced-design']

// アプリのコードとして数える範囲。src/ と、プロジェクトのルートの app/(FSD だけにある)
const isAppCode = (path) => path.startsWith('src/') || path.startsWith('app/')

const dirname = (path) => path.slice(0, path.lastIndexOf('/'))

// 「src/ 直下で数えたフォルダ」。src/features/... は features、ルートの app/ は app
const topFolder = (path) => (path.startsWith('src/') ? path.split('/')[1] : 'app')

// ファイルを含むフォルダを、途中の階層も含めて集める(src 自体は数えない)
function allFolders(files) {
  const folders = new Set()
  for (const file of files) {
    const parts = file.split('/').slice(0, -1)
    for (let i = 1; i <= parts.length; i++) {
      folders.add(parts.slice(0, i).join('/'))
    }
  }
  folders.delete('src')
  return folders
}

const results = {}

for (const name of APPROACHES) {
  const before = `${name}-before-labels`
  const after = `${name}-labels`

  // ラベル追加で触ったファイル。A は新規、M は変更
  const changes = git('diff', '--name-status', '--no-renames', before, after, '--', name)
    .map((line) => line.split('\t'))
    .map(([status, path]) => ({ status, path: path.slice(name.length + 1) }))
    .filter((change) => isAppCode(change.path))

  const unexpected = changes.filter((c) => c.status !== 'A' && c.status !== 'M')
  if (unexpected.length > 0) throw new Error(`想定外の変更: ${JSON.stringify(unexpected)}`)

  const paths = changes.map((c) => c.path)

  // ラベル追加前の全体
  const files = git('ls-tree', '-r', '--name-only', before, '--', name)
    .map((path) => path.slice(name.length + 1))
    .filter(isAppCode)

  results[name] = {
    changedFiles: paths.length,
    added: changes.filter((c) => c.status === 'A').length,
    modified: changes.filter((c) => c.status === 'M').length,
    changedFolders: new Set(paths.map(dirname)).size,
    changedTopFolders: [...new Set(paths.map(topFolder))].sort(),
    totalFolders: allFolders(files).size,
    totalFiles: files.length,
    indexFiles: files.filter((path) => path.endsWith('/index.ts')).length,
  }
}

const rows = [
  ['触ったファイル', (r) => `${r.changedFiles}（新規${r.added}、変更${r.modified}）`],
  ['触ったフォルダ', (r) => `${r.changedFolders}`],
  ['src/ 直下で数えた触ったフォルダ', (r) => `${r.changedTopFolders.length}（${r.changedTopFolders.join('、')}）`],
  ['全体のフォルダ（追加前）', (r) => `${r.totalFolders}`],
  ['全体のファイル（追加前）', (r) => `${r.totalFiles}`],
  ['index.ts（追加前）', (r) => `${r.indexFiles}`],
]

console.log(`| | ${APPROACHES.join(' | ')} |`)
console.log(`| --- |${' --- |'.repeat(APPROACHES.length)}`)
for (const [label, format] of rows) {
  console.log(`| ${label} | ${APPROACHES.map((name) => format(results[name])).join(' | ')} |`)
}
