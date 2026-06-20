import { Routes, Route } from 'react-router-dom'
import { MarketingSite } from './MarketingSite'
import { SignIn } from './dashboard/SignIn'
import { DashboardLayout } from './dashboard/DashboardLayout'
import { AppointmentsView } from './dashboard/AppointmentsView'
import { ClientsView } from './dashboard/ClientsView'
import { ClientProfile } from './dashboard/ClientProfile'
import { NewClient } from './dashboard/NewClient'
import { SiteEditorView } from './dashboard/SiteEditorView'

function App() {
  return (
    <Routes>
      <Route path="/" element={<MarketingSite />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<AppointmentsView />} />
        <Route path="clients" element={<ClientsView />} />
        <Route path="clients/new" element={<NewClient />} />
        <Route path="clients/:id" element={<ClientProfile />} />
        <Route path="site" element={<SiteEditorView />} />
      </Route>
    </Routes>
  )
}

export default App
