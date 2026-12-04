import { useState } from 'react'
import { HintsTab } from '@/components/trials/HintsTab'
import { RulesTab } from '@/components/trials/RulesTab'
import { StoryTab } from '@/components/trials/StoryTab'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { HINTS } from '@/data/hints'
import { useTime } from '@/hooks/useTime'

type TrialsTab = 'story' | 'rules' | 'intel'

export function TrialsPage() {
  const { isUnlocked } = useTime()
  const [tab, setTab] = useState<TrialsTab>('story')
  const unlockedHints = HINTS.filter((hint) => isUnlocked(hint.unlockAt)).length

  const tabs: readonly { id: TrialsTab; en: string; label: string }[] = [
    { id: 'story', en: 'STORY', label: '故事線' },
    { id: 'rules', en: 'RULES', label: '試煉規則' },
    { id: 'intel', en: `INTEL ${unlockedHints}/${HINTS.length}`, label: '情報碎片' },
  ]

  function selectTab(next: TrialsTab) {
    setTab(next)
    window.scrollTo({ top: 0 })
  }

  return (
    <div>
      <SectionHeader index="03" enTitle="TRIALS" zhTitle="旅團試煉" metaRight="PHANTOM TROUPE" tone="ink" />

      <div
        role="tablist"
        aria-label="試煉頁分頁"
        className="sticky top-0 z-20 grid grid-cols-3 divide-x divide-ink border-b border-ink bg-paper"
      >
        {tabs.map((item) => {
          const active = item.id === tab
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`trials-tab-${item.id}`}
              aria-selected={active}
              aria-controls={`trials-panel-${item.id}`}
              onClick={() => selectTab(item.id)}
              className={`min-h-[50px] px-2 py-2 text-center ${active ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-stone/40'}`}
            >
              <span className="meta block opacity-75">{item.en}</span>
              <span className="text-sm font-bold">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div
        key={tab}
        role="tabpanel"
        id={`trials-panel-${tab}`}
        aria-labelledby={`trials-tab-${tab}`}
        className="animate-rise"
      >
        {tab === 'story' ? <StoryTab /> : null}
        {tab === 'rules' ? <RulesTab onGoStory={() => selectTab('story')} /> : null}
        {tab === 'intel' ? <HintsTab /> : null}
      </div>
    </div>
  )
}
