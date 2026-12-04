const PACKING_STORAGE_KEY = 'greed_it_land_packing_v1'
const PREVIEW_TIME_KEY = 'greed_it_land_preview_time_v1'

export function loadPackingState(): Record<string, boolean> {
  try {
    const raw = window.localStorage.getItem(PACKING_STORAGE_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, boolean>
    }
    return {}
  } catch {
    return {}
  }
}

export function savePackingState(state: Record<string, boolean>): void {
  try {
    window.localStorage.setItem(PACKING_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // 忽略無痕模式或配額不足錯誤
  }
}

export function loadPreviewTime(): string | null {
  try {
    return window.sessionStorage.getItem(PREVIEW_TIME_KEY)
  } catch {
    return null
  }
}

export function savePreviewTime(value: string | null): void {
  try {
    if (value) {
      window.sessionStorage.setItem(PREVIEW_TIME_KEY, value)
    } else {
      window.sessionStorage.removeItem(PREVIEW_TIME_KEY)
    }
  } catch {
    // 忽略儲存錯誤
  }
}
