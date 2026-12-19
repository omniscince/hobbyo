import { createContext, useContext } from 'react'
import type { AssistantMessage, InterestId, Payment } from '../types/common/hobby'

export type HobbyoState = {
  onboarded: boolean
  interests: InterestId[]
  favoriteIds: string[]
  lessonIds: string[]
  messages: AssistantMessage[]
  notificationRead: boolean
  name: string
  cardLastFour: string
  paymentConfirmations: boolean
  payments: Payment[]
}

export type HobbyoStore = {
  state: HobbyoState
  update: (change: (current: HobbyoState) => Partial<HobbyoState>) => void
  toggleFavorite: (id: string) => void
  toggleLesson: (id: string) => void
}

export const HobbyoContext = createContext<HobbyoStore | null>(null)

export function useHobbyo() {
  const store = useContext(HobbyoContext)
  if (!store) throw new Error('HobbyoProvider is required')
  return store
}
