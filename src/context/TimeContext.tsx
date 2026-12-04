import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { TimeContext } from '@/context/timeContextDef'
import { loadPreviewTime, savePreviewTime } from '@/lib/storage'
import { getTaipeiNow, isTimeUnlocked, parseTaipei } from '@/lib/time'

interface TimeProviderProps {
  children: ReactNode
}

export function TimeProvider({ children }: TimeProviderProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [realNow, setRealNow] = useState(() => getTaipeiNow())
  const [storedPreview, setStoredPreview] = useState<string | null>(() => loadPreviewTime())

  // 每 30 秒刷新台北即時時間（出發倒數與 LIVE 狀態即時同步）
  useEffect(() => {
    const id = window.setInterval(() => {
      setRealNow(getTaipeiNow())
    }, 30_000)
    return () => window.clearInterval(id)
  }, [])

  // 支援 ?previewTime=YYYY-MM-DDTHH:mm（URL 優先並寫入 sessionStorage 跨頁保持）
  const urlPreview = useMemo(() => {
    const params = new URLSearchParams(location.search)
    return params.get('previewTime')
  }, [location.search])

  useEffect(() => {
    if (urlPreview !== null) {
      if (parseTaipei(urlPreview)) {
        setStoredPreview(urlPreview)
        savePreviewTime(urlPreview)
      }
    }
  }, [urlPreview])

  const activePreviewRaw = urlPreview && parseTaipei(urlPreview) ? urlPreview : storedPreview
  const parsedPreview = activePreviewRaw ? parseTaipei(activePreviewRaw) : null
  const now = parsedPreview ?? realNow

  const setPreviewTime = useCallback(
    (iso: string | null) => {
      setStoredPreview(iso)
      savePreviewTime(iso)
      const params = new URLSearchParams(location.search)
      if (iso) {
        params.set('previewTime', iso)
      } else {
        params.delete('previewTime')
      }
      const nextSearch = params.toString()
      navigate(
        {
          pathname: location.pathname,
          search: nextSearch ? `?${nextSearch}` : '',
        },
        { replace: true },
      )
    },
    [location.pathname, location.search, navigate],
  )

  const isUnlocked = useCallback(
    (unlockIso?: string) => isTimeUnlocked(now, unlockIso),
    [now],
  )

  const value = useMemo(
    () => ({
      now,
      isPreview: Boolean(parsedPreview),
      previewRaw: parsedPreview ? activePreviewRaw : null,
      setPreviewTime,
      isUnlocked,
    }),
    [now, parsedPreview, activePreviewRaw, setPreviewTime, isUnlocked],
  )

  return <TimeContext.Provider value={value}>{children}</TimeContext.Provider>
}
