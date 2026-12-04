import { ArrowRight, Bell, ChevronDown, Clock, MapPin } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { HunterLicenseCard } from '@/components/license/HunterLicenseCard'
import { SquadPicker } from '@/components/squad/SquadPicker'
import { Collapse } from '@/components/ui/Collapse'
import { LiveDot } from '@/components/ui/LiveDot'
import { NoBadge } from '@/components/ui/NoBadge'
import type { AnnouncementItem } from '@/data/announcements'
import { ANNOUNCEMENTS } from '@/data/announcements'
import { ALL_SCHEDULE } from '@/data/schedule'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useSquad } from '@/hooks/useSquad'
import { useTime } from '@/hooks/useTime'
import { getAnnouncementLists } from '@/lib/announcements'
import { getCountdownParts, isInRange, pad2, parseTaipei } from '@/lib/time'

export function LicensePage() {
  const { now } = useTime()
  const { isLocked: squadLocked } = useSquad()
  const [showAllAnnouncements, setShowAllAnnouncements] = useState(false)

  const departureTime = useMemo(() => parseTaipei(SITE_CONFIG.departureAt), [])
  const eventEndTime = useMemo(() => parseTaipei(SITE_CONFIG.eventEndAt), [])

  const isBeforeEvent = departureTime ? now.isBefore(departureTime) : false
  const isAfterEvent = eventEndTime ? !now.isBefore(eventEndTime) : false

  const countdown = useMemo(
    () => getCountdownParts(now, SITE_CONFIG.departureAt),
    [now],
  )

  const { currentItem, nextItem } = useMemo(() => {
    const current = ALL_SCHEDULE.find((item) => isInRange(now, item.startAt, item.endAt)) ?? null
    const next =
      ALL_SCHEDULE.find((item) => {
        const start = parseTaipei(item.startAt)
        return start ? start.isAfter(now) : false
      }) ?? null
    return { currentItem: current, nextItem: next }
  }, [now])

  const { current: currentAnnouncements, expired: expiredAnnouncements } = useMemo(
    () => getAnnouncementLists(ANNOUNCEMENTS, now),
    [now],
  )
  const releasedCount = currentAnnouncements.length + expiredAnnouncements.length
  const collapsedAnnouncements = currentAnnouncements.slice(0, 3)

  const extraAnnouncements = [...currentAnnouncements.slice(3), ...expiredAnnouncements]
  const displayedCount = showAllAnnouncements ? releasedCount : collapsedAnnouncements.length

  return (
    <div>
      {/* 炭黑巨標 Hero（呼應 docs/style-ref.jpg BRAND GUIDLINE 封面） */}
      <section className="border-b border-ink bg-ink px-4 pt-6 pb-6 text-paper">
        <div className="mb-4 flex items-center justify-between gap-2">
          <NoBadge value="115" inverted size="sm" />
          <span className="meta text-paper-muted">{SITE_CONFIG.dateRangeLabel}</span>
        </div>

        <h1 className="font-display display-tight text-[56px] font-bold tracking-tight text-paper">
          GREED IT
          <br />
          LAND
        </h1>

        <div className="mt-5 flex items-end justify-between border-t border-paper/25 pt-3">
          <div>
            <p className="text-base font-bold text-paper">{SITE_CONFIG.eventSubtitle}</p>
            <p className="mt-0.5 text-sm text-paper-muted">
              地點：{SITE_CONFIG.venue}（12/5 08:00 北商大門集合）
            </p>
          </div>
          <span className="meta shrink-0 text-paper-muted">SEC. 01</span>
        </div>
      </section>

      <HunterLicenseCard />

      {/* 即時狀態／出發倒數區塊（暖石灰 #B5AEA4 交錯） */}
      <section className="border-b border-ink bg-stone px-4 py-5 text-ink">
        {isBeforeEvent ? (
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="meta font-semibold text-ink">COUNTDOWN // 距離集合出發</span>
              <span className="meta text-ink-muted">12.05 08:00</span>
            </div>

            <div className="grid grid-cols-3 divide-x divide-ink border border-ink bg-paper">
              <div className="px-3 py-3 text-center">
                <p className="font-display text-4xl font-bold leading-none tabular-nums">
                  {pad2(countdown.days)}
                </p>
                <p className="meta mt-1 text-ink-muted">DAYS</p>
              </div>
              <div className="px-3 py-3 text-center">
                <p className="font-display text-4xl font-bold leading-none tabular-nums">
                  {pad2(countdown.hours)}
                </p>
                <p className="meta mt-1 text-ink-muted">HOURS</p>
              </div>
              <div className="px-3 py-3 text-center">
                <p className="font-display text-4xl font-bold leading-none tabular-nums">
                  {pad2(countdown.minutes)}
                </p>
                <p className="meta mt-1 text-ink-muted">MINS</p>
              </div>
            </div>

            <p className="mt-3 text-sm font-medium text-ink">
              請於 12/5（六）08:00 準時抵達北商大門點名，08:30 準時發車。
            </p>
          </div>
        ) : isAfterEvent ? (
          <div className="border border-ink bg-paper p-4">
            <span className="meta text-ink-muted">MISSION COMPLETE // 回程簽退</span>
            <h2 className="mt-1 text-xl font-bold text-ink">歡迎回到現實世界！</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              安全到家後，別忘了於 19:30 在 LINE 群組回報簽退。
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 bg-alert px-2 py-0.5 meta font-semibold text-paper">
                <LiveDot />
                LIVE NOW
              </span>
              <Link
                to="/schedule"
                className="meta -my-3 inline-flex min-h-[44px] items-center gap-1 font-semibold text-ink underline underline-offset-4"
              >
                完整行程
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            {currentItem ? (
              <div className="border border-ink bg-ink p-4 text-paper">
                <div className="flex items-center justify-between gap-2">
                  <span className="meta text-paper-muted">
                    DAY 0{currentItem.day} // {currentItem.timeLabel}
                  </span>
                  <span className="meta inline-flex items-center gap-1 text-paper-muted">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {currentItem.location}
                  </span>
                </div>
                <p className="mt-1.5 text-xl font-bold text-paper">{currentItem.title}</p>
                {currentItem.note ? (
                  <p className="mt-1 text-sm text-paper-muted">{currentItem.note}</p>
                ) : null}
              </div>
            ) : (
              <div className="border border-ink bg-paper p-3 text-sm font-medium text-ink">
                目前為自由活動／休息時段，請留意下一個集合時間。
              </div>
            )}

            {nextItem ? (
              <div className="border border-ink bg-paper px-3.5 py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="meta font-semibold text-ink-muted">NEXT // 下一個行程</span>
                  <span className="meta font-semibold text-ink">{nextItem.timeLabel}</span>
                </div>
                <p className="mt-1 text-base font-bold text-ink">{nextItem.title}</p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  地點：{nextItem.location}
                  {nextItem.note ? `｜${nextItem.note}` : ''}
                </p>
              </div>
            ) : null}
          </div>
        )}
      </section>

      {squadLocked ? null : <SquadPicker />}

      {/* 旅團情報（公告區） */}
      <section className="border-b border-ink bg-paper px-4 py-5">
        <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
          <div>
            <span className="meta text-ink-muted">INTELLIGENCE // 公告</span>
            <h2 className="mt-0.5 flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-tight">
              <Bell className="h-5 w-5" aria-hidden="true" />
              旅團情報
            </h2>
          </div>
          <span className="meta text-ink-muted">
            {displayedCount}/{releasedCount}
          </span>
        </div>

        <ul className="divide-y divide-ink/25 border border-ink">
          {collapsedAnnouncements.length === 0 ? (
            <li className="bg-paper p-3.5 text-sm font-medium text-ink-muted">
              目前沒有新的旅團情報，請留意隊輔通知。
            </li>
          ) : null}
          {collapsedAnnouncements.map((item, index) => (
            <AnnouncementCard key={item.id} item={item} index={index} />
          ))}
        </ul>

        {extraAnnouncements.length > 0 ? (
          <>
            <Collapse open={showAllAnnouncements} id="more-announcements">
              <ul className="divide-y divide-ink/25 border-x border-b border-ink">
                {extraAnnouncements.map((item) => (
                  <AnnouncementCard key={item.id} item={item} index={0} />
                ))}
              </ul>
            </Collapse>
            <button
              type="button"
              aria-expanded={showAllAnnouncements}
              aria-controls="more-announcements"
              onClick={() => setShowAllAnnouncements((prev) => !prev)}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-1.5 border border-ink bg-paper px-3 py-2 text-sm font-bold text-ink hover:bg-ink hover:text-paper"
            >
              {showAllAnnouncements ? '收合公告' : `查看全部 ${releasedCount} 則旅團情報`}
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ease-snap ${showAllAnnouncements ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
          </>
        ) : null}
      </section>

      {/* 基本資訊表（瑞士網格手冊樣式） */}
      <section className="border-b border-ink bg-paper px-4 py-5">
        <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
          <div>
            <span className="meta text-ink-muted">OVERVIEW // 活動總覽</span>
            <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-tight">
              BASIC INFO
            </h2>
          </div>
          <Clock className="h-4 w-4 text-ink-muted" aria-hidden="true" />
        </div>

        <dl className="divide-y divide-ink/25 border border-ink">
          {SITE_CONFIG.basicInfo.map((row) => (
            <div key={row.label} className="grid grid-cols-[96px_1fr] gap-3 px-3 py-2.5 text-sm">
              <dt className="font-bold text-ink-muted">{row.label}</dt>
              <dd className="font-medium text-ink">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 快速入口（免登入應急動線） */}
      <section className="bg-ink px-4 py-5 text-paper">
        <p className="meta mb-3 text-paper-muted">QUICK ACCESS // 常用入口</p>
        <div className="grid grid-cols-2 gap-3">
          <Link
            to="/schedule"
            className="flex min-h-[56px] flex-col justify-between border border-paper/40 p-3 hover:bg-paper hover:text-ink"
          >
            <span className="meta opacity-70">02 // SCHEDULE</span>
            <span className="mt-1 flex items-center justify-between text-base font-bold">
              任務時程 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
          <Link
            to="/rules"
            className="flex min-h-[56px] flex-col justify-between border border-paper/40 p-3 hover:bg-paper hover:text-ink"
          >
            <span className="meta opacity-70">05 // RULES</span>
            <span className="mt-1 flex items-center justify-between text-base font-bold">
              守則與清單 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}

interface AnnouncementCardProps {
  item: AnnouncementItem
  index: number
}

/** 公告卡片：前幾則輕量錯落進場；緊急／雨天以暗紅標籤區分 */
function AnnouncementCard({ item, index }: AnnouncementCardProps) {
  const isAlert = item.level === 'urgent' || item.level === 'rain'
  return (
    <li className="stagger-item bg-paper p-3.5" style={{ '--i': Math.min(index, 3) } as CSSProperties}>
      <div className="mb-1 flex items-center justify-between gap-2">
        <span
          className={`meta px-1.5 py-0.5 font-semibold ${isAlert ? 'bg-alert text-paper' : 'bg-ink text-paper'}`}
        >
          {item.tag}
        </span>
        {item.pinned ? <span className="meta text-ink-muted">PINNED</span> : null}
      </div>
      <h3 className="text-base font-bold leading-snug text-ink">{item.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.body}</p>
    </li>
  )
}
