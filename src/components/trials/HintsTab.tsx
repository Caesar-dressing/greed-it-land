import { Lock } from 'lucide-react'
import { NoBadge } from '@/components/ui/NoBadge'
import { HINTS } from '@/data/hints'
import { useTime } from '@/hooks/useTime'
import { parseTaipei } from '@/lib/time'

function unlockLabel(iso: string): string {
  const time = parseTaipei(iso)
  return time ? `${time.format('MM.DD HH:mm')} 解鎖` : '稍後解鎖'
}

export function HintsTab() {
  const { isUnlocked } = useTime()
  const unlockedCount = HINTS.filter((hint) => isUnlocked(hint.unlockAt)).length

  return (
    <section className="bg-paper px-4 py-5">
      <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
        <div>
          <span className="meta text-ink-muted">INTEL // 情報碎片</span>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-tight">FRAGMENTS</h2>
        </div>
        <span className="meta font-semibold text-ink">
          已解鎖 {unlockedCount} / {HINTS.length}
        </span>
      </div>

      <ul className="divide-y divide-ink border border-ink">
        {HINTS.map((hint) => {
          const unlocked = isUnlocked(hint.unlockAt)
          return (
            <li
              key={`${hint.id}-${unlocked ? 'open' : 'sealed'}`}
              className={`animate-print px-3 py-3 ${unlocked ? 'bg-paper' : 'bg-stone'}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <NoBadge value={hint.number} size="sm" />
                  <span className="meta border border-ink px-1.5 py-0.5 font-semibold">{hint.category}</span>
                </div>
                {unlocked ? null : (
                  <span className="meta inline-flex items-center gap-1 font-semibold text-ink">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    {hint.unlockAt ? unlockLabel(hint.unlockAt) : 'LOCKED'}
                  </span>
                )}
              </div>
              {unlocked ? (
                <p className="mt-2 text-[15px] font-medium leading-relaxed text-ink">{hint.body}</p>
              ) : (
                <p className="mt-2 text-sm text-ink-muted">情報尚未解鎖。</p>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
