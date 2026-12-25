import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
}

export function ListTemplate({ title, children }: Props) {
  return (
    <>
      <h1 className="page-title">{title}</h1>
      {children}
    </>
  )
}
