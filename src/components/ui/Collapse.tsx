import type { ReactNode } from 'react'

interface CollapseProps {
  open: boolean
  id?: string
  children: ReactNode
}

/**
 * 平滑展開／收合容器（grid-template-rows 過渡）。
 * 收合時以 inert 移出焦點順序與無障礙樹；只用於可公開內容（時間鎖內容仍需條件渲染）。
 */
export function Collapse({ open, id, children }: CollapseProps) {
  return (
    <div id={id} className="disclosure" data-open={open} inert={!open}>
      <div className="disclosure-fade">{children}</div>
    </div>
  )
}
