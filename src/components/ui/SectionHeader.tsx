interface SectionHeaderProps {
  index: string
  enTitle: string
  zhTitle: string
  metaRight?: string
  tone?: 'paper' | 'ink' | 'stone'
}

export function SectionHeader({
  index,
  enTitle,
  zhTitle,
  metaRight,
  tone = 'paper',
}: SectionHeaderProps) {
  const bgText =
    tone === 'ink'
      ? 'bg-ink text-paper border-paper/20'
      : tone === 'stone'
        ? 'bg-stone text-ink border-ink/25'
        : 'bg-paper text-ink border-ink/25'

  const subText =
    tone === 'ink' ? 'text-paper-muted' : 'text-ink-muted'

  return (
    <header className={`border-b px-4 pt-5 pb-4 ${bgText}`}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className={`meta ${subText}`}>SEC. {index}</span>
        {metaRight ? <span className={`meta ${subText}`}>{metaRight}</span> : null}
      </div>
      <div className="flex items-end justify-between gap-3">
        <h1 className="font-display display-tight text-[42px] font-bold tracking-tight">
          {enTitle}
        </h1>
        <p className="pb-0.5 text-right text-sm font-bold tracking-wide">{zhTitle}</p>
      </div>
    </header>
  )
}
