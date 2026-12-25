import Link from 'next/link'

export function Header() {
  return (
    <header className="header">
      <Link href="/" className="header-title">
        タスク管理
      </Link>
      <nav>
        <Link href="/tasks/new" className="header-link">
          タスクを追加
        </Link>
      </nav>
    </header>
  )
}
