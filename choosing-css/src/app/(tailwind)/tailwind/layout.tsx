import './tailwind.css'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body className="bg-gray-50 p-6 font-sans text-gray-800">{children}</body>
    </html>
  )
}
