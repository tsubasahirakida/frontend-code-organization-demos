import { expect, test } from 'vitest'
import { parseLabels } from './labels'

test('カンマと読点で区切り、前後の空白、空の項目、重複を除く', () => {
  expect(parseLabels('経理、 急ぎ,経理,')).toEqual(['経理', '急ぎ'])
})

test('空の文字列は、空の配列になる', () => {
  expect(parseLabels('')).toEqual([])
})
