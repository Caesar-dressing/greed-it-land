import { createContext } from 'react'
import type { Bus, SquadId } from '@/lib/squad'

export interface SquadContextValue {
  squadId: SquadId | null
  bus: Bus | null
  setSquadId: (id: SquadId | null) => void
}

export const SquadContext = createContext<SquadContextValue | null>(null)
