export type AnnouncementLevel = 'urgent' | 'normal' | 'rain'

export interface AnnouncementItem {
  id: string
  tag: string
  title: string
  body: string
  level: AnnouncementLevel
  pinned?: boolean
  /** 設為 false 可快速隱藏該則公告 */
  active: boolean
  /** 選填：於指定台北時間之後才顯示（ISO +08:00） */
  showFrom?: string
  /** 選填：於指定台北時間之後自動隱藏（ISO +08:00） */
  showUntil?: string
}

/**
 * 【旅團情報（公告）】
 * 現場發新公告只要在陣列最上方新增一筆物件並 git push 即可。
 */
export const ANNOUNCEMENTS: readonly AnnouncementItem[] = [
  {
    id: 'pre-departure',
    tag: '行前集合',
    title: '12/5（六）08:00 北商大門準時集合',
    body: '08:00 開始點名與發名牌，08:30 準時發車，請不要遲到！A 車為第 1～3 小隊，B 車為第 4～6 小隊。',
    level: 'urgent',
    pinned: true,
    active: true,
    showUntil: '2026-12-05T11:00:00+08:00',
  },
  {
    id: 'pre-packing',
    tag: '必帶提醒',
    title: '飯店不提供毛巾與盥洗用品',
    body: '飯店不提供浴巾、毛巾、牙刷、牙膏、洗髮精等備品，請務必自備。第一天下午有水仗，記得多帶一套換洗衣物並放在行李最上面。',
    level: 'normal',
    pinned: true,
    active: true,
    showUntil: '2026-12-05T16:30:00+08:00',
  },
  {
    id: 'd1-siege',
    tag: 'DAY 1 // 攻城',
    title: '13:30 攻城試煉正式開始',
    body: '各小隊請依集點卡規則挑戰關主，最後挑戰時間為 15:40。14:00 開放 BOSS 關，15:00 大本營開放 BONUS 關。',
    level: 'normal',
    active: true,
    showFrom: '2026-12-05T12:00:00+08:00',
    showUntil: '2026-12-05T15:50:00+08:00',
  },
  {
    id: 'd1-water',
    tag: 'DAY 1 // 水仗',
    title: '15:40 回飯店拿毛巾，16:00 大本營水仗',
    body: '請先回飯店拿毛巾與換洗衣物，16:00 於大本營集合進行水仗（若遇雨天則取消改為提早發房卡回房休息）。',
    level: 'normal',
    active: true,
    showFrom: '2026-12-05T15:20:00+08:00',
    showUntil: '2026-12-05T16:40:00+08:00',
  },
  {
    id: 'd1-party',
    tag: 'DAY 1 // 晚會',
    title: '18:50 飯店大廳集合，19:30 晚會開始',
    body: '集合後統一前往會議室。各小隊表演時間為 3 分鐘，表演前兩組會有工作人員提醒準備。',
    level: 'normal',
    active: true,
    showFrom: '2026-12-05T17:30:00+08:00',
    showUntil: '2026-12-05T21:30:00+08:00',
  },
  {
    id: 'd1-bedtime',
    tag: 'DAY 1 // 睡前',
    title: '明天 07:50 帶著全部行李集合',
    // TODO(現場更新): 確認房卡交還方式後更新此句
    body: '22:30 查房請留在房間內。明天早上 07:50 需帶齊所有行李至飯店旁行李放置處集合；房卡交還方式依現場隊輔公告為準（遺失須賠 600 元／張）。',
    level: 'urgent',
    active: true,
    showFrom: '2026-12-05T21:15:00+08:00',
    showUntil: '2026-12-06T08:10:00+08:00',
  },
  {
    id: 'd2-final',
    tag: 'DAY 2 // 最終試煉',
    title: '14:00 大本營集合，最終試煉即將展開',
    body: '最終試煉規則將於 14:00 現場公布，請準時至大本營集合聽取說明，找到理執活、取得真正的情報！',
    level: 'urgent',
    active: true,
    showFrom: '2026-12-06T13:30:00+08:00',
    showUntil: '2026-12-06T15:30:00+08:00',
  },
  {
    id: 'd2-checkout',
    tag: '回程簽退',
    title: '到家後請於 19:30 在 LINE 上回報簽退',
    body: '16:20 拿行李、16:30 飯店大門口準時上車，預計 19:20 抵達。安全到家後別忘了在 LINE 上回報簽退！',
    level: 'normal',
    active: true,
    showFrom: '2026-12-06T15:30:00+08:00',
  },
]
