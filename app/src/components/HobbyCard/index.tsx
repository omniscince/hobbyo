import { Link } from 'react-router-dom'
import { heartLight } from '../../assets/icons'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import type { Hobby } from '../../types/common/hobby'
import './style.css'

export default function HobbyCard({ hobby }: { hobby: Hobby }) {
  const { state, toggleFavorite } = useHobbyo()
  const favorite = state.favoriteIds.includes(hobby.id)

  return (
    <article className="hobby-card">
      <Link className="hobby-card__link" to={paths.hobby(hobby.id)}>
        <img className="hobby-card__photo" src={hobby.image} alt="" />
        <div className="hobby-card__copy">
          <h3>{hobby.title}</h3>
          <p>{hobby.subtitle}</p>
        </div>
      </Link>
      <button
        className="hobby-card__favorite"
        type="button"
        aria-pressed={favorite}
        aria-label={'Избранное: ' + hobby.subtitle}
        onClick={() => toggleFavorite(hobby.id)}
      >
        {favorite ? <span aria-hidden="true">♥</span> : <img src={heartLight} alt="" />}
      </button>
    </article>
  )
}
