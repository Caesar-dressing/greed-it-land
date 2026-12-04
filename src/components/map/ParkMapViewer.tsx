import { Minus, Plus, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { TransformComponent, TransformWrapper, useControls } from 'react-zoom-pan-pinch'
import { StationMarkers } from '@/components/map/StationMarkers'
import { SITE_CONFIG } from '@/data/siteConfig'

function MapControls() {
  const { zoomIn, zoomOut, resetTransform } = useControls()
  const buttonClass =
    'flex min-h-[44px] items-center justify-center gap-1.5 bg-paper px-3 text-sm font-bold text-ink hover:bg-ink hover:text-paper'
  return (
    <div className="grid grid-cols-[1fr_1fr_1.4fr] divide-x divide-ink border-t border-ink">
      <button type="button" onClick={() => zoomIn()} className={buttonClass} aria-label="放大地圖">
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => zoomOut()} className={buttonClass} aria-label="縮小地圖">
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => resetTransform()} className={buttonClass}>
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        RESET
      </button>
    </div>
  )
}

const GRID_COLS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const GRID_ROWS = ['01', '02', '03', '04', '05', '06']

/** public/map.jpg 尚未置入時的黑白瑞士網格佔位圖（不含任何地點標記） */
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
        PUBLIC/MAP.JPG
      </text>
    </svg>
  )
}

/** 可雙指縮放／拖曳的園區地圖；載入 /map.jpg 失敗時自動改用 SVG 佔位圖 */
export function ParkMapViewer() {
  const [imageFailed, setImageFailed] = useState(false)
  // 依圖片原始比例撐開容器，整張地圖一眼看完；預設值為目前園區地圖（1089×1202），避免載入時版面跳動
  const [imageRatio, setImageRatio] = useState(1089 / 1202)

  return (
    <div className="border border-ink bg-paper">
      <TransformWrapper minScale={1} maxScale={5} initialScale={1} centerOnInit>
        <div
          className={`w-full overflow-hidden bg-stone/30 ${imageFailed ? 'h-[300px]' : 'max-h-[70dvh]'}`}
          style={imageFailed ? undefined : { aspectRatio: imageRatio }}
        >
          <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }} contentStyle={{ width: '100%' }}>
            {imageFailed ? (
              <MapPlaceholderSvg />
            ) : (
              /* 園方彩色地圖轉成黑白並與暖米白底相乘，融入炭黑／米白／石灰色票，保留所有編號與地名 */
              <div className="relative isolate bg-paper">
                <img
                  src={SITE_CONFIG.mapImagePath}
                  alt="西湖渡假村園區地圖"
                  className="block h-auto w-full contrast-[1.12] grayscale mix-blend-multiply"
                  draggable={false}
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget
                    if (naturalWidth > 0 && naturalHeight > 0) setImageRatio(naturalWidth / naturalHeight)
                  }}
                  onError={() => setImageFailed(true)}
                />
                {/* 關卡標記：12/6 09:00 前不渲染 */}
                <StationMarkers />
              </div>
            )}
          </TransformComponent>
        </div>
        <MapControls />
      </TransformWrapper>
      <p className="meta border-t border-ink bg-paper px-3 py-1.5 text-ink-muted">
        地圖來源：西湖渡假村・雙指縮放・單指拖曳
      </p>
    </div>
  )
}
