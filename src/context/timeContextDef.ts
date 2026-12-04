import type { Dayjs } from 'dayjs'
import { createContext } from 'react'

export interface TimeContextValue {
  now: Dayjs
  isPreview: boolean
  previewRaw: string | null
  setPreviewTime: (iso: string | null) => void
  isUnlocked: (unlockIso?: string) => boolean
}

export const TimeContext = createContext<TimeContextValue | null>(null)
