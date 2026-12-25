import { Greetings } from './_components/greetings'

export default async function Page({ searchParams }: PageProps<'/lab/shared'>) {
  const { name } = await searchParams
  return <Greetings name={typeof name === 'string' ? name : ''} />
}
