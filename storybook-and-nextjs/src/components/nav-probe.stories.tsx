// next/navigation と next/image が、設定なしで動くかを確かめる実験
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { expect } from 'storybook/test'
import preview from '../../.storybook/preview'

function PathProbe() {
  const pathname = usePathname()
  return <p>pathname: {pathname}</p>
}

function RouterProbe() {
  const router = useRouter()
  return (
    <button type="button" onClick={() => router.push('/tasks/new')}>
      移動
    </button>
  )
}

const meta = preview.meta({ title: 'Experiment/Navigation' })

export const Pathname = meta.story({
  render: () => <PathProbe />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/pathname:/)).toHaveTextContent('pathname: /')
  },
})

export const Router = meta.story({
  render: () => <RouterProbe />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '移動' }))
  },
})

export const RouterAppDirectory = meta.story({
  parameters: { nextjs: { appDirectory: true } },
  render: () => <RouterProbe />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '移動' }))
  },
})

export const PathnameOverride = meta.story({
  parameters: { nextjs: { appDirectory: true, navigation: { pathname: '/tasks/new' } } },
  render: () => <PathProbe />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText(/pathname:/)).toHaveTextContent('pathname: /tasks/new')
  },
})

export const RemoteImage = meta.story({
  render: () => <Image src="/favicon.ico" alt="アイコン" width={32} height={32} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: 'アイコン' })).toBeVisible()
  },
})
