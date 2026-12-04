import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { BlinkCaret } from '@/components/ui/BlinkCaret'
import { useAuth } from '@/hooks/useAuth'
import { useTime } from '@/hooks/useTime'

interface ProtectedRouteProps {
  children: ReactNode
}

/** 未登入導向 /login?from=原路徑（保留 ?previewTime=）；驗證中顯示載入畫面避免閃過登入頁 */
export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { status } = useAuth()
  const { previewRaw } = useTime()
  const location = useLocation()

  if (status === 'loading') {
    return (
      <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-3 px-4 text-center">
        <span className="font-display display-tight text-4xl font-bold">
          <span className="font-sans text-[0.78em] font-black">№</span> 115
        </span>
        <span className="meta text-ink-muted" role="status">
          VERIFYING LICENSE
          <BlinkCaret />
        </span>
      </div>
    )
  }

  if (status === 'unauthenticated') {
    const params = new URLSearchParams({ from: location.pathname })
    if (previewRaw) params.set('previewTime', previewRaw)
    return <Navigate to={`/login?${params.toString()}`} replace />
  }

  return children
}
