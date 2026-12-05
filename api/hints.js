import { json, MESSAGES } from './_lib/http.js'
import {
  getHintStore,
  HINT_EXTENSIONS,
  isValidHintId,
  MAX_CAPTION_LENGTH,
  MAX_HINT_BYTES,
} from './_lib/hintStore.js'
import { ConfigError } from './_lib/members.js'
import { getSessionMember } from './_lib/session.js'

const HINT_MESSAGES = {
  forbidden: '只有工作人員可以上傳或刪除照片',
  storage: '照片儲存空間暫時無法使用，請找網站管理者確認',
  badType: '只接受 JPG、PNG 或 WebP 照片',
  empty: '沒有收到照片，請重新選擇',
  tooLarge: '照片太大（上限 4 MB），請重新選擇',
  badId: '找不到這張照片',
}

/**
 * 驗證登入；staffOnly 時另外要求工作人員身分。失敗時回傳對應的錯誤 Response。
 * @param {Request} request
 * @param {boolean} staffOnly
 * @param {string} tag
 * @returns {Response | null}
 */
function guard(request, staffOnly, tag) {
  /** @type {ReturnType<typeof getSessionMember>} */
  let session
  try {
    session = getSessionMember(request)
  } catch (error) {
    console.error(error instanceof ConfigError ? `[${tag}] ${error.message}` : `[${tag}] unexpected error`)
    return json({ error: MESSAGES.system }, 500)
  }
  if (!session) return json({ error: MESSAGES.unauthenticated }, 401)
  if (staffOnly && session.roleCategory !== 'staff') return json({ error: HINT_MESSAGES.forbidden }, 403)
  return null
}

/**
 * @param {Uint8Array} bytes
 * @param {string} contentType
 * @returns {boolean}
 */
function matchesSignature(bytes, contentType) {
  if (contentType === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
  if (contentType === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
  }
  if (contentType === 'image/webp') {
    const text = Buffer.from(bytes.subarray(0, 12)).toString('latin1')
    return text.startsWith('RIFF') && text.slice(8, 12) === 'WEBP'
  }
  return false
}

/**
 * 說明：x-hint-caption 標頭為 encodeURIComponent 後的字串；去除控制字元、限制長度
 * @param {string | null} raw
 * @returns {string}
 */
function readCaption(raw) {
  if (!raw) return ''
  let text = ''
  try {
    text = decodeURIComponent(raw)
  } catch {
    return ''
  }
  const clean = text.replace(/[\u0000-\u001f\u007f]/g, ' ').trim()
  return Array.from(clean).slice(0, MAX_CAPTION_LENGTH).join('')
}

/**
 * GET /api/hints：已登入者取得關卡照片提示
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function GET(request) {
  const denied = guard(request, false, 'api/hints')
  if (denied) return denied
  try {
    const hints = await getHintStore().list()
    return json({ hints }, 200)
  } catch (error) {
    console.error(`[api/hints] list failed: ${error instanceof Error ? error.message : 'error'}`)
    return json({ error: HINT_MESSAGES.storage }, 503)
  }
}

/**
 * POST /api/hints：工作人員上傳一張照片（body 為圖片本身，Content-Type 為圖片格式）
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function POST(request) {
  const denied = guard(request, true, 'api/hints')
  if (denied) return denied

  const contentType = (request.headers.get('content-type') ?? '').split(';')[0]?.trim().toLowerCase() ?? ''
  if (!HINT_EXTENSIONS[contentType]) return json({ error: HINT_MESSAGES.badType }, 415)

  const declared = Number(request.headers.get('content-length') ?? '0')
  if (declared > MAX_HINT_BYTES) return json({ error: HINT_MESSAGES.tooLarge }, 413)

  const bytes = new Uint8Array(await request.arrayBuffer())
  if (bytes.byteLength === 0) return json({ error: HINT_MESSAGES.empty }, 400)
  if (bytes.byteLength > MAX_HINT_BYTES) return json({ error: HINT_MESSAGES.tooLarge }, 413)
  if (!matchesSignature(bytes, contentType)) return json({ error: HINT_MESSAGES.badType }, 415)

  try {
    const hint = await getHintStore().add(bytes, contentType, readCaption(request.headers.get('x-hint-caption')))
    return json({ hint }, 201)
  } catch (error) {
    console.error(`[api/hints] upload failed: ${error instanceof Error ? error.message : 'error'}`)
    return json({ error: HINT_MESSAGES.storage }, 503)
  }
}

/**
 * DELETE /api/hints?id=<照片 id>：工作人員刪除照片
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function DELETE(request) {
  const denied = guard(request, true, 'api/hints')
  if (denied) return denied

  const id = new URL(request.url).searchParams.get('id') ?? ''
  if (!isValidHintId(id)) return json({ error: HINT_MESSAGES.badId }, 400)

  try {
    await getHintStore().remove(id)
    return json({ ok: true }, 200)
  } catch (error) {
    console.error(`[api/hints] delete failed: ${error instanceof Error ? error.message : 'error'}`)
    return json({ error: HINT_MESSAGES.storage }, 503)
  }
}
