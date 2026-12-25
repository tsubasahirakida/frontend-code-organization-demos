import { CvaButton } from '@/components/compare/button-cva'
import { MergedButton } from '@/components/compare/button-cva-merge'
import { TernaryButton } from '@/components/compare/button-ternary'
import { TvButton } from '@/components/compare/button-tv'

// 4つの書き方を並べて、同じ指定で何が出るかを比べるためのページ
const IMPLEMENTATIONS = [
  ['ternary', TernaryButton],
  ['cva', CvaButton],
  ['cva-merge', MergedButton],
  ['tv', TvButton],
] as const

// 呼び出し側が渡す className。base と size のクラスとぶつかるものを選んでいる
const OVERRIDES = ['', 'px-8', 'px-1', 'bg-surface text-foreground']

export default function Page() {
  return (
    <>
      {IMPLEMENTATIONS.map(([name, Button]) => (
        <div key={name} className="mb-4 flex flex-wrap items-center gap-2" data-impl={name}>
          <Button variant="primary">{name} primary md</Button>
          <Button variant="secondary" size="sm">
            {name} secondary sm
          </Button>
          <Button variant="danger">{name} danger md</Button>
          <Button variant="primary" disabled>
            {name} primary 無効
          </Button>
          {OVERRIDES.map((className) => (
            <Button key={className} variant="primary" className={className} data-override={className}>
              {name} {className || '上書きなし'}
            </Button>
          ))}
        </div>
      ))}
    </>
  )
}
