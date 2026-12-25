import { getTasks } from '@/features/tasks/api/tasks'

// ブラウザから取り直すための入口(実験用)
export async function GET() {
  return Response.json(await getTasks())
}
