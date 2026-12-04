import { ChevronDown, MapPin, Music } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Collapse } from '@/components/ui/Collapse'
import { LiveDot } from '@/components/ui/LiveDot'
import { NoBadge } from '@/components/ui/NoBadge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import {
  ALL_SCHEDULE,
  DAY1_SCHEDULE,
  DAY2_SCHEDULE,
  EVENING_PROGRAM,
  EVENING_PROGRAM_NOTE,
} from '@/data/schedule'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useSquad } from '@/hooks/useSquad'
import { useTime } from '@/hooks/useTime'
import { isInRange, parseTaipei } from '@/lib/time'

export function SchedulePage() {
  const { now } = useTime()
  const { squadId } = useSquad()

  // 12/6 當天預設切到 Day 2，其餘時間預設 Day 1
  const defaultDay: 1 | 2 = now.format('YYYY-MM-DD') === '2026-12-06' ? 2 : 1
  const [selectedDay, setSelectedDay] = useState<1 | 2>(defaultDay)
  // 晚會進行中（19:30–21:30）預設展開節目單
  const [partyOpen, setPartyOpen] = useState(() =>
    isInRange(now, '2026-12-05T19:30:00+08:00', '2026-12-05T21:30:00+08:00'),
  )

  const items = selectedDay === 1 ? DAY1_SCHEDULE : DAY2_SCHEDULE

  const nextScheduleId = useMemo(() => {
    const next = ALL_SCHEDULE.find((item) => {
      const start = parseTaipei(item.startAt)
      return start ? start.isAfter(now) : false
    })
    return next?.id ?? null
  }, [now])

  return (
    <div>
      <SectionHeader
        index="02"
        enTitle="SCHEDULE"
        zhTitle="任務時程"
        metaRight="UTC+8 // 學員版"
        tone="ink"
      />

      {/* Day 1 / Day 2 切換列 */}
      <div
        role="tablist"
        aria-label="選擇活動日期"
        className="sticky top-0 z-20 grid grid-cols-2 divide-x divide-ink border-b border-ink bg-paper"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedDay === 1}
          onClick={() => setSelectedDay(1)}
          className={`min-h-[52px] px-3 py-2.5 text-left ${
            selectedDay === 1
              ? 'bg-ink text-paper'
              : 'bg-paper text-ink hover:bg-stone/40'
          }`}
        >
          <span className="meta block opacity-75">DAY 01</span>
          <span className="text-sm font-bold">12/5（六）攻城・晚會</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={selectedDay === 2}
          onClick={() => setSelectedDay(2)}
          className={`min-h-[52px] px-3 py-2.5 text-left ${
            selectedDay === 2
              ? 'bg-ink text-paper'
              : 'bg-paper text-ink hover:bg-stone/40'
          }`}
        >
          <span className="meta block opacity-75">DAY 02</span>
          <span className="text-sm font-bold">12/6（日）PK・最終試煉</span>
        </button>
      </div>

      {/* 行程時間軸 */}
      <ol key={selectedDay} className="animate-rise divide-y divide-ink/25 border-b border-ink bg-paper">
        {items.map((item) => {
          const isLive = isInRange(now, item.startAt, item.endAt)
          const isNext = !isLive && item.id === nextScheduleId
          const end = parseTaipei(item.endAt)
          const isPast = !isLive && end !== null && !now.isBefore(end)
          const isCancelledByRain = Boolean(SITE_CONFIG.rainPlanActive && item.rainCancel)

          return (
            <li
              key={item.id}
              className={`px-4 py-3.5 transition-colors duration-200 ${
                isLive
                  ? 'bg-ink text-paper'
                  : isPast
                    ? 'bg-paper text-ink-muted'
                    : item.highlight
                      ? 'bg-stone/35 text-ink'
                      : 'bg-paper text-ink'
              }`}
            >
              <div className="grid grid-cols-[72px_1fr] items-start gap-3">
                {/* 左欄：時間與狀態 */}
                <div className="pt-0.5">
                  <p
                    className={`font-mono text-base font-semibold leading-tight tabular-nums ${
                      isLive ? 'text-paper' : isPast ? 'text-ink-muted' : 'text-ink'
                    }`}
                  >
                    {item.timeLabel}
                  </p>
                  {isLive ? (
                    <span className="mt-1.5 inline-flex items-center gap-1 bg-alert px-1.5 py-0.5 meta font-semibold text-paper">
                      <LiveDot />
                      LIVE
                    </span>
                  ) : isNext ? (
                    <span className="mt-1.5 inline-block border border-ink px-1.5 py-0.5 meta font-semibold text-ink">
                      NEXT
                    </span>
                  ) : null}
                </div>

                {/* 右欄：行程與地點 */}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2
                      className={`text-base font-bold leading-snug ${
                        isCancelledByRain ? 'line-through opacity-60' : ''
                      }`}
                    >
                      {item.title}
                    </h2>
                    {isCancelledByRain ? (
                      <span className="bg-alert px-1.5 py-0.5 meta font-semibold text-paper">
                        雨天取消
                      </span>
                    ) : null}
                  </div>

                  <p
                    className={`mt-1 inline-flex items-center gap-1 text-sm ${
                      isLive ? 'text-paper-muted' : 'text-ink-muted'
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </p>

                  {item.note ? (
                    <p
                      className={`mt-1 text-sm leading-snug ${
                        isLive ? 'text-paper/90' : isPast ? 'text-ink-muted' : 'text-ink'
                      }`}
                    >
                      {item.note}
                    </p>
                  ) : null}
                </div>
              </div>
            </li>
          )
        })}
      </ol>

      {/* Day 1 專屬：可收合式晚會節目單 */}
      {selectedDay === 1 ? (
        <section className="border-b border-ink bg-stone px-4 py-5">
          <button
            type="button"
            aria-expanded={partyOpen}
            aria-controls="evening-program"
            onClick={() => setPartyOpen((prev) => !prev)}
            className="flex min-h-[56px] w-full items-center justify-between gap-3 border border-ink bg-ink px-4 py-3 text-left text-paper"
          >
            <div className="flex items-center gap-3">
              <Music className="h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <span className="meta block text-paper-muted">12.05 // 19:30–21:15 會議室</span>
                <span className="text-base font-bold text-paper">晚會節目單（{partyOpen ? '點此收合' : '點此展開'}）</span>
              </div>
            </div>
            <ChevronDown
              className={`h-5 w-5 shrink-0 transition-transform duration-200 ease-snap ${partyOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>

          <Collapse open={partyOpen} id="evening-program">
            <div className="border-x border-b border-ink bg-paper">
              <div className="border-b border-ink bg-stone/40 px-4 py-2.5 text-sm font-medium text-ink">
                {EVENING_PROGRAM_NOTE}
              </div>
              <ol className="divide-y divide-ink/20">
                {EVENING_PROGRAM.map((slot) => (
                  <li
                    key={`${slot.time}-${slot.title}`}
                    className={`flex items-center justify-between gap-3 px-4 py-2.5 ${
                      slot.isRaffle
                        ? 'bg-ink text-paper'
                        : squadId !== null && slot.squadNumber === squadId
                          ? 'bg-stone text-ink'
                          : 'bg-paper text-ink'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          slot.isRaffle ? 'text-paper-muted' : 'text-ink-muted'
                        }`}
                      >
                        {slot.time}
                      </span>
                      <span className="text-sm font-bold">{slot.title}</span>
                    </div>
                    {slot.squadNumber ? (
                      <span className="inline-flex items-center gap-1.5">
                        {squadId !== null && slot.squadNumber === squadId ? (
                          <span className="meta bg-ink px-1.5 py-0.5 font-semibold text-paper">MY SQUAD</span>
                        ) : null}
                        <NoBadge value={slot.squadNumber} size="sm" />
                      </span>
                    ) : slot.isRaffle ? (
                      <span className="meta border border-paper/50 px-1.5 py-0.5 text-paper">
                        RAFFLE
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          </Collapse>
        </section>
      ) : null}
    </div>
  )
}
