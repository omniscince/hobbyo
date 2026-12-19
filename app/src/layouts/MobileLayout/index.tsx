import { useLayoutEffect, useRef } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import logo from '../../assets/images/hobbyo/logo.png'
import { assistant, bell, heart, home, packageIcon, profile, search } from '../../assets/icons'
import { useHobbyo } from '../../hooks/hobbyoContext'
import { paths } from '../../router/paths'
import './style.css'

const navigation = [
  { path: paths.home, icon: home, text: 'Главная' },
  { path: paths.package, icon: packageIcon, text: 'Мой пакет' },
  { path: paths.assistant, icon: assistant, text: 'ИИ-ассистент' },
  { path: paths.notifications, icon: bell, text: 'Уведомления' },
  { path: paths.favorites, icon: heart, text: 'Избранное' },
]

export default function MobileLayout() {
  const { pathname } = useLocation()
  const { state } = useHobbyo()
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    main.current?.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mobile-layout">
      <header className="mobile-layout__header">
        <Link className="mobile-layout__brand" to={state.onboarded ? paths.home : paths.start}>
          <img src={logo} alt="Hobbyo" width="118" height="40" />
        </Link>
        <div className="mobile-layout__actions">
          <Link to={paths.catalog + '?search=1'} aria-label="Поиск хобби"><img src={search} alt="" /></Link>
          <Link to={paths.profile} aria-label="Профиль"><img src={profile} alt="" /></Link>
        </div>
      </header>
      <main className="mobile-layout__main" ref={main}>
        <Outlet />
      </main>
      <nav className="mobile-layout__nav" aria-label="Основная навигация">
        {navigation.map(({ path, icon, text }) => (
          <NavLink
            end
            key={path}
            className="mobile-layout__nav-link"
            to={path}
          >
            <span className="mobile-layout__nav-icon"><img src={icon} alt="" /></span>
            <span>{text}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
