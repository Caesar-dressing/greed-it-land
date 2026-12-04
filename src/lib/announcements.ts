import type { Dayjs } from 'dayjs'
import type { AnnouncementItem } from '@/data/announcements'
import { parseTaipei } from '@/lib/time'

/** 已發布：active 且已到 showFrom（未到時間的公告一律不回傳，含「查看全部」） */
export function isReleased(item: AnnouncementItem, now: Dayjs): boolean {
  if (!item.active) return false
  if (!item.showFrom) return true
  const from = parseTaipei(item.showFrom)
  return from ? !now.isBefore(from) : false
}

/** 已過 showUntil 的公告視為過期（只在「查看全部」中作為歷史顯示） */
export function isExpired(item: AnnouncementItem, now: Dayjs): boolean {
  if (!item.showUntil) return false
  const until = parseTaipei(item.showUntil)
  return until ? !now.isBefore(until) : false
}

export interface AnnouncementLists {
  /** 目前有效（已發布且未過期），置頂優先 */
  current: AnnouncementItem[]
  /** 已發布但已過期，供「查看全部」顯示 */
  expired: AnnouncementItem[]
}

export function getAnnouncementLists(
  items: readonly AnnouncementItem[],
  now: Dayjs,
): AnnouncementLists {
  const released = items.filter((item) => isReleased(item, now))
  const current = released
    .filter((item) => !isExpired(item, now))
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)))
  const expired = released.filter((item) => isExpired(item, now))
  return { current, expired }
}
