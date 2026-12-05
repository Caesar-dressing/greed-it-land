/** 關卡照片提示 API（/api/hints）；格式對齊 api/_lib/hintStore.js 的 StationHint */
export interface StationHint {
  id: string
  url: string
  caption: string
  uploadedAt: string
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string }

const NETWORK_ERROR = '連線失敗，請確認網路後再試'
const FALLBACK_ERROR = '照片提示暫時無法使用，請稍後再試'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 只接受 https 或本機測試用的 data:image 網址 */
function parseHint(value: unknown): StationHint | null {
  if (!isRecord(value)) return null
  const { id, url, caption, uploadedAt } = value
  if (typeof id !== 'string' || typeof url !== 'string' || typeof uploadedAt !== 'string') return null
  if (!url.startsWith('https://') && !url.startsWith('data:image/')) return null
  return { id, url, caption: typeof caption === 'string' ? caption : '', uploadedAt }
}

async function send(
  input: string,
  init?: RequestInit,
): Promise<{ response: Response; data: Record<string, unknown> } | null> {
  let response: Response
  try {
    response = await fetch(input, { credentials: 'same-origin', cache: 'no-store', ...init })
  } catch {
    return null
  }
  let data: Record<string, unknown> = {}
  try {
    const parsed: unknown = await response.json()
    if (isRecord(parsed)) data = parsed
  } catch {
    // 非 JSON 回應時使用預設錯誤訊息
  }
  return { response, data }
}

function failure(data: Record<string, unknown>): { ok: false; error: string } {
  return { ok: false, error: typeof data.error === 'string' ? data.error : FALLBACK_ERROR }
}

export async function fetchHints(): Promise<ApiResult<StationHint[]>> {
  const result = await send('/api/hints')
  if (!result) return { ok: false, error: NETWORK_ERROR }
  if (!result.response.ok) return failure(result.data)
  const list = Array.isArray(result.data.hints) ? result.data.hints : []
  return { ok: true, data: list.map(parseHint).filter((hint): hint is StationHint => hint !== null) }
}

export async function uploadHint(image: Blob, caption: string): Promise<ApiResult<null>> {
  const result = await send('/api/hints', {
    method: 'POST',
    headers: {
      'Content-Type': image.type || 'image/jpeg',
      'X-Hint-Caption': encodeURIComponent(caption.trim()),
    },
    body: image,
  })
  if (!result) return { ok: false, error: NETWORK_ERROR }
  return result.response.ok ? { ok: true, data: null } : failure(result.data)
}

export async function deleteHint(id: string): Promise<ApiResult<null>> {
  const result = await send(`/api/hints?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
  if (!result) return { ok: false, error: NETWORK_ERROR }
  return result.response.ok ? { ok: true, data: null } : failure(result.data)
}
