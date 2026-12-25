import Link from 'next/link'

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-300 bg-white px-6 py-3">
      <Link href="/" className="font-bold text-gray-800">
        タスク管理
      </Link>
      <nav>
        <Link href="/tasks/new" className="text-blue-600 underline">
          タスクを追加
        </Link>
      </nav>
    </header>
  )
}
