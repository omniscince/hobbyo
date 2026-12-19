import { useState } from 'react'
import type { FormEvent } from 'react'
import { mockAnswer } from '../../api/hobbyoMock'
import gnome from '../../assets/images/hobbyo/gnome-assistant.png'
import Button from '../../components/Button'
import Modal from '../../components/Modal'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

export default function AssistantPage() {
  const { state, update } = useHobbyo()
  const [asking, setAsking] = useState(false)
  const [skipped, setSkipped] = useState(false)
  const [question, setQuestion] = useState('')
  const [attachment, setAttachment] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = question.trim()
    if (!prompt && !attachment) return
    const message = {
      id: crypto.randomUUID(),
      question: prompt,
      attachment: attachment || undefined,
      answer: mockAnswer(prompt, state.interests, Boolean(attachment)),
    }
    update(({ messages }) => ({ messages: [...messages, message] }))
    setQuestion('')
    setAttachment('')
    setAsking(false)
  }

  return (
    <div className="assistant-page">
      <section className="assistant-page__hero">
        <h1>ИИ-ассистент</h1>
        <img className="assistant-page__gnome" src={gnome} alt="" />
        <p className="assistant-page__bubble">
          Привет!<br />Задай мне любой вопрос и я с удовольствием тебе отвечу
        </p>
      </section>
      <section className="assistant-page__panel" aria-label="Вопросы ассистенту">
        {state.messages.length > 0 && (
          <ol className="assistant-page__messages" aria-label="Переписка" aria-live="polite">
            {state.messages.map((message) => (
              <li key={message.id}>
                <p className="assistant-page__question">{message.question || 'Вложение'}</p>
                {message.attachment && <p className="assistant-page__attachment">{message.attachment}</p>}
                <p className="assistant-page__answer">{message.answer}</p>
              </li>
            ))}
          </ol>
        )}
        <button className="assistant-page__ask" type="button" onClick={() => setAsking(true)}>
          <strong>Задать вопрос</strong>
          <span>Загрузить PDF, фото или скриншот</span>
        </button>
        {!skipped && (
          <>
            <div className="assistant-page__divider">или</div>
            <Button className="assistant-page__filter" to={paths.interests + '?from=assistant'}>Настроить фильтры</Button>
            <Button className="assistant-page__later" variant="secondary" onClick={() => setSkipped(true)}>Настроить позже</Button>
          </>
        )}
      </section>
      {asking && (
        <Modal title="Задать вопрос" onClose={() => setAsking(false)}>
          <form onSubmit={submit}>
            <label>
              Вопрос
              <textarea rows={3} value={question} onChange={(event) => setQuestion(event.target.value)} />
            </label>
            <label>
              Загрузить PDF, фото или скриншот
              <input type="file" accept="image/*,.pdf" onChange={(event) => setAttachment(event.target.files?.[0]?.name ?? '')} />
            </label>
            {attachment && <p className="assistant-page__attachment">{attachment}</p>}
            <Button type="submit" disabled={!question.trim() && !attachment}>Отправить</Button>
          </form>
        </Modal>
      )}
    </div>
  )
}
