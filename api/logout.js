import { clearSessionCookie } from './_lib/auth.js'
import { json } from './_lib/http.js'

/**
 * POST /api/logout：清除登入 Cookie
 * @param {Request} request
 * @returns {Response}
 */
export function POST(request) {
  return json({ ok: true }, 200, [['Set-Cookie', clearSessionCookie(request)]])
}
