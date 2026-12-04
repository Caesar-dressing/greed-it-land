import { KeepScale } from 'react-zoom-pan-pinch'
import { LiveDot } from '@/components/ui/LiveDot'
import { PARK_LOCATIONS } from '@/data/locations'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useSquad } from '@/hooks/useSquad'
import { useTime } from '@/hooks/useTime'
import { getSquadStationFocus } from '@/lib/pkSchedule'

const STATIONS = PARK_LOCATIONS.filter((location) => location.category === 'station')

/**
 * 編號框相對於實際位置的偏移（螢幕 px，不隨縮放改變）。
 * 第一關、第二關、第六關（大本營）三點相距很近，用引線把編號框錯開。
 */
const LABEL_OFFSET: Readonly<Record<number, { dx: number; dy: number }>> = {
  1: { dx: 8, dy: -30 },
  2: { dx: 22, dy: 20 },
  3: { dx: 0, dy: -24 },
  4: { dx: 0, dy: -24 },
  5: { dx: 0, dy: -24 },
  6: { dx: 26, dy: -16 },
}

type MarkerState = 'live' | 'next' | 'idle'

const LABEL_TONE: Readonly<Record<MarkerState, string>> = {
  live: 'border-paper bg-alert text-paper',
  next: 'border-ink bg-paper text-ink',
  idle: 'border-paper bg-ink text-paper',
}

/**
 * 地圖上的小隊 PK 關卡標記：12/6 09:00 前完全不渲染（第一天副線要靠照片找關卡）。
 * 標記大小用 KeepScale 固定，放大地圖時只拉開距離、不放大標記。
 * 地點文字由下方「關卡位置」清單提供，因此這層對輔助科技隱藏。
 */
export function StationMarkers() {
  const { now, isUnlocked } = useTime()
  const { squadId } = useSquad()

  if (!isUnlocked(SITE_CONFIG.unlockTimes.day2StationsAndPk)) return null

  const focus = getSquadStationFocus(now, squadId)

  return (
    <div className="pointer-events-none absolute inset-0 animate-print" aria-hidden="true">
      {STATIONS.map((location) => {
        const position = location.mapPosition
        const no = location.stationNumber
        if (!position || !no) return null
        const offset = LABEL_OFFSET[no] ?? { dx: 0, dy: -24 }
        const state: MarkerState = focus.live === no ? 'live' : focus.next === no ? 'next' : 'idle'

        return (
          <div key={location.id} className="absolute" style={{ left: `${position.x}%`, top: `${position.y}%` }}>
            <KeepScale className="absolute top-0 left-0 h-0 w-0">
              <svg className="absolute top-0 left-0 overflow-visible" width="1" height="1">
                <line x1="0" y1="0" x2={offset.dx} y2={offset.dy} stroke="#141414" strokeWidth="1.5" />
              </svg>
              <span className="absolute top-0 left-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 border border-paper bg-ink" />
              <span
                className={`absolute flex h-5 min-w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1 border px-1 font-display text-xs leading-none font-bold tabular-nums ${LABEL_TONE[state]}`}
                style={{ left: offset.dx, top: offset.dy }}
              >
                {state === 'live' ? <LiveDot /> : null}
                {String(no).padStart(2, '0')}
              </span>
            </KeepScale>
          </div>
        )
      })}
    </div>
  )
}
