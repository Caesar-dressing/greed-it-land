import { ArrowRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { LiveDot } from '@/components/ui/LiveDot'
import { NoBadge } from '@/components/ui/NoBadge'
import { SealedBlock } from '@/components/ui/SealedBlock'
import { SITE_CONFIG } from '@/data/siteConfig'
import type { SquadRoundSlot } from '@/data/trials'
import { DAY2_PK_ROUNDS } from '@/data/trials'
import { useSquad } from '@/hooks/useSquad'
import { useTime } from '@/hooks/useTime'
import type { PkStatus } from '@/lib/pkSchedule'
import { getPkStatus, getRoundDisplayState, getSquadRoute, getSquadSlot } from '@/lib/pkSchedule'
import { SQUAD_IDS } from '@/lib/squad'
import { parseTaipei } from '@/lib/time'

function hhmm(iso: string | null): string {
  const time = iso ? parseTaipei(iso) : null
  return time ? time.format('HH:mm') : ''
}

interface StatusCardProps {
  status: PkStatus
  squadId: number
}

function StatusCard({ status, squadId }: StatusCardProps) {
  const current = getSquadSlot(squadId, status.currentRound)
  const next = getSquadSlot(squadId, status.nextRound)

  if (status.phase === 'playing' && current) {
    return (
      <div className="animate-rise border border-ink bg-ink p-4 text-paper" aria-live="polite">
        <div className="flex items-center justify-between gap-2">
          <span className="meta inline-flex items-center gap-1.5 bg-alert px-2 py-0.5 font-semibold text-paper">
            <LiveDot />
            LIVE 第 {current.round} 輪闖關中
          </span>
          <span className="meta text-paper-muted">至 {hhmm(status.endsAt)} 結束</span>
        </div>
        <p className="mt-3 text-2xl font-black leading-tight">
          {current.stationName}・{current.locationCode}
        </p>
        <p className="mt-1 text-base font-bold text-paper-muted">vs 第 {current.opponentSquad} 小隊</p>
      </div>
    )
  }

  if ((status.phase === 'moving' || status.phase === 'before') && next) {
    return (
      <div className="animate-rise border border-ink bg-stone p-4 text-ink" aria-live="polite">
        <div className="flex items-center justify-between gap-2">
          <span className="meta bg-alert px-2 py-0.5 font-semibold text-paper">
            {status.phase === 'moving' ? '換場移動中' : 'PK 即將開始'}
          </span>
          <span className="meta text-ink-muted">{hhmm(status.endsAt)} 開始</span>
        </div>
        <p className="mt-3 flex items-center gap-1.5 text-sm font-bold text-ink-muted">
          下一輪（第 {next.round} 輪）
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          前往
        </p>
        <p className="mt-1 text-2xl font-black leading-tight">
          {next.locationCode}・{next.stationName}
        </p>
        <p className="mt-1 text-base font-bold">vs 第 {next.opponentSquad} 小隊</p>
      </div>
    )
  }

  if (status.phase === 'assembly') {
    return (
      <div className="border border-ink bg-stone p-4 text-ink" aria-live="polite">
        <span className="meta font-semibold text-ink-muted">ROUND COMPLETE</span>
        <p className="mt-2 text-xl font-black leading-snug">6 輪 PK 結束，11:20 集合前往烤肉區</p>
      </div>
    )
  }

  if (status.phase === 'after') {
    return (
      <div className="border border-ink bg-paper p-4 text-ink">
        <span className="meta font-semibold text-ink-muted">PK FINISHED</span>
        <p className="mt-1 text-base font-bold">小隊 PK 已全部結束。</p>
      </div>
    )
  }

  return null
}

interface RouteListProps {
  route: readonly SquadRoundSlot[]
  status: PkStatus
}

function RouteList({ route, status }: RouteListProps) {
  return (
    <ol className="divide-y divide-ink border border-ink">
      {route.map((slot, index) => {
        const time = DAY2_PK_ROUNDS.find((round) => round.round === slot.round)
        const state = getRoundDisplayState(slot.round, status)
        const tone =
          state === 'live'
            ? 'bg-ink text-paper'
            : state === 'next'
              ? 'bg-stone text-ink'
              : state === 'done'
                ? 'bg-paper text-ink/45'
                : 'bg-paper text-ink'
        return (
          <li
            key={slot.round}
            className={`stagger-item grid grid-cols-[52px_1fr] gap-3 px-3 py-3 transition-colors duration-200 ${tone}`}
            style={{ '--i': Math.min(index, 4) } as CSSProperties}
          >
            <div>
              <p className="font-display text-2xl font-bold leading-none tabular-nums">
                R{String(slot.round).padStart(2, '0')}
              </p>
              {state === 'live' ? (
                <span className="meta mt-1.5 inline-flex items-center gap-1 bg-alert px-1 py-0.5 text-paper">
                  <LiveDot />
                  LIVE
                </span>
              ) : state === 'next' ? (
                <span className="meta mt-1.5 inline-block border border-ink px-1 py-0.5 font-semibold">NEXT</span>
              ) : state === 'done' ? (
                <span className="meta mt-1.5 inline-block">DONE</span>
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="meta tabular-nums opacity-80">{time ? `${time.playLabel} 闖關` : ''}</p>
              <p className="mt-0.5 text-base font-bold leading-snug">
                {slot.stationName}・{slot.locationCode}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm">
                <span className="font-bold">vs №{String(slot.opponentSquad).padStart(2, '0')}</span>
                <span className="meta opacity-80">{time?.moveLabel}</span>
              </p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** Day 2 小隊 PK 專屬 6 輪路線（12/6 09:00 前完全不渲染路線與地點） */
export function PkRouteSection() {
  const { now, isUnlocked } = useTime()
  const { squadId, isLocked, setSquadId } = useSquad()

  if (!isUnlocked(SITE_CONFIG.unlockTimes.day2StationsAndPk)) {
    return (
      <SealedBlock
        unlockLabel="12.06 09:00 解鎖"
        title="小隊 6 輪路線與關卡位置尚未公開"
        description="各小隊 6 輪路線與關卡位置將於 12/6 09:00 規則說明時解鎖。"
      />
    )
  }

  const viewSquad = squadId ?? 1
  const status = getPkStatus(now)
  const route = getSquadRoute(viewSquad)

  return (
    <div className="animate-print space-y-3">
      {isLocked ? (
        <div className="flex items-center justify-between gap-2 border border-ink bg-paper px-3 py-2.5">
          <span className="flex items-center gap-2 text-base font-bold">
            <NoBadge value={viewSquad} size="sm" />第 {viewSquad} 小隊專屬路線
          </span>
          <span className="meta text-ink-muted">MY ROUTE</span>
        </div>
      ) : (
        <div className="border border-ink">
          <div className="flex items-center justify-between gap-2 border-b border-ink bg-ink px-3 py-2 text-paper">
            <span className="meta font-semibold">幻影旅團視角 // 可切換全 6 隊</span>
          </div>
          <div className="grid grid-cols-6 divide-x divide-ink" role="group" aria-label="切換查看的小隊">
            {SQUAD_IDS.map((id) => {
              const active = id === viewSquad
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSquadId(id)}
                  className={`min-h-[44px] font-display text-lg font-bold tabular-nums ${
                    active ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-stone'
                  }`}
                >
                  {String(id).padStart(2, '0')}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <StatusCard
        key={`${viewSquad}-${status.phase}-${status.currentRound ?? 0}`}
        status={status}
        squadId={viewSquad}
      />
      <RouteList route={route} status={status} />
    </div>
  )
}
