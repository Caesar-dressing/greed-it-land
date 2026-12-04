import { useContext } from 'react'
import { SquadContext } from '@/context/squadContextDef'

export function useSquad() {
  const ctx = useContext(SquadContext)
  if (!ctx) {
    throw new Error('useSquad must be used within SquadProvider')
  }
  return ctx
}
