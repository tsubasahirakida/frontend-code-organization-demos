// この本で付けた名前を、tailwind-merge と tailwind-variants の cn がどう解釈するかを出す
// 使い方: node scripts/merge.mjs
import { cn as tvCn } from 'tailwind-variants'
import { extendTailwindMerge, twMerge } from 'tailwind-merge'

// @theme で足した名前を教えた版
const configured = extendTailwindMerge({
  extend: {
    theme: {
      text: ['page-title'],
      radius: ['control', 'card'],
    },
  },
})

const CASES = [
  'px-4 px-8',
  'bg-primary bg-surface',
  'text-page-title text-muted',
  'rounded-control rounded-full',
  'rounded-full rounded-control',
]

for (const input of CASES) {
  console.log(input)
  console.log(`  tailwind-merge       : ${twMerge(input)}`)
  console.log(`  tailwind-variants cn : ${tvCn(input)}`)
  console.log(`  名前を教えた版       : ${configured(input)}`)
}
