/**
 * MEMBERS_JSON 結構（由 scripts/csv-to-members-json.mjs 產生，只存在於伺服器環境變數）：
 * { "leaders": { "1": ["姓名", "姓名"] }, "members": { "<學號>": MemberRecord } }
 *
 * @typedef {'A' | 'B'} Bus
 * @typedef {'student' | 'leader' | 'staff'} RoleCategory
 *
 * @typedef {Object} MemberRecord
 * @property {string} name
 * @property {string} role
 * @property {number | null} squad
 * @property {Bus | null} bus
 * @property {string | null} room
 * @property {string | null} bbqGroup
 *
 * @typedef {Object} MembersData
 * @property {Record<string, string[]>} leaders
 * @property {Record<string, MemberRecord>} members
 *
 * @typedef {Object} UserProfile
 * @property {string} name
 * @property {string} role
 * @property {RoleCategory} roleCategory
 * @property {number | null} squad
 * @property {Bus | null} bus
 * @property {string | null} room
 * @property {string | null} bbqGroup
 * @property {string[]} leaders
 */

export class ConfigError extends Error {}

/** @type {{ raw: string, data: MembersData } | null} */
let cache = null

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * @param {unknown} value
 * @returns {string | null}
 */
function optionalString(value) {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null
}

/**
 * @param {unknown} value
 * @returns {MemberRecord | null}
 */
function toMemberRecord(value) {
  if (!isObject(value) || typeof value.name !== 'string' || typeof value.role !== 'string') {
    return null
  }
  const rawSquad = value.squad
  const squad =
    typeof rawSquad === 'number' && Number.isInteger(rawSquad) && rawSquad >= 1 && rawSquad <= 6
      ? rawSquad
      : null
  const bus = value.bus === 'A' || value.bus === 'B' ? value.bus : null
  return {
    name: value.name,
    role: value.role,
    squad,
    bus,
    room: optionalString(value.room),
    bbqGroup: optionalString(value.bbqGroup),
  }
}

/**
 * 解析並快取 MEMBERS_JSON；缺少或格式損毀時拋出 ConfigError（訊息不含任何名單內容）
 * @returns {MembersData}
 */
export function loadMembers() {
  const raw = process.env.MEMBERS_JSON
  if (!raw) throw new ConfigError('MEMBERS_JSON is not set')
  if (cache && cache.raw === raw) return cache.data

  /** @type {unknown} */
  let parsed
  try {
    parsed = JSON.parse(raw)
  } catch {
    throw new ConfigError('MEMBERS_JSON is not valid JSON')
  }
  if (!isObject(parsed) || !isObject(parsed.members)) {
    throw new ConfigError('MEMBERS_JSON has an unexpected shape')
  }

  /** @type {Record<string, MemberRecord>} */
  const members = {}
  for (const [studentId, value] of Object.entries(parsed.members)) {
    const record = toMemberRecord(value)
    if (record && /^\d{8}$/.test(studentId)) members[studentId] = record
  }

  /** @type {Record<string, string[]>} */
  const leaders = {}
  if (isObject(parsed.leaders)) {
    for (const [squad, names] of Object.entries(parsed.leaders)) {
      if (Array.isArray(names)) {
        leaders[squad] = names.filter((name) => typeof name === 'string')
      }
    }
  }

  const data = { leaders, members }
  cache = { raw, data }
  return data
}

/**
 * @param {string} role
 * @returns {RoleCategory}
 */
export function roleCategoryOf(role) {
  if (role === '學員') return 'student'
  if (role === '隊輔') return 'leader'
  return 'staff'
}

/**
 * 只組出登入者本人資料＋同小隊隊輔姓名；絕不包含學號或備註
 * @param {MemberRecord} member
 * @param {MembersData} data
 * @returns {UserProfile}
 */
export function toProfile(member, data) {
  const roleCategory = roleCategoryOf(member.role)
  const squad = roleCategory === 'staff' ? null : member.squad
  return {
    name: member.name,
    role: member.role,
    roleCategory,
    squad,
    bus: member.bus,
    room: member.room,
    bbqGroup: member.bbqGroup,
    leaders: squad ? [...(data.leaders[String(squad)] ?? [])] : [],
  }
}
