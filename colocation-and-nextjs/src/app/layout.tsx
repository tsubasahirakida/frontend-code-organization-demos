import type { Metadata } from 'next'
import { Header } from './_components/Header'
import './globals.css'

export const metadata: Metadata = {
  title: 'タスク管理',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body>
        <Header />
        <main className="main">{children}</main>
      </body>
    </html>
  )
}
