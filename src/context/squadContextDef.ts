import { createContext } from 'react'
import type { Bus, SquadId } from '@/lib/squad'

export interface SquadContextValue {
  squadId: SquadId | null
  bus: Bus | null
  /** 學員／隊輔登入後鎖定為本人小隊，不可手動切換 */
  isLocked: boolean
  setSquadId: (id: SquadId | null) => void
}

export const SquadContext = createContext<SquadContextValue | null>(null)
