import Link from 'next/link'
import { ThemeSelect } from './theme-select'

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-line bg-surface px-6 py-3">
      <Link href="/" className="font-bold text-foreground">
        タスク管理
      </Link>
      <nav className="flex items-center gap-4">
        <Link href="/tasks/new" className="text-primary underline">
          タスクを追加
        </Link>
        <ThemeSelect />
      </nav>
    </header>
  )
}
