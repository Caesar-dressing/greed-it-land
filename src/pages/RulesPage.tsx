import { Check, Minus, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { NoBadge } from '@/components/ui/NoBadge'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FAQ_ITEMS, HUNTER_RULES, PACKING_GROUPS } from '@/data/rules'
import { loadPackingState, savePackingState } from '@/lib/storage'

type RulesTab = 'rules' | 'packing' | 'faq'

export function RulesPage() {
  const [activeTab, setActiveTab] = useState<RulesTab>('rules')
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => loadPackingState())
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null)

  useEffect(() => {
    savePackingState(checkedMap)
  }, [checkedMap])

  const totalPackingCount = useMemo(
    () => PACKING_GROUPS.reduce((sum, group) => sum + group.items.length, 0),
    [],
  )

  const checkedCount = useMemo(
    () =>
      PACKING_GROUPS.reduce(
        (sum, group) => sum + group.items.filter((item) => checkedMap[item.id]).length,
        0,
      ),
    [checkedMap],
  )

  const toggleItem = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const resetPacking = () => {
    setCheckedMap({})
  }

  return (
    <div>
      <SectionHeader
        index="05"
        enTitle="RULES"
        zhTitle="獵人守則"
        metaRight="PUBLIC // 免登入可查"
        tone="ink"
      />

      {/* 頁內 3 分頁切換列 */}
      <div
        role="tablist"
        aria-label="守則分頁"
        className="sticky top-0 z-20 grid grid-cols-3 divide-x divide-ink border-b border-ink bg-paper"
      >
        {(
          [
            { id: 'rules', label: '注意事項', en: 'GUIDE' },
            { id: 'packing', label: '攜帶清單', en: `${checkedCount}/${totalPackingCount}` },
            { id: 'faq', label: '新手 Q&A', en: 'FAQ' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`min-h-[50px] px-2 py-2 text-center transition-colors ${
              activeTab === tab.id
                ? 'bg-ink text-paper'
                : 'bg-paper text-ink hover:bg-stone/40'
            }`}
          >
            <span className="meta block opacity-75">{tab.en}</span>
            <span className="text-sm font-bold">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: 獵人守則（注意事項） */}
      {activeTab === 'rules' ? (
        <div className="divide-y divide-ink">
          {HUNTER_RULES.map((section) => {
            const isInk = section.tone === 'ink'
            const isStone = section.tone === 'stone'
            const sectionBg = isInk
              ? 'bg-ink text-paper'
              : isStone
                ? 'bg-stone text-ink'
                : 'bg-paper text-ink'

            return (
              <section key={section.id} className={`px-4 py-5 ${sectionBg}`}>
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-current/25 pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <NoBadge value={section.number} inverted={isInk} size="sm" />
                    <h2 className="text-lg font-bold">{section.zhTitle}</h2>
                  </div>
                  <span className={`meta ${isInk ? 'text-paper-muted' : 'text-ink-muted'}`}>
                    {section.enTitle}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {section.items.map((item) => (
                    <li
                      key={item.text}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed"
                    >
                      <span
                        className={`mt-2 inline-block h-1.5 w-1.5 shrink-0 ${
                          item.emphasis
                            ? 'bg-alert'
                            : isInk
                              ? 'bg-paper'
                              : 'bg-ink'
                        }`}
                        aria-hidden="true"
                      />
                      <span className={item.emphasis ? 'font-bold' : ''}>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )
          })}
        </div>
      ) : null}

      {/* TAB 2: 攜帶物品清單（localStorage 持久化） */}
      {activeTab === 'packing' ? (
        <div className="bg-paper">
          {/* 完成進度列 */}
          <div className="border-b border-ink bg-stone px-4 py-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="meta text-ink-muted">CHECKLIST PROGRESS</span>
                <p className="font-display text-2xl font-bold leading-tight tabular-nums">
                  {String(checkedCount).padStart(2, '0')} / {String(totalPackingCount).padStart(2, '0')}{' '}
                  <span className="text-sm font-sans font-bold">項已準備</span>
                </p>
              </div>
              <button
                type="button"
                onClick={resetPacking}
                className="inline-flex min-h-[40px] items-center gap-1.5 border border-ink bg-paper px-3 py-1.5 text-xs font-bold text-ink hover:bg-ink hover:text-paper"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                重置勾選
              </button>
            </div>

            <div className="mt-3 h-2 w-full border border-ink bg-paper">
              <div
                className="h-full bg-ink transition-all duration-200"
                style={{
                  width: `${totalPackingCount > 0 ? Math.round((checkedCount / totalPackingCount) * 100) : 0}%`,
                }}
              />
            </div>
          </div>

          <div className="divide-y divide-ink">
            {PACKING_GROUPS.map((group) => (
              <section key={group.id} className="px-4 py-5">
                <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
                  <h2 className="text-base font-bold text-ink">{group.title}</h2>
                  <span className="meta text-ink-muted">{group.subtitle}</span>
                </div>

                <ul className="divide-y divide-ink/20 border border-ink">
                  {group.items.map((item) => {
                    const checked = Boolean(checkedMap[item.id])
                    return (
                      <li key={item.id}>
                        <label className="flex min-h-[52px] cursor-pointer items-start gap-3 px-3.5 py-3 hover:bg-stone/25">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleItem(item.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-ink ${
                              checked ? 'bg-ink text-paper' : 'bg-paper text-transparent'
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" strokeWidth={3} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-[15px] font-bold leading-snug ${
                                checked ? 'text-ink-muted line-through' : 'text-ink'
                              }`}
                            >
                              {item.label}
                            </span>
                            {item.note ? (
                              <span className="mt-0.5 block text-xs text-ink-muted">
                                {item.note}
                              </span>
                            ) : null}
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : null}

      {/* TAB 3: 新手獵人 Q&A */}
      {activeTab === 'faq' ? (
        <section className="px-4 py-5">
          <div className="mb-3 flex items-end justify-between border-b border-ink pb-2">
            <h2 className="text-base font-bold text-ink">新手獵人 Q&A</h2>
            <span className="meta text-ink-muted">{FAQ_ITEMS.length} QUESTIONS</span>
          </div>

          <div className="divide-y divide-ink border border-ink">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqId === faq.id
              return (
                <div key={faq.id} className="bg-paper">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className={`flex min-h-[54px] w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors ${
                      isOpen ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-stone/30'
                    }`}
                  >
                    <span className="flex items-baseline gap-2.5">
                      <span
                        className={`meta shrink-0 ${
                          isOpen ? 'text-paper-muted' : 'text-ink-muted'
                        }`}
                      >
                        Q{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[15px] font-bold leading-snug">{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen ? (
                    <div className="border-t border-ink/20 bg-stone/30 px-4 py-3.5 text-[15px] leading-relaxed text-ink">
                      {faq.answer}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </section>
      ) : null}
    </div>
  )
}
