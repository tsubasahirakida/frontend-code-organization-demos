import preview from '../../.storybook/preview'
import { Header } from './header'

// next/link を使う。そのまま story にできる
const meta = preview.meta({
  component: Header,
})

export const Default = meta.story()
