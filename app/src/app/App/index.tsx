import { BrowserRouter } from 'react-router-dom'
import HobbyoProvider from '../../components/HobbyoProvider'
import AppRouter from '../../router'
import './style.css'

export default function App() {
  return (
    <div className="app">
      <HobbyoProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </HobbyoProvider>
    </div>
  )
}
