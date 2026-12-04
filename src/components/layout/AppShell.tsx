import type { ReactNode } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { BottomNav } from '@/components/layout/BottomNav'
import { PreviewTimeBanner } from '@/components/layout/PreviewTimeBanner'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { RainBanner } from '@/components/ui/RainBanner'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useTime } from '@/hooks/useTime'
import { formatTaipeiClock } from '@/lib/time'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { now } = useTime()
  const { pathname } = useLocation()

  // 切換分頁時回到頂端，避免停在上一頁的捲動位置
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col border-x border-ink bg-paper text-ink">
      {/* ?previewTime= 模擬時間條（僅模擬模式顯示） */}
      <PreviewTimeBanner />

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
        {/* 路由切換：以路徑為 key 重新掛載，觸發 6px 上浮淡入 */}
        <div key={pathname} className="animate-rise">
          {children}
        </div>
        <SiteFooter />
      </main>

      <BottomNav />
    </div>
  )
}
