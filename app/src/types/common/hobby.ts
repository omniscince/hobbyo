export type InterestId = 'drawing' | 'sport' | 'knitting' | 'yoga' | 'cooking' |
  'photography' | 'dance' | 'music' | 'chess'

export type Hobby = {
  id: string
  category: InterestId | 'crafts' | 'gardening'
  title: string
  subtitle: string
  image: string
}

export type PlanId = 'basic' | 'optimal' | 'maximum'

export type Plan = {
  id: PlanId
  title: string
  lessons: number
  price: number
  suggestions: readonly string[]
}

export type AssistantMessage = {
  id: string
  question: string
  attachment?: string
  answer: string
}

export type Payment = {
  id: string
  title: string
  amount: number
  date: string
}
