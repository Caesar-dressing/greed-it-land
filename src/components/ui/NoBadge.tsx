interface NoBadgeProps {
  value: string | number
  inverted?: boolean
  size?: 'sm' | 'md' | 'lg'
}

/**
 * 對應 docs/style-ref.jpg 的「№」編號語彙（瑞士品牌手冊＋旅團編號感）
 */
export function NoBadge({ value, inverted = false, size = 'md' }: NoBadgeProps) {
  const formatted = typeof value === 'number' ? String(value).padStart(2, '0') : value
  const sizeClass =
    size === 'lg'
      ? 'text-2xl px-2.5 py-1'
      : size === 'sm'
        ? 'text-xs px-1.5 py-0.5'
        : 'text-sm px-2 py-0.5'

  const toneClass = inverted
    ? 'bg-paper text-ink border-paper'
    : 'bg-ink text-paper border-ink'

  return (
    <span
      className={`inline-flex items-baseline gap-1 border font-display font-bold tracking-tight leading-none tabular-nums ${sizeClass} ${toneClass}`}
    >
      <span className="font-sans text-[0.78em] font-black leading-none">№</span>
      <span>{formatted}</span>
    </span>
  )
}
