export type SquadId = 1 | 2 | 3 | 4 | 5 | 6
export type Bus = 'A' | 'B'

export const SQUAD_IDS: readonly SquadId[] = [1, 2, 3, 4, 5, 6]

export function isSquadId(value: number | null): value is SquadId {
  return value !== null && Number.isInteger(value) && value >= 1 && value <= 6
}

/** A 車：第 1～3 小隊／B 車：第 4～6 小隊 */
export function busForSquad(id: SquadId): Bus {
  return id <= 3 ? 'A' : 'B'
}
