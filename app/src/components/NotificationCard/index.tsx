import { Link } from 'react-router-dom'
import { movieNotification } from '../../api/hobbyoMock'
import gnome from '../../assets/images/hobbyo/gnome-notification.png'
import { paths } from '../../router/paths'
import './style.css'

export default function NotificationCard({ linked = false }: { linked?: boolean }) {
  const contents = (
    <>
      <span className="notification-card__photo"><img src={gnome} alt="" /></span>
      <span className="notification-card__copy">
        <strong>{movieNotification.title}</strong>
        <span>{movieNotification.firstLine}<br />{movieNotification.secondLine}</span>
      </span>
    </>
  )

  return linked
    ? <Link className="notification-card" to={paths.notifications}>{contents}</Link>
    : <article className="notification-card">{contents}</article>
}
