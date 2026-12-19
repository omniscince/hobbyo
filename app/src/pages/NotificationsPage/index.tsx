import Button from '../../components/Button'
import NotificationCard from '../../components/NotificationCard'
import { useHobbyo } from '../../hooks/hobbyoContext'
import './style.css'

export default function NotificationsPage() {
  const { state, update } = useHobbyo()

  return (
    <section className="notifications-page">
      <h1>Уведомления</h1>
      <NotificationCard />
      {state.notificationRead
        ? <p role="status">Уведомление прочитано</p>
        : <Button variant="secondary" onClick={() => update(() => ({ notificationRead: true }))}>Отметить прочитанным</Button>}
    </section>
  )
}
