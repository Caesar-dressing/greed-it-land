/** 驗證／載入中的打字機游標（減少動態時靜止） */
export function BlinkCaret() {
  return <span className="ml-1 inline-block h-[1em] w-[0.55em] animate-caret bg-current align-[-0.15em]" aria-hidden="true" />
}
