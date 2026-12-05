export const SITE_CONFIG = {
  eventName: 'Greed IT Land',
  eventCode: '115 ORIENTATION',
  eventSubtitle: '115 外迎學員手冊',
  dateRangeLabel: '2026.12.05 (六) — 12.06 (日)',
  venue: '西湖渡假村',
  timezone: 'Asia/Taipei',

  /**
   * 【現場即時開關】啟動雨天備案：
   * 改成 true 並 git push，約 30–60 秒後全站自動顯示暗紅雨天橫幅，並於行程頁標記水仗取消。
   */
  rainPlanActive: false,
  rainBannerTitle: '雨天備案啟動',
  rainBannerBody:
    '今天啟動雨天備案：關卡集中至大本營與烤肉區進行，第一天水仗取消（改為提早發房卡回房休息）。請隨身攜帶雨具並聽從隊輔指示。',

  /**
   * 【園區地圖圖片路徑】
   * 園區地圖放在 public/map.webp；換圖時要同步修改 mapImagePath、mapImageSize，
   * 並確認 src/data/locations.ts 的 mapPosition 仍對得上；
   * 尚未放圖時，地圖頁會自動降級顯示黑白瑞士風 SVG 佔位框架。
   */
  mapImagePath: '/map.webp',
  /** 地圖原始像素尺寸：用來預留版面與全螢幕檢視時的比例 */
  mapImageSize: { width: 1088, height: 1202 },

  /** 關鍵時間點（嚴格鎖定 Asia/Taipei UTC+8） */
  departureAt: '2026-12-05T08:00:00+08:00',
  busDepartAt: '2026-12-05T08:30:00+08:00',
  eventEndAt: '2026-12-06T19:30:00+08:00',

  unlockTimes: {
    day1BonusStation: '2026-12-05T15:00:00+08:00',
    day2StationsAndPk: '2026-12-06T09:00:00+08:00',
    day2FinalTrial: '2026-12-06T14:00:00+08:00',
  },

  basicInfo: [
    { label: '活動日期', value: '2026/12/5（六）～ 12/6（日）' },
    { label: '活動地點', value: '西湖渡假村' },
    { label: '出發集合', value: '12/5（六）08:00 北商大門（08:30 準時發車）' },
    { label: '遊覽車分配', value: 'A 車：第 1～3 小隊 ／ B 車：第 4～6 小隊' },
    {
      label: '回程時間',
      // TODO(現場更新): 確認回程下車地點後可補在括號內
      value: '12/6（日）16:30 飯店大門口上車，約 19:20 抵達（下車地點依現場隊輔公告為準）',
    },
    { label: '平安簽退', value: '12/6（日）19:30 於 LINE 群組回報' },
    { label: '小隊編制', value: '共 6 小隊，每隊 2 位隊輔' },
    { label: '飯店櫃檯', value: '房間內直撥 9' },
  ],
} as const
