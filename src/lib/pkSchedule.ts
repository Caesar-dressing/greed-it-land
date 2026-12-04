import type { Dayjs } from 'dayjs'
import type { PkRoundTime, SquadRoundSlot } from '@/data/trials'
import { DAY2_PK_ROUNDS, DAY2_PK_ROUTES } from '@/data/trials'
import { isInRange, parseTaipei } from '@/lib/time'

export type PkPhase = 'before' | 'playing' | 'moving' | 'assembly' | 'after'

export interface PkStatus {
  phase: PkPhase
  /** playing：正在闖關的輪次；moving／assembly：剛結束的輪次 */
  currentRound: number | null
  /** 下一輪（before 時為第 1 輪；最後一輪之後為 null） */
  nextRound: number | null
  /** 目前階段結束的時間（ISO） */
  endsAt: string | null
}

/** 依目前時間計算 Day 2 小隊 PK 全場共用的輪次狀態（各隊輪次時間相同） */
export function getPkStatus(now: Dayjs, rounds: readonly PkRoundTime[] = DAY2_PK_ROUNDS): PkStatus {
  const first = rounds[0]
  const last = rounds[rounds.length - 1]
  if (!first || !last) return { phase: 'after', currentRound: null, nextRound: null, endsAt: null }

  const firstStart = parseTaipei(first.playStart)
  if (firstStart && now.isBefore(firstStart)) {
    return { phase: 'before', currentRound: null, nextRound: first.round, endsAt: first.playStart }
  }

  for (const round of rounds) {
    if (isInRange(now, round.playStart, round.playEnd)) {
      const hasNext = round.round < last.round
      return {
        phase: 'playing',
        currentRound: round.round,
        nextRound: hasNext ? round.round + 1 : null,
        endsAt: round.playEnd,
      }
    }
    if (isInRange(now, round.moveStart, round.moveEnd)) {
      const isLast = round.round === last.round
      return {
        phase: isLast ? 'assembly' : 'moving',
        currentRound: round.round,
        nextRound: isLast ? null : round.round + 1,
        endsAt: round.moveEnd,
      }
    }
  }

  return { phase: 'after', currentRound: null, nextRound: null, endsAt: null }
}

export type RoundDisplayState = 'upcoming' | 'live' | 'next' | 'done'

/** 路線表單列的視覺狀態 */
export function getRoundDisplayState(round: number, status: PkStatus): RoundDisplayState {
  switch (status.phase) {
    case 'before':
      return round === status.nextRound ? 'next' : 'upcoming'
    case 'after':
    case 'assembly':
      return 'done'
    case 'playing':
      if (round === status.currentRound) return 'live'
      return status.currentRound !== null && round < status.currentRound ? 'done' : 'upcoming'
    case 'moving':
      if (round === status.nextRound) return 'next'
      return status.currentRound !== null && round <= status.currentRound ? 'done' : 'upcoming'
  }
}

export function getSquadRoute(squadId: number): readonly SquadRoundSlot[] {
  return DAY2_PK_ROUTES[squadId] ?? []
}

/** 取得小隊在指定輪次的關卡 */
export function getSquadSlot(squadId: number, round: number | null): SquadRoundSlot | null {
  if (round === null) return null
  return getSquadRoute(squadId).find((slot) => slot.round === round) ?? null
}

export interface StationFocus {
  /** 正在闖關的關卡編號 */
  live: number | null
  /** 換場中或開始前要前往的關卡編號 */
  next: number | null
}

/** 小隊目前／下一個關卡（地圖標記與地點清單共用） */
export function getSquadStationFocus(now: Dayjs, squadId: number | null): StationFocus {
  if (!squadId) return { live: null, next: null }
  const status = getPkStatus(now)
  if (status.phase === 'playing') {
    return { live: getSquadSlot(squadId, status.currentRound)?.stationNumber ?? null, next: null }
  }
  if (status.phase === 'moving' || status.phase === 'before') {
    return { live: null, next: getSquadSlot(squadId, status.nextRound)?.stationNumber ?? null }
  }
  return { live: null, next: null }
}
