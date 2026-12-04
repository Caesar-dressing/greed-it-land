import { NoBadge } from '@/components/ui/NoBadge'
import { SealedBlock } from '@/components/ui/SealedBlock'
import { STORY_CHAPTERS, WORLDVIEW_GLOSSARY } from '@/data/trials'
import { useTime } from '@/hooks/useTime'

export function StoryTab() {
  const { isUnlocked } = useTime()

  return (
    <div>
      {/* 世界觀用語 */}
      <section className="border-b border-ink bg-paper px-4 py-5">
        <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
          <div>
            <span className="meta text-ink-muted">GLOSSARY // 世界觀用語</span>
            <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-tight">WORLDVIEW</h2>
          </div>
          <span className="meta text-ink-muted">{WORLDVIEW_GLOSSARY.length} TERMS</span>
        </div>
        <dl className="divide-y divide-ink/25 border border-ink">
          {WORLDVIEW_GLOSSARY.map((entry) => (
            <div key={entry.term} className="grid grid-cols-[112px_1fr] gap-3 px-3 py-2.5 text-sm">
              <dt className="font-bold text-ink">{entry.term}</dt>
              <dd className="text-ink-muted">{entry.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 故事三章 */}
      {STORY_CHAPTERS.map((chapter, index) => {
        const unlocked = isUnlocked(chapter.unlockAt)
        const dark = index === 1
        return (
          <section
            key={chapter.id}
            className={`border-b border-ink px-4 py-6 ${dark ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <NoBadge value={chapter.number} inverted={dark} size="sm" />
              <span className={`meta ${dark ? 'text-paper-muted' : 'text-ink-muted'}`}>{chapter.phaseLabel}</span>
            </div>
            <h2 className="text-2xl font-black leading-snug">{chapter.title}</h2>

            {unlocked ? (
              <div className={`mt-4 animate-print space-y-3 border-t pt-4 ${dark ? 'border-paper/25' : 'border-ink/25'}`}>
                {chapter.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[15px] leading-[1.75]">
                    {paragraph}
                  </p>
                ))}
              </div>
            ) : (
              <div className="mt-4">
                <SealedBlock
                  unlockLabel="12.06 14:00 解鎖"
                  title="最終試煉的故事尚未公開"
                  description={chapter.lockedHint ?? '12/6（日）14:00 規則說明時解鎖'}
                />
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
