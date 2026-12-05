import { X } from 'lucide-react'
import type { ReactNode } from 'react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch'

interface FullscreenViewerProps {
  /** 左上角小字（例如 PHOTO 01、MAP） */
  kicker: string
  title: string
  /** 對話框的無障礙名稱 */
  label: string
  onClose: () => void
  /** 可縮放的內容；會填滿整個檢視區（寬高 100%） */
  children: ReactNode
}

/**
 * 全螢幕檢視：可雙指縮放、單指拖曳（電腦可用滾輪），Esc 或右上角關閉，關閉後焦點回到原本的按鈕。
 * 照片提示與園區地圖共用。
 */
export function FullscreenViewer({ kicker, title, label, onClose, children }: FullscreenViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      trigger?.focus()
    }
  }, [onClose])

  // 頁面外層有 transform 動畫，fixed 會被困在外層裡，所以直接掛到 body
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-50 flex animate-rise flex-col bg-ink text-paper"
    >
      <div className="flex items-center justify-between gap-3 border-b border-paper/30 px-4 py-2">
        <div className="min-w-0">
          <p className="meta text-paper-muted">{kicker}</p>
          <p className="truncate text-sm font-bold">{title}</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="flex min-h-[44px] shrink-0 items-center gap-1.5 border border-paper/60 px-3 text-sm font-bold hover:bg-paper hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
          關閉
        </button>
      </div>
      <div className="min-h-0 flex-1">
        <TransformWrapper minScale={1} maxScale={5} initialScale={1} centerOnInit>
          <TransformComponent
            wrapperStyle={{ width: '100%', height: '100%' }}
            contentStyle={{ width: '100%', height: '100%' }}
          >
            {children}
          </TransformComponent>
        </TransformWrapper>
      </div>
      <p
        className="meta border-t border-paper/30 px-4 py-2 text-paper-muted"
        style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}
      >
        雙指縮放・單指拖曳
      </p>
    </div>,
    document.body,
  )
}
