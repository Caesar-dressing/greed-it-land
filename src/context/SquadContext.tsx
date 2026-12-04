import type { ReactNode } from 'react'
import { useCallback, useMemo, useState } from 'react'
import { SquadContext } from '@/context/squadContextDef'
import { useAuth } from '@/hooks/useAuth'
import type { SquadId } from '@/lib/squad'
import { busForSquad, isSquadId } from '@/lib/squad'
import { loadSquadId, saveSquadId } from '@/lib/storage'

interface SquadProviderProps {
  children: ReactNode
}

export function SquadProvider({ children }: SquadProviderProps) {
  const { user } = useAuth()
  const [manualSquadId, setManualSquadId] = useState<SquadId | null>(() => {
    const stored = loadSquadId()
    return isSquadId(stored) ? stored : null
  })

  // 學員／隊輔登入後直接套用本人小隊；工作人員或未登入時維持手動選擇（存 localStorage）
  const lockedSquadId =
    user && user.roleCategory !== 'staff' && isSquadId(user.squad) ? user.squad : null
  const squadId = lockedSquadId ?? manualSquadId
  const isLocked = lockedSquadId !== null

  const setSquadId = useCallback(
    (id: SquadId | null) => {
      if (isLocked) return
      setManualSquadId(id)
      saveSquadId(id)
    },
    [isLocked],
  )

  const value = useMemo(
    () => ({ squadId, bus: squadId ? busForSquad(squadId) : null, isLocked, setSquadId }),
    [squadId, isLocked, setSquadId],
  )

  return <SquadContext.Provider value={value}>{children}</SquadContext.Provider>
}
