import { LogOut } from 'lucide-react'
import type { CSSProperties } from 'react'
import { useState } from 'react'
import { NoBadge } from '@/components/ui/NoBadge'
import { useAuth } from '@/hooks/useAuth'
import type { AuthUser } from '@/types/auth'

const EMPTY = '—'

interface InfoCellProps {
  label: string
  value: string
  hint?: string
  /** 錯落進場序號（35ms 一格） */
  index: number
}

const staggerStyle = (index: number) => ({ '--i': Math.min(index, 4) }) as CSSProperties

function InfoCell({ label, value, hint, index }: InfoCellProps) {
  return (
    <div className="stagger-item min-w-0 px-3 py-3" style={staggerStyle(index)}>
      <dt className="meta text-ink-muted">{label}</dt>
      <dd className="mt-1 text-lg font-bold leading-tight text-ink">{value}</dd>
      {hint ? <p className="mt-0.5 text-xs text-ink-muted">{hint}</p> : null}
    </div>
  )
}

function roleTag(user: AuthUser): string {
  if (user.roleCategory === 'leader') return '隊輔 // LEADER'
  if (user.roleCategory === 'staff') return '幻影旅團 // STAFF'
  return 'HUNTER // 學員'
}

/** 我的獵人執照：只顯示登入者本人資料與同小隊隊輔姓名 */
export function HunterLicenseCard() {
  const { user, logout } = useAuth()
  const [loggingOut, setLoggingOut] = useState(false)

  if (!user) return null

  const hasSquad = user.roleCategory !== 'staff' && user.squad !== null

  async function handleLogout() {
    setLoggingOut(true)
    await logout()
  }

  return (
    <section className="border-b border-ink bg-paper px-4 py-5" aria-label="我的獵人執照">
      <div className="animate-rise border border-ink">
        {/* 標頭列 */}
        <div className="flex items-center justify-between gap-2 bg-ink px-3 py-2.5 text-paper">
          <div className="flex min-w-0 items-center gap-2">
            {hasSquad && user.squad ? (
              <NoBadge value={user.squad} inverted size="sm" />
            ) : (
              <NoBadge value="PT" inverted size="sm" />
            )}
            <span
              className={`meta truncate font-semibold ${
                user.roleCategory === 'student' ? 'text-paper' : 'border border-paper/70 px-1.5 py-0.5 text-paper'
              }`}
            >
              {roleTag(user)}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex min-h-[44px] shrink-0 items-center gap-1.5 border border-paper/50 px-3 text-sm font-bold text-paper hover:bg-paper hover:text-ink disabled:opacity-60"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            登出
          </button>
        </div>

        {/* 持照人 */}
        <div className="stagger-item border-b border-ink px-3 pt-3 pb-3" style={staggerStyle(0)}>
          <p className="meta text-ink-muted">LICENSE HOLDER // 持照人</p>
          <p className="mt-1 text-[30px] font-bold leading-tight text-ink">{user.name}</p>
          <p className="mt-0.5 text-sm font-medium text-ink-muted">{user.role}</p>
        </div>

        {/* 2×2 資訊網格 */}
        <dl className="grid grid-cols-2 divide-x divide-ink">
          {hasSquad ? (
            <InfoCell label="SQUAD // 所屬小隊" value={`第 ${user.squad} 小隊`} index={1} />
          ) : (
            <InfoCell label="ROLE // 身分" value={user.role} index={1} />
          )}
          <InfoCell label="BUS // 遊覽車" value={user.bus ? `${user.bus} 車` : EMPTY} index={2} />
        </dl>
        <dl className="grid grid-cols-2 divide-x divide-ink border-t border-ink">
          <InfoCell label="ROOM // 飯店房號" value={user.room ?? EMPTY} hint={user.room ? '第一碼為樓層' : undefined} index={3} />
          <InfoCell
            label="BBQ // 烤肉分組"
            value={user.bbqGroup ? `第 ${user.bbqGroup} 組` : EMPTY}
            hint="Day 2 午餐"
            index={4}
          />
        </dl>

        {/* 本隊隊輔 */}
        {hasSquad ? (
          <div className="stagger-item border-t border-ink bg-stone px-3 py-2.5" style={staggerStyle(5)}>
            <p className="text-sm font-bold text-ink">
              <span className="meta mr-2 font-semibold text-ink-muted">本隊隊輔</span>
              {user.leaders.length > 0 ? user.leaders.join('、') : EMPTY}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}
