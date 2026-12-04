import { ArrowRight, ChevronDown, CloudRain } from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { PkRouteSection } from '@/components/trials/PkRouteSection'
import { Collapse } from '@/components/ui/Collapse'
import { NoBadge } from '@/components/ui/NoBadge'
import { SITE_CONFIG } from '@/data/siteConfig'
import {
  DAY1_FRONTLINE_RULES,
  DAY1_SIEGE_RULES,
  DAY1_STATIONS,
  DAY2_GASHAPON_RULES,
  DAY2_STATIONS,
  FINAL_TRIAL_RULE_NOTICE,
} from '@/data/trials'
import { useTime } from '@/hooks/useTime'

type RulesSection = 'day1' | 'day2' | 'final'

const SECTIONS: readonly { id: RulesSection; en: string; label: string }[] = [
  { id: 'day1', en: 'DAY 01', label: '攻城' },
  { id: 'day2', en: 'DAY 02', label: '小隊 PK' },
  { id: 'final', en: 'FINAL', label: '最終試煉' },
]

interface BlockProps {
  kicker: string
  title: string
  meta?: string
  children: ReactNode
}

function Block({ kicker, title, meta, children }: BlockProps) {
  return (
    <section className="border-b border-ink bg-paper px-4 py-5">
      <div className="mb-3 flex items-end justify-between gap-2 border-b border-ink pb-2">
        <div className="min-w-0">
          <span className="meta text-ink-muted">{kicker}</span>
          <h3 className="mt-0.5 text-lg font-black leading-snug">{title}</h3>
        </div>
        {meta ? <span className="meta shrink-0 text-right text-ink-muted">{meta}</span> : null}
      </div>
      {children}
    </section>
  )
}

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed">
          <span className="mt-2.5 inline-block h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Day1Rules() {
  const { isUnlocked } = useTime()
  const bonusOpen = isUnlocked(SITE_CONFIG.unlockTimes.day1BonusStation)

  return (
    <>
      <Block kicker="12.05 // TEAM GAME" title={DAY1_FRONTLINE_RULES.title} meta={DAY1_FRONTLINE_RULES.time}>
        <Bullets items={DAY1_FRONTLINE_RULES.bullets} />
      </Block>

      <Block kicker="12.05 // SIEGE" title={DAY1_SIEGE_RULES.title} meta="13:30–16:00">
        <p className="meta mb-2 font-semibold text-ink-muted">BASIC // 基本規則</p>
        <Bullets items={DAY1_SIEGE_RULES.basic} />

        <p className="meta mt-5 mb-2 font-semibold text-ink-muted">SCORE // 計分</p>
        <dl className="grid grid-cols-2 divide-x divide-ink border border-ink">
          {DAY1_SIEGE_RULES.scoring.map((row) => (
            <div key={row.label} className="px-3 py-3">
              <dt className="text-sm font-bold text-ink-muted">{row.label}</dt>
              <dd className="mt-1 font-display text-3xl font-bold leading-none tabular-nums">{row.points}</dd>
            </div>
          ))}
        </dl>

        <p className="meta mt-5 mb-2 font-semibold text-ink-muted">RESULT // 勝負</p>
        <dl className="divide-y divide-ink/25 border border-ink">
          {DAY1_SIEGE_RULES.outcomes.map((row) => (
            <div key={row.label} className="grid grid-cols-[56px_1fr] gap-3 px-3 py-2.5 text-sm">
              <dt className="font-black">{row.label}</dt>
              <dd className="leading-relaxed">{row.detail}</dd>
            </div>
          ))}
        </dl>

        <p className="meta mt-5 mb-2 font-semibold text-ink-muted">STATIONS // 關卡一覽</p>
        <ul className="divide-y divide-ink border border-ink">
          {DAY1_STATIONS.map((station) => (
            <li key={station.number} className={`px-3 py-3 ${station.isBonus ? 'bg-stone' : 'bg-paper'}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  <NoBadge value={station.number} size="sm" />
                  <span className="text-base font-bold">
                    {station.name}・{station.game}
                  </span>
                </span>
                {station.isBonus ? (
                  <span className="meta shrink-0 font-semibold">{bonusOpen ? 'OPEN' : '15:00 開放'}</span>
                ) : null}
              </div>
              <p className={`mt-1.5 text-sm leading-relaxed ${station.isBonus ? 'text-ink' : 'text-ink-muted'}`}>
                {station.description}
              </p>
            </li>
          ))}
        </ul>

        <p className="meta mt-5 mb-2 font-semibold text-ink-muted">SIDE QUEST // {DAY1_SIEGE_RULES.sideQuest.title}</p>
        <Bullets items={DAY1_SIEGE_RULES.sideQuest.bullets} />
      </Block>

      <Block kicker="12.05 // WATER" title={DAY1_SIEGE_RULES.waterBattle.title} meta={DAY1_SIEGE_RULES.waterBattle.time}>
        {SITE_CONFIG.rainPlanActive ? (
          <p className="mb-3 flex items-center gap-2 bg-alert px-3 py-2 text-sm font-bold text-paper" role="alert">
            <CloudRain className="h-4 w-4 shrink-0" aria-hidden="true" />
            雨天備案已啟動：水仗取消，改提早發房卡回房休息
          </p>
        ) : null}
        <Bullets items={DAY1_SIEGE_RULES.waterBattle.bullets} />
      </Block>
    </>
  )
}

function Day2Rules() {
  const { isUnlocked } = useTime()
  const locationsUnlocked = isUnlocked(SITE_CONFIG.unlockTimes.day2StationsAndPk)
  const [stationsOpen, setStationsOpen] = useState(false)

  return (
    <>
      <Block kicker="12.06 // SQUAD PK" title="小隊 PK" meta="09:20–11:17">
        <Bullets
          items={[
            '共 6 關，每關由兩個小隊 PK，獲勝直接 +100。',
            '每輪 12 分鐘、換場 9 分鐘，共 6 輪。',
            '地圖和闖關順序會傳到隊輔群。',
          ]}
        />
        <p className="meta mt-5 mb-2 font-semibold text-ink-muted">MY ROUTE // 小隊 6 輪路線</p>
        <PkRouteSection />

        <div className="mt-5 border border-ink">
          <button
            type="button"
            aria-expanded={stationsOpen}
            aria-controls="day2-stations"
            onClick={() => setStationsOpen((prev) => !prev)}
            className={`flex min-h-[48px] w-full items-center justify-between gap-2 px-3 py-2 text-left font-bold ${
              stationsOpen ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-stone/40'
            }`}
          >
            Day 2 六關玩法參考
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ease-snap ${stationsOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          <Collapse open={stationsOpen} id="day2-stations">
            <ul className="divide-y divide-ink border-t border-ink">
              {DAY2_STATIONS.map((station) => (
                <li key={station.stationNumber} className="bg-paper px-3 py-3">
                  <div className="flex items-center gap-2">
                    <NoBadge value={station.stationNumber} size="sm" />
                    <span className="text-base font-bold">
                      {station.name}・{station.game}
                    </span>
                  </div>
                  {/* 地點只在 12/6 09:00 後渲染 */}
                  {locationsUnlocked ? (
                    <p className="meta mt-1.5 animate-print font-semibold">LOCATION // {station.locationLabel}</p>
                  ) : (
                    <p className="meta mt-1.5 text-ink-muted">LOCATION // 12.06 09:00 解鎖</p>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{station.description}</p>
                </li>
              ))}
            </ul>
          </Collapse>
        </div>
      </Block>

      <Block kicker="12.06 // SIDE QUEST" title={DAY2_GASHAPON_RULES.title} meta="09:20–11:20">
        <Bullets items={DAY2_GASHAPON_RULES.bullets} />
      </Block>
    </>
  )
}

function FinalRules({ onGoStory }: { onGoStory: () => void }) {
  const { isUnlocked } = useTime()
  const storyUnlocked = isUnlocked(FINAL_TRIAL_RULE_NOTICE.unlockAt)

  return (
    <Block kicker="12.06 // FINAL" title={FINAL_TRIAL_RULE_NOTICE.title} meta={FINAL_TRIAL_RULE_NOTICE.time}>
      <div className="border border-ink bg-ink px-4 py-5 text-paper">
        <p className="meta text-paper-muted">RULES & SCORE // 規則與計分</p>
        <p className="mt-2 font-display text-4xl font-bold leading-none tabular-nums">
          {FINAL_TRIAL_RULE_NOTICE.rulesDisplay}
        </p>
        <p className="mt-2 text-sm text-paper-muted">請準時至大本營集合聽取規則說明。</p>
      </div>
      {storyUnlocked ? (
        <button
          type="button"
          onClick={onGoStory}
          className="mt-3 flex min-h-[48px] w-full items-center justify-center gap-1.5 border border-ink bg-paper px-3 text-sm font-bold hover:bg-ink hover:text-paper"
        >
          前往閱讀最終試煉故事 <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </Block>
  )
}

interface RulesTabProps {
  onGoStory: () => void
}

export function RulesTab({ onGoStory }: RulesTabProps) {
  const { now, isUnlocked } = useTime()
  const [section, setSection] = useState<RulesSection>(() => {
    if (now.format('YYYY-MM-DD') !== '2026-12-06') return 'day1'
    return isUnlocked(FINAL_TRIAL_RULE_NOTICE.unlockAt) ? 'final' : 'day2'
  })

  return (
    <div>
      <div className="grid grid-cols-3 divide-x divide-ink border-b border-ink bg-stone" role="group" aria-label="試煉階段">
        {SECTIONS.map((item) => {
          const active = item.id === section
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSection(item.id)}
              className={`min-h-[48px] px-2 py-1.5 text-center ${active ? 'bg-ink text-paper' : 'text-ink hover:bg-paper'}`}
            >
              <span className="meta block opacity-75">{item.en}</span>
              <span className="text-sm font-bold">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div key={section} className="animate-rise">
        {section === 'day1' ? <Day1Rules /> : null}
        {section === 'day2' ? <Day2Rules /> : null}
        {section === 'final' ? <FinalRules onGoStory={onGoStory} /> : null}
      </div>
    </div>
  )
}
