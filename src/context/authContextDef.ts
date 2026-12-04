import { createContext } from 'react'
import type { AuthStatus, AuthUser, LoginResult } from '@/types/auth'

export interface AuthContextValue {
  status: AuthStatus
  user: AuthUser | null
  login: (studentId: string, password: string) => Promise<LoginResult>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
