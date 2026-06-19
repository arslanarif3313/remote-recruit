import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import NewApplicationsPage from './pages/NewApplicationsPage'
import InvitesMobilePage from './pages/InvitesMobilePage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/applications" element={<NewApplicationsPage />} />
        <Route path="/invites" element={<InvitesMobilePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
