import { BookOpen, Calendar, Compass, IdCard, Map } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const NAV_ITEMS = [
  { to: '/', label: '執照', en: 'ID', icon: IdCard, end: true },
  { to: '/schedule', label: '行程', en: 'TIME', icon: Calendar, end: false },
  { to: '/trials', label: '試煉', en: 'TRIAL', icon: Compass, end: false },
  { to: '/map', label: '地圖', en: 'MAP', icon: Map, end: false },
  { to: '/rules', label: '守則', en: 'RULE', icon: BookOpen, end: false },
] as const

export function BottomNav() {
  return (
    <nav
      aria-label="主導覽"
      className="fixed right-0 bottom-0 left-0 z-40 mx-auto w-full max-w-[480px] border-t border-x border-ink bg-paper"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="grid grid-cols-5 divide-x divide-ink">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          return (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    'flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-1 py-2 transition-colors',
                    isActive
                      ? 'bg-ink text-paper'
                      : 'bg-paper text-ink hover:bg-stone/40',
                  ].join(' ')
                }
              >
                <Icon className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                <span className="text-[12px] font-bold leading-tight tracking-wide">
                  {item.label}
                </span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
