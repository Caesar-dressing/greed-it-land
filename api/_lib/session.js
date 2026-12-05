import { getSessionSecret, readCookie, SESSION_COOKIE, verifySessionToken } from './auth.js'
import { loadMembers, roleCategoryOf } from './members.js'

/**
 * 由登入 Cookie 找出目前登入者；未登入或名單已無此人回傳 null。
 * 名單或密鑰設定有誤時會拋出 ConfigError，由呼叫端回 500。
 * @param {Request} request
 * @returns {{ studentId: string, member: import('./members.js').MemberRecord, roleCategory: import('./members.js').RoleCategory } | null}
 */
export function getSessionMember(request) {
  const data = loadMembers()
  const secret = getSessionSecret()
  const studentId = verifySessionToken(readCookie(request, SESSION_COOKIE), secret)
  const member = studentId ? (data.members[studentId] ?? null) : null
  if (!studentId || !member) return null
  return { studentId, member, roleCategory: roleCategoryOf(member.role) }
}
