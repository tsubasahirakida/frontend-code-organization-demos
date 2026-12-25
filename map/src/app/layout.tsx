import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'タスク管理',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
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
        <main className="main">{children}</main>
      </body>
    </html>
  )
}
