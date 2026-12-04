/** 同一 IP 每分鐘最多 10 次登入失敗（in-memory，僅在單一 Function 實例內有效） */
export const WINDOW_MS = 60_000
export const MAX_FAILURES = 10

/** @type {Map<string, number[]>} */
const failures = new Map()

/**
 * @param {string} ip
 * @param {number} now
 * @returns {number[]}
 */
function recent(ip, now) {
  const list = (failures.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (list.length > 0) failures.set(ip, list)
  else failures.delete(ip)
  return list
}

/**
 * @param {string} ip
 * @param {number} [now]
 * @returns {boolean}
 */
export function isRateLimited(ip, now = Date.now()) {
  return recent(ip, now).length >= MAX_FAILURES
}

/**
 * @param {string} ip
 * @param {number} [now]
 */
export function recordFailure(ip, now = Date.now()) {
  const list = recent(ip, now)
  list.push(now)
  failures.set(ip, list)
}
