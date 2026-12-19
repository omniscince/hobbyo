import { Link, useSearchParams } from 'react-router-dom'
import { defaultPlan, findPlan, formatPrice, hobbiesById, planHobbies, plans } from '../../api/hobbyoMock'
import Button from '../../components/Button'
import NotificationCard from '../../components/NotificationCard'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

export default function PackagePage() {
  const { state } = useHobbyo()
  const [params, setParams] = useSearchParams()
  const plan = findPlan(params.get('plan'))
  const lessons = plan
    ? planHobbies(plan, state.lessonIds)
    : state.lessonIds.flatMap((id) => hobbiesById.get(id) ?? [])

  return (
    <div className="package-page">
      <div className="package-page__banner">
        <NotificationCard linked />
      </div>
      <section className="package-page__panel">
        <header className="package-page__heading">
          <h1>Твой пакет</h1>
          <p>6 пробных уроков в разных хобби</p>
        </header>
        <div className="package-page__selection">
          {lessons.length > 0 ? (
            <ul className="package-page__lessons" data-count={lessons.length} aria-label="Уроки в пакете">
              {lessons.map((hobby) => (
                <li key={hobby.id}>
                  <Link to={paths.hobby(hobby.id)} aria-label={hobby.subtitle} title={hobby.subtitle}>
                    <img src={hobby.image} alt="" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Link className="package-page__add" to={paths.catalog} aria-label="Добавить хобби в пакет">+</Link>
          )}
        </div>
        <fieldset className="package-page__plans">
          <legend className="package-page__label">Тарифы</legend>
          {plans.map((option) => (
            <div className="package-page__option" key={option.id}>
              <input
                id={'plan-' + option.id}
                type="radio"
                name="plan"
                checked={plan?.id === option.id}
                onChange={() => setParams({ plan: option.id }, { replace: true })}
              />
              <label htmlFor={'plan-' + option.id}>
                <strong>{option.title}</strong>
                <span>{option.lessons} уроков</span>
                <b>{formatPrice(option.price)}</b>
              </label>
            </div>
          ))}
        </fieldset>
        <Button className="package-page__pay" to={paths.payments(plan?.id ?? defaultPlan)}>Оплатить пакет</Button>
      </section>
    </div>
  )
}
