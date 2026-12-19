import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { HobbyoContext } from '../../hooks/hobbyoContext'
import type { HobbyoState } from '../../hooks/hobbyoContext'
import './style.css'

const storageKey = 'hobbyo.mock.v1'

const initialState: HobbyoState = {
  onboarded: false,
  interests: [],
  favoriteIds: [],
  lessonIds: [],
  messages: [],
  notificationRead: false,
  name: '',
  cardLastFour: '4821',
  paymentConfirmations: true,
  payments: [],
}

function readState(): HobbyoState {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved ? { ...initialState, ...JSON.parse(saved) } : initialState
  } catch {
    return initialState
  }
}

function toggle(ids: string[], id: string) {
  return ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
}

export default function HobbyoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(readState)

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // Demo interactions still work if storage is unavailable.
    }
  }, [state])

  function update(change: (current: HobbyoState) => Partial<HobbyoState>) {
    setState((current) => ({ ...current, ...change(current) }))
  }

  const store = {
    state,
    update,
    toggleFavorite: (id: string) => update(({ favoriteIds }) => ({ favoriteIds: toggle(favoriteIds, id) })),
    toggleLesson: (id: string) => update(({ lessonIds }) => ({ lessonIds: toggle(lessonIds, id) })),
  }

  return <HobbyoContext.Provider value={store}>{children}</HobbyoContext.Provider>
}
