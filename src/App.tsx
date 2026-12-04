import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { SquadProvider } from '@/context/SquadContext'
import { TimeProvider } from '@/context/TimeContext'
import { LicensePage } from '@/pages/LicensePage'
import { PlaceholderPage } from '@/pages/PlaceholderPage'
import { RulesPage } from '@/pages/RulesPage'
import { SchedulePage } from '@/pages/SchedulePage'

export default function App() {
  return (
    <BrowserRouter>
      <TimeProvider>
        <SquadProvider>
          <AppShell>
            <Routes>
              <Route path="/" element={<LicensePage />} />
              <Route path="/schedule" element={<SchedulePage />} />
              <Route
                path="/trials"
                element={
                  <PlaceholderPage
                    index="03"
                    enTitle="TRIALS"
                    zhTitle="試煉規則與故事"
                    stageLabel="STAGE 3 READY"
                    description="幻影旅團的故事線、攻城規則、第二天小隊 PK 路線與情報碎片將於登入開放後同步上線。"
                  />
                }
              />
              <Route
                path="/map"
                element={
                  <PlaceholderPage
                    index="04"
                    enTitle="MAP"
                    zhTitle="Greed IT Land 地圖"
                    stageLabel="STAGE 3 READY"
                    description="園區可縮放地圖與地點指引正在整備中；出發前可先查閱任務時程與攜帶物品清單。"
                  />
                }
              />
              <Route path="/rules" element={<RulesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AppShell>
        </SquadProvider>
      </TimeProvider>
    </BrowserRouter>
  )
}
