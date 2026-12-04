import { Link } from 'react-router-dom'
import { ORGANIZER } from '@/data/privacy'

/** 全站頁尾：主辦單位與隱私權說明入口 */
export function SiteFooter() {
  return (
    <footer className="border-t border-ink bg-paper px-4 pt-4 pb-5 text-ink">
      <p className="meta text-ink-muted">ORGANIZER // 主辦單位</p>
      <p className="mt-1 text-sm font-bold">{ORGANIZER.name}</p>
      <p className="mt-0.5 text-xs text-ink-muted">
        IG {ORGANIZER.instagram}・{ORGANIZER.email}
      </p>
      <Link
        to="/privacy"
        className="mt-2 inline-flex min-h-[44px] items-center text-sm font-bold underline underline-offset-4"
      >
        隱私權與 Cookie 說明
      </Link>
    </footer>
  )
}
