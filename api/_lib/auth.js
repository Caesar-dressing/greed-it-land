import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { ConfigError } from './members.js'

export const SESSION_COOKIE = 'greed_session'
/** 登入有效期限：2026/12/7 23:59:59（台北時間） */
export const SESSION_EXPIRES_AT = Date.parse('2026-12-07T23:59:59+08:00')

/** @returns {string} */
export function getSitePassword() {
  const value = process.env.SITE_PASSWORD
  if (!value) throw new ConfigError('SITE_PASSWORD is not set')
  return value
}

/** @returns {string} */
export function getSessionSecret() {
  const value = process.env.SESSION_SECRET
  if (!value || value.length < 32) {
    throw new ConfigError('SESSION_SECRET is missing or shorter than 32 characters')
  }
  return value
}

/**
 * 以 SHA-256 摘要後恆定時間比對，避免計時攻擊與長度不同時拋錯
 * @param {string} input
 * @param {string} expected
 * @returns {boolean}
 */
export function safeEqual(input, expected) {
  const a = createHash('sha256').update(input, 'utf8').digest()
  const b = createHash('sha256').update(expected, 'utf8').digest()
  return timingSafeEqual(a, b)
}

/**
 * @param {string} payload
 * @param {string} secret
 * @returns {string}
 */
function sign(payload, secret) {
  return createHmac('sha256', secret).update(payload).digest('base64url')
}

/**
 * Token：base64url(JSON{sid,exp}).base64url(HMAC-SHA256)
 * @param {string} studentId
 * @param {string} secret
 * @returns {string}
 */
export function createSessionToken(studentId, secret) {
  const payload = Buffer.from(
    JSON.stringify({ sid: studentId, exp: Math.floor(SESSION_EXPIRES_AT / 1000) }),
  ).toString('base64url')
  return `${payload}.${sign(payload, secret)}`
}

/**
 * 驗簽並檢查到期；任何異常都回傳 null
 * @param {string | null} token
 * @param {string} secret
 * @param {number} [nowMs]
 * @returns {string | null} studentId
 */
export function verifySessionToken(token, secret, nowMs = Date.now()) {
  if (!token) return null
  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [payload, signature] = parts
  if (!payload || !signature) return null
  if (!safeEqual(signature, sign(payload, secret))) return null
  try {
    /** @type {unknown} */
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (typeof data !== 'object' || data === null) return null
    const { sid, exp } = /** @type {{ sid?: unknown, exp?: unknown }} */ (data)
    if (typeof sid !== 'string' || typeof exp !== 'number') return null
    if (nowMs >= exp * 1000) return null
    return sid
  } catch {
    return null
  }
}

/**
 * @param {Request} request
 * @param {string} name
 * @returns {string | null}
 */
export function readCookie(request, name) {
  const header = request.headers.get('cookie')
  if (!header) return null
  for (const part of header.split(';')) {
    const index = part.indexOf('=')
    if (index === -1) continue
    if (part.slice(0, index).trim() === name) return part.slice(index + 1).trim()
  }
  return null
}

/**
 * HTTPS 或 Vercel／正式環境才加 Secure（本機 http://localhost 開發仍可寫入）
 * @param {Request} request
 * @returns {boolean}
 */
function isSecureRequest(request) {
  if (process.env.NODE_ENV === 'production' || process.env.VERCEL === '1') return true
  if (request.headers.get('x-forwarded-proto') === 'https') return true
  return new URL(request.url).protocol === 'https:'
}

/**
 * @param {Request} request
 * @param {string} token
 * @returns {string}
 */
export function sessionCookie(request, token) {
  const parts = [
    `${SESSION_COOKIE}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Expires=${new Date(SESSION_EXPIRES_AT).toUTCString()}`,
  ]
  if (isSecureRequest(request)) parts.push('Secure')
  return parts.join('; ')
}

/**
 * @param {Request} request
 * @returns {string}
 */
export function clearSessionCookie(request) {
  const parts = [`${SESSION_COOKIE}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0']
  if (isSecureRequest(request)) parts.push('Secure')
  return parts.join('; ')
}
