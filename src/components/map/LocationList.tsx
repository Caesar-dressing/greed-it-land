import { MapPin } from 'lucide-react'
import { LiveDot } from '@/components/ui/LiveDot'
import { NoBadge } from '@/components/ui/NoBadge'
import { SealedBlock } from '@/components/ui/SealedBlock'
import { PARK_LOCATIONS } from '@/data/locations'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useSquad } from '@/hooks/useSquad'
import { useTime } from '@/hooks/useTime'
import { getSquadStationFocus } from '@/lib/pkSchedule'

const PUBLIC_LOCATIONS = PARK_LOCATIONS.filter((location) => location.category === 'public')
const STATION_LOCATIONS = PARK_LOCATIONS.filter((location) => location.category === 'station')

export function LocationList() {
  const { now, isUnlocked } = useTime()
  const { squadId } = useSquad()
  const stationsUnlocked = isUnlocked(SITE_CONFIG.unlockTimes.day2StationsAndPk)

  // 只在解鎖後才計算 PK 連動標記
  const { live: liveStation, next: nextStation } = stationsUnlocked
    ? getSquadStationFocus(now, squadId)
    : { live: null, next: null }

  return (
    <div>
      <section className="border-b border-ink bg-paper px-4 py-5">
        <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
          <div>
            <span className="meta text-ink-muted">A // PUBLIC AREAS</span>
            <h2 className="mt-0.5 text-lg font-black">公共區域</h2>
          </div>
          <span className="meta text-ink-muted">{PUBLIC_LOCATIONS.length} SPOTS</span>
        </div>
        <ul className="divide-y divide-ink/25 border border-ink">
          {PUBLIC_LOCATIONS.map((location) => (
            <li key={location.id} className="px-3 py-2.5">
              <p className="flex items-center gap-1.5 text-base font-bold">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                {location.name}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink">
                {stationsUnlocked ? (location.day2Usage ?? location.day1Usage) : location.day1Usage}
              </p>
              {location.note ? <p className="mt-0.5 text-xs text-ink-muted">{location.note}</p> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="border-b border-ink bg-stone px-4 py-5">
        <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
          <div>
            <span className="meta text-ink">B // STATIONS</span>
            <h2 className="mt-0.5 text-lg font-black">關卡位置</h2>
          </div>
          <span className="meta text-ink">12.06 09:00</span>
        </div>
        {stationsUnlocked ? (
          <>
            <p className="mb-2 text-sm font-medium text-ink">
              上方地圖的 01～06 方框即各關位置{squadId ? '，暗紅框為你目前所在的關卡' : ''}。
            </p>
            <ul className="animate-print divide-y divide-ink border border-ink bg-paper">
              {STATION_LOCATIONS.map((location) => {
                const isLive = location.stationNumber === liveStation
                const isNext = location.stationNumber === nextStation
                const muted = isLive ? 'text-paper-muted' : 'text-ink-muted'
                return (
                  <li
                    key={location.id}
                    className={`flex items-center justify-between gap-3 px-3 py-3 ${isLive ? 'bg-ink text-paper' : ''}`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <NoBadge value={location.stationNumber ?? ''} inverted={isLive} size="sm" />
                      <div className="min-w-0">
                        <p className="text-lg font-black leading-tight">{location.name}</p>
                        <p className={`text-sm ${muted}`}>{location.day1Usage}</p>
                        {location.note ? <p className={`text-xs ${muted}`}>{location.note}</p> : null}
                      </div>
                    </div>
                    {isLive ? (
                      <span className="meta inline-flex shrink-0 items-center gap-1 bg-alert px-1.5 py-0.5 font-semibold text-paper">
                        <LiveDot />
                        目前關卡
                      </span>
                    ) : isNext ? (
                      <span className="meta shrink-0 border border-ink px-1.5 py-0.5 font-semibold">→ 下一關</span>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </>
        ) : (
          <SealedBlock
            unlockLabel="12.06 09:00 解鎖"
            title="關卡位置尚未公開"
            description="第一天副線玩法為看圖找關卡，故今日地圖僅顯示公共地點，各關卡編號將於第二天 09:00 解鎖。"
          />
        )}
      </section>
    </div>
  )
}
