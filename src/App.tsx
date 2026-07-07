import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { I18nProvider } from './i18n/context'
import { Layout } from './components/Layout'
import { HomePage } from './pages/HomePage'
import { AddPage } from './pages/AddPage'
import { RecordsPage } from './pages/RecordsPage'
import { StatsPage } from './pages/StatsPage'
import { SettingsPage } from './pages/SettingsPage'
import { ExpertDetailPage } from './pages/ExpertDetailPage'
import { SportDetailPage } from './pages/SportDetailPage'
import { EventDetailPage } from './pages/EventDetailPage'

export default function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddPage />} />
            <Route path="/records" element={<RecordsPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/expert/:expertName" element={<ExpertDetailPage />} />
            <Route path="/sport/:sportName" element={<SportDetailPage />} />
            <Route path="/event/:matchKey" element={<EventDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </I18nProvider>
  )
}