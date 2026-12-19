import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { interests } from '../../api/hobbyoMock'
import gnome from '../../assets/images/hobbyo/gnome-interests.png'
import Button from '../../components/Button'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import type { InterestId } from '../../types/common/hobby'
import './style.css'

export default function InterestsPage() {
  const { state, update } = useHobbyo()
  const [selected, setSelected] = useState(state.interests)
  const [params] = useSearchParams()
  const navigate = useNavigate()

  function toggleInterest(id: InterestId) {
    setSelected((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id])
  }

  function save() {
    update(() => ({ interests: selected, onboarded: true }))
    navigate(params.get('from') === 'assistant' ? paths.assistant : paths.home)
  }

  return (
    <div className="interests-page">
      <section className="interests-page__hero">
        <div className="interests-page__intro">
          <h1>Что тебя<br />интересует?</h1>
          <p>Выбери несколько тем<br />и мы подберем хобби.</p>
        </div>
        <img className="interests-page__gnome" src={gnome} alt="" />
      </section>
      <section className="interests-page__panel" aria-label="Интересы">
        <ul className="interests-page__grid">
          {interests.map(({ id, title, image }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => toggleInterest(id)}
                aria-label={title}
                aria-pressed={selected.includes(id)}
                data-interest={id}
              >
                <img src={image} alt="" />
                <span>{title}</span>
              </button>
            </li>
          ))}
        </ul>
        <Button className="interests-page__submit" onClick={save}>Выбрать <span aria-hidden="true">→</span></Button>
      </section>
    </div>
  )
}
