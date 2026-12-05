export type LocationCategory = 'public' | 'station'

export interface ParkLocation {
  id: string
  name: string
  mapCode?: string
  category: LocationCategory
  /** Day 1 使用說明（嚴禁出現第幾關字樣，避免洩漏副線找關卡） */
  day1Usage: string
  /** Day 2 09:00 解鎖後的使用說明 */
  day2Usage?: string
  note?: string
  stationNumber?: number
  /**
   * 在 public/map.webp 上的位置（佔圖片寬／高的百分比，左上為 0）。
   * 換新地圖時要重新對位；只有關卡位置使用，且 12/6 09:00 前不會渲染。
   */
  mapPosition?: { x: number; y: number }
}

export const PARK_LOCATIONS: readonly ParkLocation[] = [
  {
    id: 'hotel-entrance',
    name: '飯店門口',
    category: 'public',
    day1Usage: '第一天下車、第二天 16:30 上車',
  },
  {
    id: 'hotel-lobby',
    name: '飯店大廳',
    category: 'public',
    day1Usage: '第一天行李寄放、18:50 晚會前集合',
  },
  {
    id: 'luggage-area',
    name: '飯店旁行李放置處',
    category: 'public',
    day1Usage: '第二天早上 07:50 放行李、16:20 領取行李',
    note: '現場會有學校名稱標示',
  },
  {
    id: 'base-camp',
    name: '大本營',
    category: 'public',
    day1Usage: '開幕、團康、午餐、規則說明、水仗、閉幕',
    day2Usage: '開幕、團康、午餐、規則說明、水仗、閉幕、第六關',
    note: '有棚子、有插座',
  },
  {
    id: 'lijing-restaurant',
    name: '麗景餐廳',
    category: 'public',
    day1Usage: '第一天晚餐、第二天早餐（08:00～09:00）',
    note: '在飯店旁',
  },
  {
    id: 'meeting-room',
    name: '會議室',
    category: 'public',
    day1Usage: '第一天 19:30 晚會、21:15 發宵夜',
  },
  {
    id: 'bbq-area',
    name: '烤肉區',
    category: 'public',
    day1Usage: '第二天 11:30 烤肉',
    note: '有遮雨',
  },
  {
    id: 'trash-area',
    name: '垃圾區',
    category: 'public',
    day1Usage: '丟垃圾、廚餘',
    note: '大本營往下走',
  },
  /** 以下為關卡位置：僅於 Day 2 09:00 之後解鎖顯示 */
  {
    id: 'station-1',
    name: '地點 17',
    mapCode: '17',
    category: 'station',
    stationNumber: 1,
    mapPosition: { x: 64.83, y: 54.24 },
    day1Usage: '第一關',
  },
  {
    id: 'station-2',
    name: '巨蛋會議廳後方',
    mapCode: '巨蛋後方',
    category: 'station',
    stationNumber: 2,
    mapPosition: { x: 70.52, y: 59.23 },
    day1Usage: '第二關',
  },
  {
    id: 'station-3',
    name: '地點 22',
    mapCode: '22',
    category: 'station',
    stationNumber: 3,
    mapPosition: { x: 46.1, y: 50.58 },
    day1Usage: '第三關',
  },
  {
    id: 'station-4',
    name: '地點 14',
    mapCode: '14',
    category: 'station',
    stationNumber: 4,
    mapPosition: { x: 56.2, y: 49.08 },
    day1Usage: '第四關',
  },
  {
    id: 'station-5',
    name: '地點 34',
    mapCode: '34',
    category: 'station',
    stationNumber: 5,
    mapPosition: { x: 29.94, y: 49.25 },
    day1Usage: '第五關',
  },
  {
    id: 'station-6',
    name: '大本營',
    mapCode: '大本營',
    category: 'station',
    stationNumber: 6,
    mapPosition: { x: 67.22, y: 56.82 },
    day1Usage: '第六關',
    note: '巨蛋會議廳與地點 17 之間的棚子',
  },
]
