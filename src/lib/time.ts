import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import timezone from 'dayjs/plugin/timezone'
import utc from 'dayjs/plugin/utc'
import { SITE_CONFIG } from '@/data/siteConfig'

dayjs.extend(utc)
dayjs.extend(timezone)

export const TAIPEI_TZ = SITE_CONFIG.timezone

/** 取得目前台北時間（UTC+8） */
export function getTaipeiNow(): Dayjs {
  return dayjs().tz(TAIPEI_TZ)
}

/** 將 ISO 字串或 YYYY-MM-DDTHH:mm 解析為台北時間 */
export function parseTaipei(input: string): Dayjs | null {
  const trimmed = input.trim()
  if (!trimmed) return null
  const hasOffset = /[zZ]$|[+-]\d{2}:\d{2}$/.test(trimmed)
  const parsed = hasOffset ? dayjs(trimmed).tz(TAIPEI_TZ) : dayjs.tz(trimmed, TAIPEI_TZ)
  return parsed.isValid() ? parsed : null
}

export function formatTaipeiClock(d: Dayjs): string {
  return d.tz(TAIPEI_TZ).format('MM.DD HH:mm')
}

export function formatTaipeiFull(d: Dayjs): string {
  return d.tz(TAIPEI_TZ).format('YYYY-MM-DD HH:mm')
}

/** 判斷 now 是否落在 [startIso, endIso) 區間內 */
export function isInRange(now: Dayjs, startIso: string, endIso: string): boolean {
  const start = parseTaipei(startIso)
  const end = parseTaipei(endIso)
  if (!start || !end) return false
  return !now.isBefore(start) && now.isBefore(end)
}

/** 判斷是否已達解鎖時間 */
export function isTimeUnlocked(now: Dayjs, unlockIso?: string): boolean {
  if (!unlockIso) return true
  const target = parseTaipei(unlockIso)
  if (!target) return true
  return !now.isBefore(target)
}

export interface CountdownParts {
  totalSeconds: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function getCountdownParts(now: Dayjs, targetIso: string): CountdownParts {
  const target = parseTaipei(targetIso)
  if (!target) {
    return { totalSeconds: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const diffSec = Math.max(0, Math.floor(target.diff(now, 'second')))
  const days = Math.floor(diffSec / 86400)
  const hours = Math.floor((diffSec % 86400) / 3600)
  const minutes = Math.floor((diffSec % 3600) / 60)
  const seconds = diffSec % 60
  return { totalSeconds: diffSec, days, hours, minutes, seconds }
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
