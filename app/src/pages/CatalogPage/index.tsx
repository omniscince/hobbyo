import { Link, useSearchParams } from 'react-router-dom'
import { hobbies, interests } from '../../api/hobbyoMock'
import { search } from '../../assets/icons'
import HobbyCard from '../../components/HobbyCard'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

export default function CatalogPage({ favorites = false }: { favorites?: boolean }) {
  const { state } = useHobbyo()
  const [params, setParams] = useSearchParams()
  const query = favorites ? '' : (params.get('q') ?? '')
  const selected = favorites ? '' : (params.get('category') ?? '')
  const term = query.trim().toLocaleLowerCase('ru')
  const catalog = hobbies.filter((hobby) => {
    if (favorites) return state.favoriteIds.includes(hobby.id)
    const text = (hobby.title + ' ' + hobby.subtitle).toLocaleLowerCase('ru')
    return (!selected || hobby.category === selected) && text.includes(term)
  })
  const availableFilters = interests.filter(({ id }) => hobbies.some((hobby) => hobby.category === id))

  function changeFilter(key: string, value: string) {
    setParams((current) => {
      const next = new URLSearchParams(current)
      if (value) next.set(key, value)
      else next.delete(key)
      return next
    }, { replace: true })
  }

  return (
    <section className="catalog-page">
      <h1>{favorites ? 'Избранное' : 'Каталог хобби'}</h1>
      {!favorites && (
        <>
          <label className="catalog-page__search">
            <img src={search} alt="" />
            <input
              type="search"
              aria-label="Найти хобби"
              placeholder="Найти хобби"
              autoFocus={params.get('search') === '1'}
              value={query}
              onChange={(event) => changeFilter('q', event.target.value)}
            />
          </label>
          <div className="catalog-page__filters" aria-label="Категории хобби">
            <button type="button" aria-pressed={!selected} onClick={() => changeFilter('category', '')}>Все</button>
            {availableFilters.map(({ id, title }) => (
              <button key={id} type="button" aria-pressed={id === selected} onClick={() => changeFilter('category', id === selected ? '' : id)}>
                {title}
              </button>
            ))}
          </div>
        </>
      )}
      {catalog.length ? (
        <ul className="catalog-page__grid">
          {catalog.map((hobby) => <li key={hobby.id}><HobbyCard hobby={hobby} /></li>)}
        </ul>
      ) : (
        <div className="catalog-page__empty" role="status">
          <p>{favorites ? 'Здесь появятся любимые хобби.' : 'Подходящих хобби пока нет.'}</p>
          {favorites && <Link to={paths.catalog}>Открыть каталог</Link>}
        </div>
      )}
    </section>
  )
}
