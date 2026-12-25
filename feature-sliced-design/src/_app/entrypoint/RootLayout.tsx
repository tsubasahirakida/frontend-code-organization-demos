import type { Metadata } from 'next'
import { Header } from '@/shared/ui'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'タスク管理',
}

export function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main className="main">{children}</main>
      </body>
    </html>
  )
}
