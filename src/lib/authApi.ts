import type { AuthUser, RoleCategory } from '@/types/auth'

export const LOGIN_FALLBACK_ERROR = '學號或密碼錯誤，請找隊輔確認'
export const NETWORK_ERROR = '連線失敗，請確認網路後再試，或找隊輔確認'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

const ROLE_CATEGORIES: readonly RoleCategory[] = ['student', 'leader', 'staff']

function stringOrNull(value: unknown): string | null {
  return typeof value === 'string' && value !== '' ? value : null
}

/** 把 API 回應收窄成 AuthUser；格式不符回傳 null */
export function parseAuthUser(value: unknown): AuthUser | null {
  if (!isRecord(value)) return null
  const { name, role, roleCategory, squad, bus, room, bbqGroup, leaders } = value
  if (typeof name !== 'string' || typeof role !== 'string') return null
  const category = ROLE_CATEGORIES.find((item) => item === roleCategory)
  if (!category) return null
  return {
    name,
    role,
    roleCategory: category,
    squad: typeof squad === 'number' && squad >= 1 && squad <= 6 ? squad : null,
    bus: bus === 'A' || bus === 'B' ? bus : null,
    room: stringOrNull(room),
    bbqGroup: stringOrNull(bbqGroup),
    leaders: Array.isArray(leaders) ? leaders.filter((item) => typeof item === 'string') : [],
  }
}

async function readJson(response: Response): Promise<Record<string, unknown>> {
  try {
    const data: unknown = await response.json()
    return isRecord(data) ? data : {}
  } catch {
    return {}
  }
}

/** GET /api/me：已登入回傳使用者，否則 null */
export async function fetchMe(): Promise<AuthUser | null> {
  const response = await fetch('/api/me', { credentials: 'same-origin', cache: 'no-store' })
  if (!response.ok) return null
  const data = await readJson(response)
  return parseAuthUser(data.user)
}

export async function postLogin(
  studentId: string,
  password: string,
): Promise<{ user: AuthUser } | { error: string }> {
  let response: Response
  try {
    response = await fetch('/api/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, password }),
    })
  } catch {
    return { error: NETWORK_ERROR }
  }
  const data = await readJson(response)
  const user = response.ok ? parseAuthUser(data.user) : null
  if (user) return { user }
  return { error: typeof data.error === 'string' ? data.error : LOGIN_FALLBACK_ERROR }
}

export async function postLogout(): Promise<void> {
  try {
    await fetch('/api/logout', { method: 'POST', credentials: 'same-origin' })
  } catch {
    // 離線時仍在前端清除狀態
  }
}
