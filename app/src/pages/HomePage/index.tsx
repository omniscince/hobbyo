import { Link } from 'react-router-dom'
import { defaultPlan, findPlan, formatPrice, hobbies, lessonCount } from '../../api/hobbyoMock'
import { arrow, back, packageIcon } from '../../assets/icons'
import gnome from '../../assets/images/hobbyo/gnome-home.png'
import previewPottery from '../../assets/images/hobbyo/preview-pottery.jpg'
import previewFitness from '../../assets/images/hobbyo/preview-fitness.jpg'
import previewPhoto from '../../assets/images/hobbyo/preview-photo.jpg'
import HobbyCard from '../../components/HobbyCard'
import Button from '../../components/Button'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

const previews = [previewPottery, previewFitness, previewPhoto]

export default function HomePage() {
  const { state } = useHobbyo()
  const recommended = hobbies.filter((hobby) => state.interests.some((id) => id === hobby.category))
  const visible = recommended.length ? [...new Set([...recommended, ...hobbies])].slice(0, 6) : hobbies.slice(0, 3)
  const selectedLessons = state.lessonIds.length

  return (
    <div className="home-page">
      <section className="home-page__hero">
        <Link className="home-page__back" to={paths.interests} aria-label="Вернуться к выбору интересов">
          <img src={back} alt="" />
        </Link>
        <h1>Привет!</h1>
        <p>Выбирай хобби<br />и добавляй в свой пакет</p>
        <img className="home-page__gnome" src={gnome} alt="" />
      </section>
      <section className="home-page__panel" aria-labelledby="home-catalog">
        <div className="home-page__section-heading">
          <h2 id="home-catalog">Каталог хобби</h2>
          <Link to={paths.catalog}>Все <img src={arrow} alt="" /></Link>
        </div>
        <ul className="home-page__carousel" aria-label="Хобби">
          {visible.map((hobby) => <li key={hobby.id}><HobbyCard hobby={hobby} /></li>)}
        </ul>
        <section className="home-page__package" aria-labelledby="home-package">
          <div className="home-page__section-heading">
            <h2 id="home-package">Твой пакет <img src={packageIcon} alt="" /></h2>
            <Link to={paths.package}>Посмотреть все <img src={arrow} alt="" /></Link>
          </div>
          <div className="home-page__summary">
            <div className="home-page__previews" aria-hidden="true">
              {previews.map((src) => <img src={src} alt="" key={src} />)}
              <span>+3</span>
            </div>
            <p><strong>{selectedLessons ? lessonCount(selectedLessons) : '6 Уроков'}</strong>{formatPrice(findPlan(defaultPlan)?.price ?? 500)}</p>
            <Button className="home-page__pay" to={paths.payments(defaultPlan)}>Оплатить</Button>
          </div>
        </section>
      </section>
    </div>
  )
}
