import type { Hobby, InterestId, Plan, PlanId } from '../types/common/hobby'
import artDrawing from '../assets/images/hobbyo/interest-drawing.png'
import artSport from '../assets/images/hobbyo/interest-sport.png'
import artKnitting from '../assets/images/hobbyo/interest-knitting.png'
import artYoga from '../assets/images/hobbyo/interest-yoga.png'
import artCooking from '../assets/images/hobbyo/interest-cooking.png'
import artPhotograph from '../assets/images/hobbyo/interest-photography.png'
import artDance from '../assets/images/hobbyo/interest-dance.png'
import artMusic from '../assets/images/hobbyo/interest-music.png'
import artChess from '../assets/images/hobbyo/interest-chess.png'
import watercolor from '../assets/images/hobbyo/watercolor.jpg'
import baking from '../assets/images/hobbyo/baking.jpg'
import pottery from '../assets/images/hobbyo/pottery.jpg'
import potteryWorkshop from '../assets/images/hobbyo/pottery2.jpg'
import guitar from '../assets/images/hobbyo/guitar.jpg'
import fitness from '../assets/images/hobbyo/fitness.jpg'
import camera from '../assets/images/hobbyo/camera.jpg'
import paint from '../assets/images/hobbyo/paint.jpg'
import garden from '../assets/images/hobbyo/garden.jpg'
import clay from '../assets/images/hobbyo/clay.jpg'
import crochet from '../assets/images/hobbyo/crochet.jpg'
import craft from '../assets/images/hobbyo/craft.jpg'

export const interests: readonly { id: InterestId; title: string; image: string }[] = [
  { id: 'drawing', title: 'Рисование', image: artDrawing },
  { id: 'sport', title: 'Спорт', image: artSport },
  { id: 'knitting', title: 'Вязание', image: artKnitting },
  { id: 'yoga', title: 'Йога', image: artYoga },
  { id: 'cooking', title: 'Кулинария', image: artCooking },
  { id: 'photography', title: 'Фотография', image: artPhotograph },
  { id: 'dance', title: 'Танцы', image: artDance },
  { id: 'music', title: 'Музыка', image: artMusic },
  { id: 'chess', title: 'Шахматы', image: artChess },
]

export const hobbies: readonly Hobby[] = [
  { id: 'watercolor', category: 'drawing', title: 'Рисование', subtitle: 'Акварель для начинающих', image: watercolor },
  { id: 'baking', category: 'cooking', title: 'Кулинария', subtitle: 'Выпечка для чайников', image: baking },
  { id: 'pottery', category: 'crafts', title: 'Керамика', subtitle: 'Выпечка для чайников', image: pottery },
  { id: 'pottery-workshop', category: 'crafts', title: 'Гончарное дело', subtitle: 'Первое занятие за кругом', image: potteryWorkshop },
  { id: 'guitar', category: 'music', title: 'Гитара', subtitle: 'Первые аккорды', image: guitar },
  { id: 'fitness', category: 'sport', title: 'Тренировка', subtitle: 'Основы силовых упражнений', image: fitness },
  { id: 'camera', category: 'photography', title: 'Фотография', subtitle: 'Первые кадры', image: camera },
  { id: 'paint', category: 'drawing', title: 'Иллюстрация', subtitle: 'Как работать с цветом', image: paint },
  { id: 'garden', category: 'gardening', title: 'Садоводство', subtitle: 'Зелень на подоконнике', image: garden },
  { id: 'clay', category: 'crafts', title: 'Лепка', subtitle: 'Изделия из глины', image: clay },
  { id: 'crochet', category: 'knitting', title: 'Вязание', subtitle: 'Основы вязания крючком', image: crochet },
  { id: 'craft', category: 'crafts', title: 'Рукоделие', subtitle: 'Пробное занятие', image: craft },
  { id: 'yoga', category: 'yoga', title: 'Йога', subtitle: 'Йога для начинающих', image: artYoga },
  { id: 'dance', category: 'dance', title: 'Танцы', subtitle: 'Первые танцевальные шаги', image: artDance },
  { id: 'chess', category: 'chess', title: 'Шахматы', subtitle: 'Знакомство с шахматами', image: artChess },
]

export const hobbiesById = new Map(hobbies.map((hobby) => [hobby.id, hobby]))

const sixLessons = ['pottery-workshop', 'guitar', 'fitness', 'camera', 'paint', 'garden']

export const plans: readonly Plan[] = [
  { id: 'basic', title: 'Базовый', lessons: 3, price: 500, suggestions: ['guitar', 'fitness', 'camera'] },
  { id: 'optimal', title: 'Оптимальный', lessons: 6, price: 800, suggestions: sixLessons },
  { id: 'maximum', title: 'Максимум', lessons: 9, price: 1100, suggestions: [...sixLessons, 'clay', 'crochet', 'craft'] },
]

export function findPlan(id: string | null | undefined) {
  return plans.find((plan) => plan.id === id)
}

export function planHobbies(plan: Plan, selectedIds: readonly string[]) {
  return [...new Set([...selectedIds, ...plan.suggestions])]
    .flatMap((id) => hobbiesById.get(id) ?? [])
    .slice(0, plan.lessons)
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
    useGrouping: false,
  }).format(amount)
}

export function lessonCount(count: number) {
  return count + (count === 1 ? ' урок' : count >= 2 && count <= 4 ? ' урока' : ' уроков')
}

export const movieNotification = {
  title: 'Hobbyo',
  firstLine: 'Кино вечер с ужином',
  secondLine: 'уже сегодня в 19:00 в “Zerno”!',
}

export function mockAnswer(question: string, selected: readonly InterestId[], hasAttachment: boolean) {
  const normalized = question.toLocaleLowerCase('ru')
  const match = hobbies.find((hobby) => normalized.includes(hobby.title.slice(0, 5).toLocaleLowerCase('ru')))
    ?? hobbies.find((hobby) => selected.some((interest) => interest === hobby.category))
  const prefix = hasAttachment ? 'Вложение добавлено к вопросу. ' : ''
  return prefix + (match
    ? 'Попробуй занятие «' + match.subtitle + '» в разделе «' + match.title + '». Его можно добавить в свой пакет через каталог.'
    : 'Советую начать с пробного урока. Выбери направление в каталоге или настрой интересы, чтобы я мог предложить занятие.')
}

export const defaultPlan: PlanId = 'basic'
