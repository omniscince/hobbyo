import type { PlanId } from '../types/common/hobby'

export const paths = {
  start: '/',
  interests: '/interests',
  home: '/home',
  catalog: '/catalog',
  hobby: (id: string) => '/catalog/' + id,
  package: '/package',
  assistant: '/assistant',
  notifications: '/notifications',
  favorites: '/favorites',
  payments: (plan: PlanId) => '/payments?plan=' + plan,
  profile: '/profile',
}
