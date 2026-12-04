import { Bus as BusIcon } from 'lucide-react'
import { useSquad } from '@/hooks/useSquad'
import { SQUAD_IDS } from '@/lib/squad'

/** 我的小隊 №01～№06 快速選擇（存在 localStorage，再點一次可取消） */
export function SquadPicker() {
  const { squadId, bus, setSquadId } = useSquad()

  return (
    <section className="border-b border-ink bg-paper px-4 py-5 text-ink">
      <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
        <div>
          <span className="meta text-ink-muted">MY SQUAD // 我的小隊</span>
          <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-tight">
            SELECT SQUAD
          </h2>
        </div>
        <span className="meta text-ink-muted">{squadId ? 'SAVED' : 'NOT SET'}</span>
      </div>

      <div className="grid grid-cols-3 border-t border-l border-ink" role="group" aria-label="選擇我的小隊">
        {SQUAD_IDS.map((id) => {
          const selected = squadId === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => setSquadId(selected ? null : id)}
              className={`flex min-h-[64px] flex-col items-start justify-between border-r border-b border-ink px-3 py-2 text-left ${
                selected ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-stone'
              }`}
            >
              <span className={`meta ${selected ? 'text-paper-muted' : 'text-ink-muted'}`}>
                {id <= 3 ? 'BUS A' : 'BUS B'}
              </span>
              <span className="font-display text-2xl font-bold leading-none tabular-nums">
                <span className="font-sans text-[0.7em] font-black">№</span>
                {String(id).padStart(2, '0')}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex min-h-[44px] items-center gap-3 border border-ink bg-stone px-3 py-2">
        <BusIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
        {squadId && bus ? (
          <p className="text-sm font-bold">
            第 {squadId} 小隊 → 搭乘 <span className="font-display text-lg">{bus} 車</span>
            <span className="ml-1 font-medium text-ink-muted">
              （{bus === 'A' ? '第 1～3 小隊' : '第 4～6 小隊'}）
            </span>
          </p>
        ) : (
          <p className="text-sm font-medium text-ink-muted">
            點選你的小隊，網站會記住並顯示你的遊覽車與晚會表演時段。
          </p>
        )}
      </div>
    </section>
  )
}
