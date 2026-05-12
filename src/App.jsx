import { useState } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import LoginPage from './pages/LoginPage'
import Header from './components/Header'
import KPISection from './components/KPISection'
import ISOValueChart from './components/ISOValueChart'
import CertificadosPanel from './components/CertificadosPanel'
import LicitacionesRadar from './components/LicitacionesRadar'
import ISOUpsell from './components/ISOUpsell'
import ProfileModal from './components/ProfileModal'
import { kpiData } from './data/mockData'

function Dashboard() {
  const { user, setUser } = useAuth()
  const [profileOpen, setProfileOpen] = useState(false)

  function handleSaveProfile(updated) {
    setUser((prev) => ({ ...prev, ...updated }))
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-main)' }}>
      <Header onEditProfile={() => setProfileOpen(true)} />
      <main className="max-w-[1400px] mx-auto px-6 py-6 space-y-6">
        <KPISection user={user} kpi={kpiData} />
        <div className="grid gap-6" style={{ gridTemplateColumns: '1fr 380px' }}>
          <ISOValueChart user={user} />
          <CertificadosPanel certificados={user.certificados} />
        </div>
        <LicitacionesRadar user={user} />
        <ISOUpsell user={user} />
      </main>
      <footer className="max-w-[1400px] mx-auto px-6 py-4 border-t border-[#E8D0D5] flex justify-between items-center">
        <span className="text-xs text-slate-400">
          ICO-CARE by ICOCERT · Panel privado · {user.razonSocial}
        </span>
        <span className="text-xs text-slate-400">
          Datos simulados para demostración · © 2025 ICOCERT
        </span>
      </footer>
      {profileOpen && (
        <ProfileModal
          user={user}
          onClose={() => setProfileOpen(false)}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  )
}

function AppContent() {
  const { user } = useAuth()
  return user ? <Dashboard /> : <LoginPage />
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  )
}
