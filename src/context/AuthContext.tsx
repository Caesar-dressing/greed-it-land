import type { ReactNode } from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from '@/context/authContextDef'
import { fetchMe, postLogin, postLogout } from '@/lib/authApi'
import type { AuthStatus, AuthUser, LoginResult } from '@/types/auth'

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')

  // 啟動時以 HttpOnly Cookie 向 /api/me 確認登入狀態
  useEffect(() => {
    let cancelled = false
    fetchMe()
      .then((me) => {
        if (cancelled) return
        setUser(me)
        setStatus(me ? 'authenticated' : 'unauthenticated')
      })
      .catch(() => {
        if (cancelled) return
        setUser(null)
        setStatus('unauthenticated')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (studentId: string, password: string): Promise<LoginResult> => {
    const result = await postLogin(studentId, password)
    if ('user' in result) {
      setUser(result.user)
      setStatus('authenticated')
      return { ok: true }
    }
    return { ok: false, error: result.error }
  }, [])

  const logout = useCallback(async () => {
    await postLogout()
    setUser(null)
    setStatus('unauthenticated')
  }, [])

  const value = useMemo(() => ({ status, user, login, logout }), [status, user, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
