import {
  createSessionToken,
  getSessionSecret,
  getSitePassword,
  safeEqual,
  sessionCookie,
} from './_lib/auth.js'
import { clientIp, json, MESSAGES } from './_lib/http.js'
import { ConfigError, loadMembers, toProfile } from './_lib/members.js'
import { isRateLimited, recordFailure } from './_lib/rateLimit.js'

/**
 * POST /api/login  body: { studentId, password }
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function POST(request) {
  const ip = clientIp(request)
  if (isRateLimited(ip)) return json({ error: MESSAGES.tooMany }, 429)

  /** @type {unknown} */
  let body = null
  try {
    body = await request.json()
  } catch {
    body = null
  }
  const fields =
    typeof body === 'object' && body !== null ? /** @type {Record<string, unknown>} */ (body) : {}
  const studentId = typeof fields.studentId === 'string' ? fields.studentId.trim() : ''
  const password = typeof fields.password === 'string' ? fields.password : ''

  /** @type {import('./_lib/members.js').MembersData} */
  let data
  /** @type {string} */
  let secret
  /** @type {string} */
  let sitePassword
  try {
    data = loadMembers()
    secret = getSessionSecret()
    sitePassword = getSitePassword()
  } catch (error) {
    console.error(
      error instanceof ConfigError ? `[api/login] ${error.message}` : '[api/login] unexpected error',
    )
    return json({ error: MESSAGES.system }, 500)
  }

  // 密碼比對一律執行，避免以回應時間推測學號是否存在
  const passwordOk = safeEqual(password, sitePassword)
  const member = /^\d{8}$/.test(studentId) ? (data.members[studentId] ?? null) : null

  if (!passwordOk || !member) {
    recordFailure(ip)
    return json({ error: MESSAGES.invalid }, studentId && password ? 401 : 400)
  }

  const token = createSessionToken(studentId, secret)
  return json({ user: toProfile(member, data) }, 200, [
    ['Set-Cookie', sessionCookie(request, token)],
  ])
}
