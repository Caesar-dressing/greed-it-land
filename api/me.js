import {
  clearSessionCookie,
  getSessionSecret,
  readCookie,
  SESSION_COOKIE,
  verifySessionToken,
} from './_lib/auth.js'
import { json, MESSAGES } from './_lib/http.js'
import { ConfigError, loadMembers, toProfile } from './_lib/members.js'

/**
 * GET /api/me：只回傳登入者本人資料，未登入 401
 * @param {Request} request
 * @returns {Response}
 */
export function GET(request) {
  /** @type {import('./_lib/members.js').MembersData} */
  let data
  /** @type {string} */
  let secret
  try {
    data = loadMembers()
    secret = getSessionSecret()
  } catch (error) {
    console.error(
      error instanceof ConfigError ? `[api/me] ${error.message}` : '[api/me] unexpected error',
    )
    return json({ error: MESSAGES.system }, 500)
  }

  const token = readCookie(request, SESSION_COOKIE)
  const studentId = verifySessionToken(token, secret)
  const member = studentId ? (data.members[studentId] ?? null) : null

  if (!member) {
    /** @type {Array<[string, string]>} */
    const headers = token ? [['Set-Cookie', clearSessionCookie(request)]] : []
    return json({ error: MESSAGES.unauthenticated }, 401, headers)
  }
  return json({ user: toProfile(member, data) }, 200)
}
