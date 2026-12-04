import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { AppShell } from '@/components/layout/AppShell'
import { AuthProvider } from '@/context/AuthContext'
import { SquadProvider } from '@/context/SquadContext'
import { TimeProvider } from '@/context/TimeContext'
import { LicensePage } from '@/pages/LicensePage'
import { LoginPage } from '@/pages/LoginPage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { RulesPage } from '@/pages/RulesPage'
import { SchedulePage } from '@/pages/SchedulePage'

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
                      <PlaceholderPage
                        index="03"
                        enTitle="TRIALS"
                        zhTitle="試煉規則與故事"
                        stageLabel="STAGE 3 READY"
                        description="幻影旅團的故事線、攻城規則、第二天小隊 PK 路線與情報碎片將於登入開放後同步上線。"
                      />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/map"
                  element={
                    <ProtectedRoute>
                      <PlaceholderPage
                        index="04"
                        enTitle="MAP"
                        zhTitle="Greed IT Land 地圖"
                        stageLabel="STAGE 3 READY"
                        description="園區可縮放地圖與地點指引正在整備中；出發前可先查閱任務時程與攜帶物品清單。"
                      />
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
