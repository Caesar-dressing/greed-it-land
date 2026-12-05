import { ImagePlus, RefreshCw, Trash2, Upload, X } from 'lucide-react'
import type { FormEvent } from 'react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch'
import { BlinkCaret } from '@/components/ui/BlinkCaret'
import { useAuth } from '@/hooks/useAuth'
import type { ApiResult, StationHint } from '@/lib/hintsApi'
import { deleteHint, fetchHints, uploadHint } from '@/lib/hintsApi'
import { compressImage } from '@/lib/imageCompress'

interface HintsState {
  hints: StationHint[]
  loading: boolean
  error: string | null
}

const MAX_CAPTION = 30

function settle(result: ApiResult<StationHint[]>) {
  return (prev: HintsState): HintsState =>
    result.ok
      ? { hints: result.data, loading: false, error: null }
      : { hints: prev.hints, loading: false, error: result.error }
}

function photoLabel(index: number): string {
  return `PHOTO ${String(index + 1).padStart(2, '0')}`
}

interface PhotoViewerProps {
  hint: StationHint
  index: number
  onClose: () => void
}

/** 全螢幕看原圖：可雙指縮放，Esc 或右上角關閉，關閉後焦點回到原本的照片 */
function PhotoViewer({ hint, index, onClose }: PhotoViewerProps) {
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
      aria-label={`${photoLabel(index)} 放大檢視`}
      className="fixed inset-0 z-50 flex animate-rise flex-col bg-ink text-paper"
    >
      <div className="flex items-center justify-between gap-3 border-b border-paper/30 px-4 py-2">
        <div className="min-w-0">
          <p className="meta text-paper-muted">{photoLabel(index)}</p>
          <p className="truncate text-sm font-bold">{hint.caption || '關卡照片提示'}</p>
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
            <img
              src={hint.url}
              alt={hint.caption || `關卡照片提示 ${index + 1}`}
              className="block h-full w-full object-contain"
              draggable={false}
            />
          </TransformComponent>
        </TransformWrapper>
      </div>
      <p className="meta border-t border-paper/30 px-4 py-2 text-paper-muted" style={{ paddingBottom: 'calc(0.5rem + env(safe-area-inset-bottom))' }}>
        雙指縮放・單指拖曳
      </p>
    </div>,
    document.body,
  )
}

interface HintUploaderProps {
  onUploaded: () => void
}

/** 工作人員上傳區：可一次選多張，逐張壓縮後上傳 */
function HintUploader({ onUploaded }: HintUploaderProps) {
  const fileId = useId()
  const captionId = useId()
  const fileRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<File[]>([])
  const [caption, setCaption] = useState('')
  const [progress, setProgress] = useState<string | null>(null)
  const [message, setMessage] = useState<{ tone: 'ok' | 'error'; text: string } | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (progress) return
    if (files.length === 0) {
      setMessage({ tone: 'error', text: '請先選擇照片' })
      return
    }
    setMessage(null)
    let uploaded = 0
    for (const [index, file] of files.entries()) {
      setProgress(`上傳中 ${index + 1}/${files.length}`)
      let image: Blob
      try {
        image = await compressImage(file)
      } catch {
        setMessage({ tone: 'error', text: `第 ${index + 1} 張照片無法讀取，請改用 JPG 或 PNG` })
        break
      }
      const result = await uploadHint(image, caption)
      if (!result.ok) {
        setMessage({ tone: 'error', text: result.error })
        break
      }
      uploaded += 1
    }
    setProgress(null)
    if (uploaded > 0) onUploaded()
    if (uploaded === files.length) {
      setMessage({ tone: 'ok', text: `已上傳 ${uploaded} 張，所有登入的人現在都看得到` })
      setFiles([])
      setCaption('')
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 border border-ink bg-paper" noValidate>
      <div className="flex items-center justify-between gap-2 bg-ink px-3 py-2 text-paper">
        <span className="meta font-semibold">UPLOAD // 工作人員上傳</span>
        <span className="meta text-paper-muted">STAFF ONLY</span>
      </div>

      <div className="space-y-3 px-3 py-3">
        <div>
          <input
            ref={fileRef}
            id={fileId}
            type="file"
            accept="image/*"
            multiple
            className="peer sr-only"
            onChange={(event) => {
              setFiles(Array.from(event.currentTarget.files ?? []))
              setMessage(null)
            }}
          />
          <label
            htmlFor={fileId}
            className="flex min-h-[48px] cursor-pointer items-center justify-between gap-2 border border-ink px-3 text-sm font-bold hover:bg-stone peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-ink"
          >
            <span className="flex items-center gap-2">
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              選擇照片（可多選）
            </span>
            <span className="meta text-ink-muted">{files.length > 0 ? `已選 ${files.length} 張` : '未選擇'}</span>
          </label>
        </div>

        <div>
          <label htmlFor={captionId} className="meta mb-1 block font-semibold text-ink-muted">
            CAPTION // 說明（選填）
          </label>
          <input
            id={captionId}
            type="text"
            maxLength={MAX_CAPTION}
            value={caption}
            onChange={(event) => setCaption(event.target.value)}
            placeholder={`${MAX_CAPTION} 字以內，多張照片會共用同一段說明`}
            className="min-h-[44px] w-full border border-ink bg-paper px-3 text-base text-ink placeholder:text-sm placeholder:text-ink-muted focus:outline-2 focus:outline-offset-0 focus:outline-ink"
          />
        </div>

        <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-ink">
          <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 bg-alert" aria-hidden="true" />
          上傳後所有登入的人會立刻看到，請在要公布時再上傳。
        </p>

        {message ? (
          <p
            role={message.tone === 'error' ? 'alert' : 'status'}
            className={`px-3 py-2 text-sm font-bold ${message.tone === 'error' ? 'bg-alert text-paper' : 'border border-ink bg-stone text-ink'}`}
          >
            {message.text}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={progress !== null}
        className="flex min-h-[52px] w-full items-center justify-center gap-2 bg-ink px-4 text-base font-bold text-paper hover:bg-ink/90 disabled:cursor-wait disabled:opacity-70"
      >
        {progress ? (
          <span className="meta text-paper">
            {progress}
            <BlinkCaret />
          </span>
        ) : (
          <>
            <Upload className="h-4 w-4" aria-hidden="true" />
            上傳到網站
          </>
        )}
      </button>
    </form>
  )
}

/** 地圖頁「關卡照片提示」：登入者都看得到；工作人員可上傳與刪除 */
export function StationPhotoHints() {
  const { user } = useAuth()
  const canManage = user?.roleCategory === 'staff'
  const [state, setState] = useState<HintsState>({ hints: [], loading: true, error: null })
  const [viewingIndex, setViewingIndex] = useState<number | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetchHints().then((result) => {
      if (!cancelled) setState(settle(result))
    })
    return () => {
      cancelled = true
    }
  }, [])

  const reload = useCallback(() => {
    setState((prev) => ({ ...prev, loading: true }))
    fetchHints().then((result) => setState(settle(result)))
  }, [])

  const closeViewer = useCallback(() => setViewingIndex(null), [])

  async function handleDelete(hint: StationHint, index: number) {
    if (deletingId) return
    if (!window.confirm(`確定要刪除 ${photoLabel(index)}${hint.caption ? `（${hint.caption}）` : ''}嗎？刪除後無法復原。`)) return
    setDeletingId(hint.id)
    const result = await deleteHint(hint.id)
    setDeletingId(null)
    if (result.ok) reload()
    else setState((prev) => ({ ...prev, error: result.error }))
  }

  const { hints, loading, error } = state
  const viewing = viewingIndex !== null ? hints[viewingIndex] : undefined

  return (
    <section className="border-b border-ink bg-stone px-4 py-5" aria-labelledby="photo-hints-title">
      <div className="mb-3 flex items-end justify-between gap-2 border-b border-ink pb-2">
        <div>
          <span className="meta text-ink">PHOTO HINTS // 照片提示</span>
          <h2 id="photo-hints-title" className="mt-0.5 text-lg font-black">
            關卡照片提示
          </h2>
        </div>
        <button
          type="button"
          onClick={reload}
          disabled={loading}
          className="meta -mb-1 inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-ink disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
          {hints.length} PHOTOS・重新整理
        </button>
      </div>

      <p className="mb-3 text-sm font-medium leading-relaxed text-ink">依照片找出關卡的位置，點照片可以放大。</p>

      {error ? (
        <p role="alert" className="mb-3 bg-alert px-3 py-2 text-sm font-bold text-paper">
          {error}
        </p>
      ) : null}

      {loading && hints.length === 0 ? (
        <div className="border border-ink bg-paper px-3 py-6 text-center">
          <span className="meta text-ink-muted" role="status">
            LOADING PHOTOS
            <BlinkCaret />
          </span>
        </div>
      ) : hints.length === 0 ? (
        <p className="border border-ink bg-paper px-3 py-4 text-sm font-medium text-ink">
          目前還沒有照片提示，請留意隊輔通知。
        </p>
      ) : (
        <ul className="grid grid-cols-2 gap-3">
          {hints.map((hint, index) => (
            <li key={hint.id} className="flex flex-col border border-ink bg-paper">
              <button type="button" onClick={() => setViewingIndex(index)} className="block w-full">
                <img
                  src={hint.url}
                  alt={hint.caption || `關卡照片提示 ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[4/3] w-full bg-stone/40 object-cover"
                />
              </button>
              <div className="flex-1 border-t border-ink px-2.5 py-2">
                <p className="meta text-ink-muted">{photoLabel(index)}</p>
                <p className="mt-0.5 text-sm font-bold leading-snug break-words">{hint.caption || '（未附說明）'}</p>
              </div>
              {canManage ? (
                <button
                  type="button"
                  onClick={() => handleDelete(hint, index)}
                  disabled={deletingId !== null}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 border-t border-ink text-sm font-bold text-ink hover:bg-alert hover:text-paper disabled:opacity-60"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                  {deletingId === hint.id ? '刪除中' : '刪除'}
                </button>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {canManage ? <HintUploader onUploaded={reload} /> : null}

      {viewing && viewingIndex !== null ? (
        <PhotoViewer hint={viewing} index={viewingIndex} onClose={closeViewer} />
      ) : null}
    </section>
  )
}
