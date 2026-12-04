/** 與 api/_lib/members.js 的 UserProfile 對齊（前端不可 import 後端檔案，故在此重複定義） */
export type RoleCategory = 'student' | 'leader' | 'staff'

export interface AuthUser {
  name: string
  role: string
  roleCategory: RoleCategory
  squad: number | null
  bus: 'A' | 'B' | null
  room: string | null
  bbqGroup: string | null
  leaders: string[]
}

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated'

export type LoginResult = { ok: true } | { ok: false; error: string }
