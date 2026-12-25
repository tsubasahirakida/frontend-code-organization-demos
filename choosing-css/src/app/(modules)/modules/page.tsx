import { Button } from '@/components/modules/button'
import summary from '@/components/modules/summary.module.css'
import taskCard from '@/components/modules/task-card.module.css'

export default function Page() {
  return (
    <main>
      <Button variant="primary">保存</Button>
      <Button>キャンセル</Button>
      <Button variant="primary" disabled>
        保存中
      </Button>
      <Button disabled>使えない</Button>
      <div className={taskCard.card}>タスクのカード</div>
      <div className={summary.card}>件数の箱</div>
    </main>
  )
}
