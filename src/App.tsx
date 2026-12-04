import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { AppShell } from '@/components/layout/AppShell'
import { AuthProvider } from '@/context/AuthContext'
import { SquadProvider } from '@/context/SquadContext'
import { TimeProvider } from '@/context/TimeContext'
import { LicensePage } from '@/pages/LicensePage'
import { LoginPage } from '@/pages/LoginPage'
import { MapPage } from '@/pages/MapPage'
import { RulesPage } from '@/pages/RulesPage'
import { SchedulePage } from '@/pages/SchedulePage'
import { TrialsPage } from '@/pages/TrialsPage'

export default function App() {
  return (
    <BrowserRouter>
      <TimeProvider>
        <AuthProvider>
          <SquadProvider>
            <AppShell>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route
                  path="/"
                  element={
                    <ProtectedRoute>
                      <LicensePage />
                    </ProtectedRoute>
                  }
                />
                {/* 行程與守則免登入：登入出問題時學員仍查得到最重要的資訊 */}
                <Route path="/schedule" element={<SchedulePage />} />
                <Route path="/rules" element={<RulesPage />} />
                <Route
                  path="/trials"
                  element={
                    <ProtectedRoute>
                      <TrialsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/map"
                  element={
                    <ProtectedRoute>
                      <MapPage />
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AppShell>
          </SquadProvider>
        </AuthProvider>
      </TimeProvider>
    </BrowserRouter>
  )
}
