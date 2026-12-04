import { Lock } from 'lucide-react'

interface SealedBlockProps {
  /** 例如 '12.06 09:00 解鎖' */
  unlockLabel: string
  title: string
  description?: string
  label?: string
}

/**
 * 時間鎖密封卡：未解鎖時只渲染這個元件，未解鎖內容絕不放進 DOM（也不用 hidden 隱藏）。
 */
export function SealedBlock({ unlockLabel, title, description, label = 'CLASSIFIED' }: SealedBlockProps) {
  return (
    <div className="animate-print border border-ink bg-stone text-ink" role="note">
      <div className="flex items-center justify-between gap-2 border-b border-ink bg-ink px-3 py-2 text-paper">
        <span className="meta inline-flex items-center gap-1.5 font-semibold">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </span>
        <span className="meta text-paper-muted">// {unlockLabel}</span>
      </div>
      <div className="px-3 py-3.5">
        <p className="text-base font-bold leading-snug">{title}</p>
        {description ? (
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">{description}</p>
        ) : null}
        {/* 純裝飾的塗黑條，不含任何真實內容 */}
        <div className="mt-3 space-y-1.5" aria-hidden="true">
          <div className="h-2 w-11/12 bg-ink/80" />
          <div className="h-2 w-8/12 bg-ink/80" />
          <div className="h-2 w-10/12 bg-ink/80" />
        </div>
      </div>
    </div>
  )
}
