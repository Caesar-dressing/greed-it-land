import type { ReactNode } from 'react'
import { useCallback, useMemo, useState } from 'react'
import { SquadContext } from '@/context/squadContextDef'
import type { SquadId } from '@/lib/squad'
import { busForSquad, isSquadId } from '@/lib/squad'
import { loadSquadId, saveSquadId } from '@/lib/storage'

interface SquadProviderProps {
  children: ReactNode
}

export function SquadProvider({ children }: SquadProviderProps) {
  const [squadId, setSquadState] = useState<SquadId | null>(() => {
    const stored = loadSquadId()
    return isSquadId(stored) ? stored : null
  })

  const setSquadId = useCallback((id: SquadId | null) => {
    setSquadState(id)
    saveSquadId(id)
  }, [])

  const value = useMemo(
    () => ({ squadId, bus: squadId ? busForSquad(squadId) : null, setSquadId }),
    [squadId, setSquadId],
  )

  return <SquadContext.Provider value={value}>{children}</SquadContext.Provider>
}
