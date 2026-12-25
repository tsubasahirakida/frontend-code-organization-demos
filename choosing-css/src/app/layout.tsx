import type { Metadata } from 'next'
import { Header } from '@/components/header'
import './globals.css'

export const metadata: Metadata = {
  title: 'タスク管理',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ja">
      <body className="bg-gray-50 font-[system-ui,sans-serif] leading-[normal] text-gray-800">
        <Header />
        <main className="mx-auto max-w-180 p-6">{children}</main>
      </body>
    </html>
  )
}
