import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { BlinkCaret } from '@/components/ui/BlinkCaret'
import { AppShell } from '@/components/layout/AppShell'
import { AuthProvider } from '@/context/AuthContext'
import { SquadProvider } from '@/context/SquadContext'
import { TimeProvider } from '@/context/TimeContext'
import { LicensePage } from '@/pages/LicensePage'
import { LoginPage } from '@/pages/LoginPage'
import { PrivacyPage } from '@/pages/PrivacyPage'
import { RulesPage } from '@/pages/RulesPage'
import { SchedulePage } from '@/pages/SchedulePage'
import { TrialsPage } from '@/pages/TrialsPage'

// 地圖頁含 react-zoom-pan-pinch，拆成獨立 chunk，不拖慢首頁與登入頁
const MapPage = lazy(() => import('@/pages/MapPage').then((m) => ({ default: m.MapPage })))

function MapLoading() {
  return (
    <div className="flex min-h-[60dvh] items-center justify-center px-4">
      <span className="meta text-ink-muted" role="status">
        LOADING MAP
        <BlinkCaret />
      </span>
    </div>
  )
}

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
                <Route path="/privacy" element={<PrivacyPage />} />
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
                      <Suspense fallback={<MapLoading />}>
                        <MapPage />
                      </Suspense>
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
