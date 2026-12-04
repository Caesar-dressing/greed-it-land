/** 所有 /api/* 回應一律不可被瀏覽器或 Cloudflare 快取（含個人資料） */
const NO_STORE = 'no-store, private'

/**
 * @param {unknown} body
 * @param {number} status
 * @param {Array<[string, string]>} [extraHeaders]
 * @returns {Response}
 */
export function json(body, status, extraHeaders = []) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': NO_STORE,
    'X-Content-Type-Options': 'nosniff',
  })
  for (const [key, value] of extraHeaders) headers.append(key, value)
  return new Response(JSON.stringify(body), { status, headers })
}

/**
 * 取用戶端 IP：x-forwarded-for 第一組，fallback x-real-ip
 * @param {Request} request
 * @returns {string}
 */
export function clientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return request.headers.get('x-real-ip')?.trim() || 'unknown'
}

export const MESSAGES = {
  invalid: '學號或密碼錯誤，請找隊輔確認',
  tooMany: '嘗試次數過多，請稍候 1 分鐘再試，或找隊輔確認',
  system: '系統暫時無法驗證，請找工作人員確認',
  unauthenticated: '尚未登入',
}
