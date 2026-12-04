import { ChevronDown, X } from 'lucide-react'
import { useState } from 'react'
import { Collapse } from '@/components/ui/Collapse'
import { useTime } from '@/hooks/useTime'

const PRESETS = [
  { label: '行前', value: '2026-12-05T07:30' },
  { label: 'D1 攻城', value: '2026-12-05T14:00' },
  { label: 'D1 晚會', value: '2026-12-05T19:45' },
  { label: 'D2 PK 闖關', value: '2026-12-06T09:45' },
  { label: 'D2 PK 換場', value: '2026-12-06T09:56' },
  { label: 'D2 最終試煉', value: '2026-12-06T14:05' },
] as const

/** ?previewTime= 模擬模式時才出現的暗紅測試條 */
export function PreviewTimeBanner() {
  const { now, isPreview, previewRaw, setPreviewTime } = useTime()
  const [open, setOpen] = useState(false)

  if (!isPreview) return null

  return (
    <div className="border-b border-ink bg-alert text-paper">
      <div className="flex items-center justify-between gap-2 px-3 py-1.5">
        <span className="meta min-w-0 truncate font-semibold">
          PREVIEW // {now.format('MM-DD HH:mm')} UTC+8
        </span>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="preview-presets"
            className="meta inline-flex min-h-[32px] items-center gap-1 border border-paper/60 px-2 text-paper hover:bg-paper hover:text-alert"
          >
            切換時段
            <ChevronDown
              className={`h-3 w-3 transition-transform duration-200 ease-snap ${open ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => {
              setOpen(false)
              setPreviewTime(null)
            }}
            className="meta inline-flex min-h-[32px] items-center gap-1 border border-paper/60 px-2 text-paper hover:bg-paper hover:text-alert"
          >
            <X className="h-3 w-3" aria-hidden="true" />
            退出
          </button>
        </div>
      </div>
      <Collapse open={open} id="preview-presets">
        <div className="grid grid-cols-3 border-t border-paper/40">
          {PRESETS.map((preset, index) => {
            const active = previewRaw === preset.value
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => setPreviewTime(preset.value)}
                aria-pressed={active}
                className={`flex min-h-[44px] flex-col items-start justify-center px-2 py-1.5 text-left ${
                  index % 3 !== 2 ? 'border-r border-paper/40' : ''
                } ${index < 3 ? 'border-b border-paper/40' : ''} ${
                  active ? 'bg-paper text-alert' : 'hover:bg-paper/15'
                }`}
              >
                <span className="text-xs font-bold leading-tight">{preset.label}</span>
                <span className="meta opacity-80">{preset.value.slice(5).replace('T', ' ')}</span>
              </button>
            )
          })}
        </div>
      </Collapse>
    </div>
  )
}
