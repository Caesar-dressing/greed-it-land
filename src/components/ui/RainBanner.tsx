import { CloudRain } from 'lucide-react'
import { SITE_CONFIG } from '@/data/siteConfig'

export function RainBanner() {
  if (!SITE_CONFIG.rainPlanActive) return null

  return (
    <div
      role="alert"
      className="border-b border-ink bg-alert px-4 py-3 text-paper"
    >
      <div className="flex items-start gap-2.5">
        <CloudRain className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="meta font-semibold tracking-wider text-paper">
            RAIN PLAN ACTIVE // {SITE_CONFIG.rainBannerTitle}
          </p>
          <p className="mt-1 text-sm leading-snug text-paper/95">
            {SITE_CONFIG.rainBannerBody}
          </p>
        </div>
      </div>
    </div>
  )
}
