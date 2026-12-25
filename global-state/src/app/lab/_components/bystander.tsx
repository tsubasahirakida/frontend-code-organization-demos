'use client'

import { countRender } from './count-render'

// どの値も読まないコンポーネント
export function Bystander() {
  countRender('Bystander')
  return <p>値を読まない</p>
}
