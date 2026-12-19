import { Link, Navigate, useParams } from 'react-router-dom'
import { hobbiesById } from '../../api/hobbyoMock'
import { back } from '../../assets/icons'
import Button from '../../components/Button'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

export default function HobbyPage() {
  const { hobbyId } = useParams()
  const { state, toggleFavorite, toggleLesson } = useHobbyo()
  const hobby = hobbyId ? hobbiesById.get(hobbyId) : undefined
  if (!hobby) return <Navigate to={paths.catalog} replace />

  const added = state.lessonIds.includes(hobby.id)
  const favorite = state.favoriteIds.includes(hobby.id)

  return (
    <article className="hobby-page">
      <Link className="hobby-page__back" to={paths.catalog}><img src={back} alt="" />Каталог хобби</Link>
      <img className="hobby-page__photo" src={hobby.image} alt="" />
      <h1>{hobby.title}</h1>
      <p>{hobby.subtitle}</p>
      <Button variant={added ? 'secondary' : 'primary'} aria-pressed={added} onClick={() => toggleLesson(hobby.id)}>
        {added ? 'Убрать из пакета' : 'Добавить в пакет'}
      </Button>
      <Button variant="secondary" aria-pressed={favorite} onClick={() => toggleFavorite(hobby.id)}>
        {favorite ? 'Убрать из избранного' : 'В избранное'}
      </Button>
    </article>
  )
}
