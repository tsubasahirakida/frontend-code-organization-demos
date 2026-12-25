'use client'

import { createContext, type ReactNode, useContext, useMemo, useState } from 'react'
import { countRender } from '../../_components/count-render'

// 変わらない関数、通知の文、文字数で、Context を分ける
type Actions = {
  notify: (message: string) => void
  setLength: (length: number) => void
}

const ActionsContext = createContext<Actions | null>(null)
const MessageContext = createContext('')
const LengthContext = createContext(0)

export function Provider({ children }: { children: ReactNode }) {
  const [message, notify] = useState('')
  const [length, setLength] = useState(0)
  // state の set 関数は変わらないので、この値は作り直されない
  const actions = useMemo(() => ({ notify, setLength }), [])
  return (
    <ActionsContext value={actions}>
      <MessageContext value={message}>
        <LengthContext value={length}>{children}</LengthContext>
      </MessageContext>
    </ActionsContext>
  )
}

export function Toast() {
  countRender('Toast')
  const message = useContext(MessageContext)
  return <p>通知: {message}</p>
}

export function NotifyButton() {
  countRender('NotifyButton')
  const { notify } = useContext(ActionsContext)!
  return (
    <button type="button" onClick={() => notify('保存しました')}>
      通知する
    </button>
  )
}

export function DraftInput() {
  countRender('DraftInput')
  const { setLength } = useContext(ActionsContext)!
  return <input aria-label="下書き" onChange={(e) => setLength(e.target.value.length)} />
}

export function CharCount() {
  countRender('CharCount')
  const length = useContext(LengthContext)
  return <p>{length}字</p>
}
