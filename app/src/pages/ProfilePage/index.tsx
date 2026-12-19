import { useState } from 'react'
import type { FormEvent } from 'react'
import { interests } from '../../api/hobbyoMock'
import Button from '../../components/Button'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

export default function ProfilePage() {
  const { state, update } = useHobbyo()
  const [name, setName] = useState(state.name)
  const [saved, setSaved] = useState(false)
  const selected = interests.filter(({ id }) => state.interests.includes(id))

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = name.trim()
    update(() => ({ name: trimmed }))
    setName(trimmed)
    setSaved(true)
  }

  return (
    <section className="profile-page">
      <h1>Профиль</h1>
      <form onSubmit={save}>
        <label>Имя<input value={name} maxLength={60} onChange={(event) => { setName(event.target.value); setSaved(false) }} /></label>
        <Button type="submit">Сохранить</Button>
        {saved && <p role="status">Профиль сохранён</p>}
      </form>
      <div className="profile-page__interests">
        <h2>Интересы</h2>
        {selected.length > 0 && <p>{selected.map(({ title }) => title).join(', ')}</p>}
        <Button variant="secondary" to={paths.interests}>Выбрать интересы</Button>
      </div>
    </section>
  )
}
