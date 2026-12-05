import { Maximize2 } from 'lucide-react'
import { useCallback, useState } from 'react'
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch'
import { StationMarkers } from '@/components/map/StationMarkers'
import { FullscreenViewer } from '@/components/ui/FullscreenViewer'
import { SITE_CONFIG } from '@/data/siteConfig'

const { width: MAP_WIDTH, height: MAP_HEIGHT } = SITE_CONFIG.mapImageSize

const GRID_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const GRID_ROWS = ['01', '02', '03', '04', '05', '06']

/** 地圖圖片載入失敗時的黑白瑞士網格佔位圖（不含任何地點標記） */
function MapPlaceholderSvg() {
  return (
    <svg
      viewBox="0 0 800 600"
      className="block h-auto w-full"
      role="img"
      aria-label="園區地圖影像待置入的佔位圖"
    >
      <rect width="800" height="600" fill="#F2EFE9" />
      {GRID_COLS.map((col, i) => (
        <g key={col}>
          <line x1={i * 100} y1="0" x2={i * 100} y2="600" stroke="#141414" strokeOpacity="0.22" strokeWidth="1" />
          <text x={i * 100 + 8} y="20" fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#524E48">
            {col}
          </text>
        </g>
      ))}
      {GRID_ROWS.map((row, i) => (
        <g key={row}>
          <line x1="0" y1={i * 100} x2="800" y2={i * 100} stroke="#141414" strokeOpacity="0.22" strokeWidth="1" />
          <text x="8" y={i * 100 + 40} fontFamily="IBM Plex Mono, monospace" fontSize="13" fill="#524E48">
            {row}
          </text>
        </g>
      ))}
      <rect x="0.5" y="0.5" width="799" height="599" fill="none" stroke="#141414" strokeWidth="1" />
      {/* 指北標記 */}
      <g transform="translate(720 90)">
        <circle r="34" fill="none" stroke="#141414" strokeWidth="1" />
        <path d="M0 -26 L9 8 L0 2 L-9 8 Z" fill="#141414" />
        <text y="26" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="14" fill="#141414">
          N
        </text>
      </g>
      <rect x="160" y="230" width="480" height="140" fill="#141414" />
      <text x="400" y="290" textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight="700" fontSize="34" fill="#F2EFE9">
        WEST LAKE RESORT // GREED IT LAND
      </text>
      <text x="400" y="334" textAnchor="middle" fontFamily="Noto Sans TC, sans-serif" fontWeight="700" fontSize="22" fill="#C7C1B8">
        西湖渡假村・園區地圖影像待置入
      </text>
      <text x="792" y="590" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="12" fill="#524E48">
        MAP IMAGE
      </text>
    </svg>
  )
}

interface MapLayerProps {
  onError?: () => void
}

/** 彩色園區地圖＋關卡標記（標記以圖片寬高百分比定位，12/6 09:00 前不渲染） */
function MapLayer({ onError }: MapLayerProps) {
  return (
    <div className="relative">
      <img
        src={SITE_CONFIG.mapImagePath}
        alt="西湖渡假村園區地圖"
        width={MAP_WIDTH}
        height={MAP_HEIGHT}
        className="block h-auto w-full"
        draggable={false}
        onError={onError}
      />
      <StationMarkers />
    </div>
  )
}

/** 園區地圖：頁面上完整顯示，點地圖或下方按鈕開啟全螢幕（雙指縮放、單指拖曳，與照片提示相同） */
export function ParkMapViewer() {
  const [imageFailed, setImageFailed] = useState(false)
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  if (imageFailed) {
    return (
      <div className="border border-ink bg-paper">
        <MapPlaceholderSvg />
      </div>
    )
  }

  return (
    <div className="border border-ink bg-paper">
      {/* 頁面上的地圖不攔截拖曳，捲動頁面不會卡住；TransformWrapper 只提供關卡標記 KeepScale 需要的環境 */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="全螢幕放大園區地圖"
        className="block w-full cursor-zoom-in"
      >
        <TransformWrapper disabled>
          <TransformComponent wrapperStyle={{ width: '100%' }} contentStyle={{ width: '100%' }}>
            <MapLayer onError={() => setImageFailed(true)} />
          </TransformComponent>
        </TransformWrapper>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex min-h-[44px] w-full items-center justify-center gap-1.5 border-t border-ink bg-paper px-3 text-sm font-bold text-ink hover:bg-ink hover:text-paper"
      >
        <Maximize2 className="h-4 w-4" aria-hidden="true" />
        全螢幕放大地圖
      </button>
      <p className="meta border-t border-ink bg-paper px-3 py-1.5 text-ink-muted">
        地圖來源：西湖渡假村・點地圖可放大
      </p>

      {open ? (
        <FullscreenViewer kicker="MAP // 園區地圖" title="西湖渡假村" label="園區地圖放大檢視" onClose={close}>
          {/* 依圖片比例縮放到剛好放進畫面：直式手機以寬度為準、橫式或電腦以高度為準 */}
          <div className="flex h-full w-full items-center justify-center">
            <div
              className="flex h-full max-w-full items-center"
              style={{ aspectRatio: `${MAP_WIDTH} / ${MAP_HEIGHT}` }}
            >
              <div className="w-full">
                <MapLayer />
              </div>
            </div>
          </div>
        </FullscreenViewer>
      ) : null}
    </div>
  )
}
