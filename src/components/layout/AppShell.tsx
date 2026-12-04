import type { ReactNode } from 'react'
import { BottomNav } from '@/components/layout/BottomNav'
import { RainBanner } from '@/components/ui/RainBanner'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useTime } from '@/hooks/useTime'
import { formatTaipeiClock, formatTaipeiFull } from '@/lib/time'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { now, isPreview, setPreviewTime } = useTime()

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col border-x border-ink bg-paper text-ink">
      {/* 模擬時間條（當 URL 帶 ?previewTime= 時顯示，Stage 3 會擴充快速切換） */}
      {isPreview ? (
        <div className="flex items-center justify-between gap-2 border-b border-ink bg-alert px-3 py-1.5 text-paper">
          <span className="meta truncate">
            PREVIEW // {formatTaipeiFull(now)} (UTC+8)
          </span>
          <button
            type="button"
            onClick={() => setPreviewTime(null)}
            className="meta shrink-0 border border-paper/60 px-2 py-0.5 text-paper hover:bg-paper hover:text-ink"
          >
            EXIT
          </button>
        </div>
      ) : null}

      {/* 頂部瑞士品牌手冊角落微縮 Metadata Bar */}
      <div className="flex items-center justify-between border-b border-ink bg-ink px-4 py-2 text-paper">
        <span className="meta tracking-wider text-paper">
          {SITE_CONFIG.eventCode} // {SITE_CONFIG.eventName}
        </span>
        <span className="meta text-paper-muted">
          TPE {formatTaipeiClock(now)}
        </span>
      </div>

      {/* 全站雨天備案橫幅（由 src/data/siteConfig.ts 控制） */}
      <RainBanner />

      {/* 頁面主內容（預留底部導覽列高度＋safe-area） */}
      <main
        className="flex-1"
        style={{ paddingBottom: 'calc(68px + env(safe-area-inset-bottom))' }}
      >
        {children}
      </main>

      <BottomNav />
    </div>
  )
}
