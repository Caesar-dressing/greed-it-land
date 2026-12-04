import { ArrowRight, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SectionHeader } from '@/components/ui/SectionHeader'

interface PlaceholderPageProps {
  index: string
  enTitle: string
  zhTitle: string
  stageLabel: string
  description: string
}

export function PlaceholderPage({
  index,
  enTitle,
  zhTitle,
  stageLabel,
  description,
}: PlaceholderPageProps) {
  return (
    <div>
      <SectionHeader
        index={index}
        enTitle={enTitle}
        zhTitle={zhTitle}
        metaRight={stageLabel}
        tone="ink"
      />

      <section className="px-4 py-8">
        <div className="border border-ink bg-stone/40 p-5">
          <div className="mb-3 inline-flex items-center gap-1.5 bg-ink px-2 py-1 meta text-paper">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            COMING SOON // 情報整備中
          </div>
          <h2 className="text-xl font-bold text-ink">{zhTitle}即將開放</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{description}</p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Link
            to="/schedule"
            className="flex min-h-[48px] items-center justify-between border border-ink bg-paper px-3 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-paper"
          >
            先看任務時程 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/rules"
            className="flex min-h-[48px] items-center justify-between border border-ink bg-paper px-3 py-2.5 text-sm font-bold text-ink hover:bg-ink hover:text-paper"
          >
            先看獵人守則 <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
