import type { Metadata } from 'next'
import { Header } from '@/components/header'
import { NotificationProvider } from '@/components/notification'
import { themeScript } from '@/components/theme'
import './globals.css'

export const metadata: Metadata = {
  title: 'タスク管理',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    // data-theme は、下のスクリプトが React より先に付ける。サーバの HTML との差は、
    // この要素では警告しない
    <html lang="ja" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-background font-[system-ui,sans-serif] leading-[normal] text-foreground">
        <NotificationProvider>
          <Header />
          <main className="mx-auto max-w-180 p-6">{children}</main>
        </NotificationProvider>
      </body>
    </html>
  )
}
