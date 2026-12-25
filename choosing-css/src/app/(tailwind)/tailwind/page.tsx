import { Button } from '@/components/tailwind/button'

export default function Page() {
  return (
    <main>
      <Button variant="primary">保存</Button>
      <Button>キャンセル</Button>
      <Button variant="primary" disabled>
        保存中
      </Button>
      <Button disabled>使えない</Button>
      <div className="mt-4 border border-gray-300 bg-white p-4">タスクのカード</div>
      <div className="mt-4 border border-gray-300 p-2 text-center">件数の箱</div>
    </main>
  )
}
