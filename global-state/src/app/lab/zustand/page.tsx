import { Bystander } from '../_components/bystander'
import { CharCount, DraftInput, NotifyButton, Provider, Toast } from './_components/zustand'

export default function Page() {
  return (
    <Provider>
      <Toast />
      <NotifyButton />
      <DraftInput />
      <CharCount />
      <Bystander />
    </Provider>
  )
}
