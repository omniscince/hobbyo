import { useState } from 'react'
import type { FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { defaultPlan, findPlan, formatPrice, plans } from '../../api/hobbyoMock'
import gnome from '../../assets/images/hobbyo/gnome-payment.png'
import cardArtwork from '../../assets/images/hobbyo/payment-card.png'
import addIcon from '../../assets/images/hobbyo/payment-add.png'
import transferIcon from '../../assets/images/hobbyo/payment-transfer.png'
import historyIcon from '../../assets/images/hobbyo/payment-history.png'
import settingsIcon from '../../assets/images/hobbyo/payment-settings.png'
import purchaseIcon from '../../assets/images/hobbyo/payment-purchase.png'
import Button from '../../components/Button'
import Modal from '../../components/Modal'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

const actions = [
  { id: 'card', title: 'Добавить карту', icon: addIcon },
  { id: 'transfer', title: 'Перевести', icon: transferIcon },
  { id: 'history', title: 'История платежей', icon: historyIcon },
  { id: 'settings', title: 'Настройки', icon: settingsIcon },
] as const

type PaymentAction = typeof actions[number]['id'] | 'pay' | 'card-options'

export default function PaymentsPage() {
  const { state, update } = useHobbyo()
  const [params] = useSearchParams()
  const plan = findPlan(params.get('plan') ?? defaultPlan) ?? plans[0]
  const [action, setAction] = useState<PaymentAction | null>(null)
  const [cardDigits, setCardDigits] = useState('')
  const [notice, setNotice] = useState('')
  const [paid, setPaid] = useState(false)

  function addPayment(title: string, amount: number) {
    const payment = { id: crypto.randomUUID(), title, amount, date: new Date().toISOString() }
    update(({ payments }) => ({ payments: [payment, ...payments] }))
  }

  function pay() {
    if (!state.cardLastFour) {
      open('card')
      return
    }
    if (paid) return
    addPayment('Пакет «' + plan.title + '»', plan.price)
    setPaid(true)
    setNotice('Пакет оплачен')
    setAction(null)
  }

  function open(next: PaymentAction) {
    setCardDigits('')
    setAction(next)
  }

  function saveCard(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (cardDigits.length !== 4) return
    update(() => ({ cardLastFour: cardDigits }))
    setNotice('Демо-карта привязана')
    setAction(null)
  }

  function transfer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!state.cardLastFour) {
      open('card')
      return
    }
    const data = new FormData(event.currentTarget)
    const recipient = String(data.get('recipient') ?? '').trim()
    const amount = Number(data.get('amount'))
    if (!recipient || !Number.isFinite(amount) || amount < 1 || amount > 100000) return
    addPayment('Перевод · ' + recipient, amount)
    setNotice('Демо-перевод выполнен')
    setAction(null)
  }

  function removeCard() {
    update(() => ({ cardLastFour: '' }))
    setNotice('Демо-карта отвязана')
    setAction(null)
  }

  function startPayment() {
    if (!state.cardLastFour) open('card')
    else if (state.paymentConfirmations) open('pay')
    else pay()
  }

  const title = actions.find((item) => item.id === action)?.title
    ?? (action === 'pay' ? 'Оплатить покупку' : 'Привязанная карта')

  return (
    <div className="payments-page">
      <section className="payments-page__hero">
        <h1>Платежная система</h1>
        <img className="payments-page__gnome" src={gnome} alt="" />
        <p className="payments-page__bubble">Управляй своими картами, оплатами и переводами в одном месте!</p>
      </section>
      <section className="payments-page__wallet" aria-labelledby="wallet-title">
        <header className="payments-page__wallet-header">
          <h2 id="wallet-title">Привязанная карта</h2>
          <button type="button" onClick={() => open('card-options')} aria-label="Управление картой">•••</button>
        </header>
        {state.cardLastFour ? (
          <figure className="payments-page__card" aria-label={'Демо-карта Visa, последние цифры ' + state.cardLastFour}>
            <img src={cardArtwork} alt="" />
            {state.cardLastFour !== '4821' && <span>{state.cardLastFour}</span>}
          </figure>
        ) : <p className="payments-page__empty">Привяжи демо-карту, чтобы оплатить пакет.</p>}
        <ul className="payments-page__actions">
          {actions.map((item) => (
            <li key={item.id}>
              <button type="button" onClick={() => open(item.id)}>
                <img src={item.icon} alt="" />
                <span>{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="payments-page__checkout">
        <Button onClick={startPayment} disabled={paid}><img src={purchaseIcon} alt="" />Оплатить покупку</Button>
        {notice && <p role="status">{notice}</p>}
        {paid && <Button variant="secondary" to={paths.package + '?plan=' + plan.id}>К пакету</Button>}
      </div>
      {action && (
        <Modal title={title} onClose={() => setAction(null)}>
          {action === 'card' && (
            <form onSubmit={saveCard}>
              <label>Последние четыре цифры демо-карты
                <input
                  inputMode="numeric"
                  value={cardDigits}
                  onChange={(event) => setCardDigits(event.target.value.replace(/\D/g, '').slice(0, 4))}
                  maxLength={4}
                  pattern="[0-9]{4}"
                  placeholder="4821"
                  required
                />
              </label>
              <Button type="submit" disabled={cardDigits.length !== 4}>Привязать</Button>
            </form>
          )}
          {action === 'transfer' && (
            <form onSubmit={transfer}>
              <label>Получатель<input name="recipient" maxLength={64} required /></label>
              <label>Сумма в рублях<input name="amount" type="number" min="1" max="100000" step="1" required /></label>
              <Button type="submit">Демо-перевод</Button>
            </form>
          )}
          {action === 'history' && (
            state.payments.length ? (
              <ul className="payments-page__history">
                {state.payments.map((payment) => (
                  <li key={payment.id}>
                    <span>{payment.title}<time dateTime={payment.date}>{new Date(payment.date).toLocaleDateString('ru-RU')}</time></span>
                    <strong>{formatPrice(payment.amount)}</strong>
                  </li>
                ))}
              </ul>
            ) : <p>История платежей пока пуста.</p>
          )}
          {action === 'settings' && (
            <label className="payments-page__setting">
              <input
                type="checkbox"
                checked={state.paymentConfirmations}
                onChange={(event) => update(() => ({ paymentConfirmations: event.target.checked }))}
              />
              Подтверждать демо-покупки
            </label>
          )}
          {action === 'card-options' && (
            <>
              <Button onClick={() => open('card')}>{state.cardLastFour ? 'Заменить карту' : 'Добавить карту'}</Button>
              {state.cardLastFour && <Button variant="secondary" onClick={removeCard}>Отвязать карту</Button>}
            </>
          )}
          {action === 'pay' && (
            <>
              <p>Пакет «{plan.title}» · {formatPrice(plan.price)}</p>
              <p>Демо-карта Visa •••• {state.cardLastFour}</p>
              <Button onClick={pay}>Подтвердить</Button>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
