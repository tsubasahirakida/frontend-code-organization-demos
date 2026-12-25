import { SummaryCard, TaskCard } from '@/components/styled/boxes'
import { Button } from '@/components/styled/button-client'

export default function Page() {
  return (
    <main>
      <Button type="button" $primary>
        保存
      </Button>
      <Button type="button">キャンセル</Button>
      <Button type="button" $primary disabled>
        保存中
      </Button>
      <Button type="button" disabled>
        使えない
      </Button>
      <TaskCard>タスクのカード</TaskCard>
      <SummaryCard>件数の箱</SummaryCard>
    </main>
  )
}
