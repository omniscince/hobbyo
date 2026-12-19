import { Navigate, Route, Routes } from 'react-router-dom'
import { useHobbyo } from '../hooks/hobbyoContext'
import MobileLayout from '../layouts/MobileLayout'
import AssistantPage from '../pages/AssistantPage'
import CatalogPage from '../pages/CatalogPage'
import HobbyPage from '../pages/HobbyPage'
import HomePage from '../pages/HomePage'
import InterestsPage from '../pages/InterestsPage'
import NotificationsPage from '../pages/NotificationsPage'
import PackagePage from '../pages/PackagePage'
import PaymentsPage from '../pages/PaymentsPage'
import ProfilePage from '../pages/ProfilePage'
import { paths } from './paths'

export default function AppRouter() {
  const { state } = useHobbyo()

  return (
    <Routes>
      <Route element={<MobileLayout />}>
        <Route index element={state.onboarded ? <Navigate to={paths.home} replace /> : <InterestsPage />} />
        <Route path={paths.interests} element={<InterestsPage />} />
        <Route path={paths.home} element={<HomePage />} />
        <Route path={paths.catalog} element={<CatalogPage />} />
        <Route path={paths.hobby(':hobbyId')} element={<HobbyPage />} />
        <Route path={paths.package} element={<PackagePage />} />
        <Route path={paths.assistant} element={<AssistantPage />} />
        <Route path={paths.notifications} element={<NotificationsPage />} />
        <Route path={paths.favorites} element={<CatalogPage favorites />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path={paths.profile} element={<ProfilePage />} />
        <Route path="*" element={<Navigate to={paths.start} replace />} />
      </Route>
    </Routes>
  )
}
