export interface RuleSection {
  id: string
  number: string
  enTitle: string
  zhTitle: string
  tone: 'paper' | 'ink' | 'stone'
  items: readonly {
    text: string
    emphasis?: boolean
  }[]
}

export interface PackingGroup {
  id: string
  title: string
  subtitle: string
  items: readonly {
    id: string
    label: string
    note?: string
  }[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const HUNTER_RULES: readonly RuleSection[] = [
  {
    id: 'hotel',
    number: '01',
    enTitle: 'ACCOMMODATION',
    zhTitle: '飯店與住宿',
    tone: 'paper',
    items: [
      { text: '入住時間為 15:00 之後；第一天行李先寄放在飯店大廳，下午發房卡後才進房。' },
      { text: '第二天早上 07:50 集合時要帶著所有行李（退房時間為 11:00 前）。', emphasis: true },
      { text: '房間全面禁菸。', emphasis: true },
      {
        // TODO(現場更新): 確認第二天房卡交還方式後補充
        text: '房卡遺失要賠 600 元／張，請房長保管好；第二天房卡交還方式依現場隊輔公告為準。',
        emphasis: true,
      },
      { text: '飯店房號的第一碼是樓層。' },
      { text: '有事找飯店櫃檯請撥 9。' },
      {
        text: '飯店不提供一次性備品（牙刷、牙膏、刮鬍刀、梳子、浴帽），也不提供浴巾、毛巾、洗髮精，請務必自己帶。',
        emphasis: true,
      },
    ],
  },
  {
    id: 'dining',
    number: '02',
    enTitle: 'DINING',
    zhTitle: '用餐安排',
    tone: 'ink',
    items: [
      { text: '12/5 午餐：大本營便當。' },
      { text: '12/5 晚餐、12/6 早餐：麗景餐廳（飯店旁）。早餐時段 08:00～09:00。' },
      { text: '12/6 午餐：烤肉區烤肉（分組依個人獵人執照的烤肉組為準）。' },
    ],
  },
  {
    id: 'park',
    number: '03',
    enTitle: 'RESORT PARK',
    zhTitle: '園區安全',
    tone: 'stone',
    items: [
      { text: '垃圾和廚餘請丟到指定的垃圾區（大本營往下走）。' },
      { text: '園區的高爾夫球車是員工公務用，不能借、不能搭。', emphasis: true },
      { text: '貴重物品請隨身攜帶。' },
      { text: '身體不舒服、受傷、找不到路，隨時找隊輔或工作人員。', emphasis: true },
    ],
  },
  {
    id: 'rain',
    number: '04',
    enTitle: 'RAIN PLAN',
    zhTitle: '雨天備案',
    tone: 'paper',
    items: [
      { text: '是否啟動雨天備案，第一天 11:40 左右、第二天 07:20 左右決定，會由隊輔通知並同步於首頁公告。' },
      { text: '下雨時：關卡會集中到大本營和烤肉區；水仗取消，改成提早回房休息。', emphasis: true },
      { text: '請務必攜帶雨具。' },
    ],
  },
]

/**
 * 嚴格遵守 0.4 節：只放飯店必備與活動常規物品，絕不列出團康「前線支援」題目物品。
 */
export const PACKING_GROUPS: readonly PackingGroup[] = [
  {
    id: 'hotel-missing',
    title: '飯店不提供・一定要帶',
    subtitle: 'REQUIRED BY RESORT',
    items: [
      { id: 'towel', label: '毛巾、浴巾', note: '第一天水仗也需要，請放在行李最上面' },
      { id: 'toothbrush', label: '牙刷、牙膏' },
      { id: 'shampoo', label: '洗髮精、沐浴用品' },
      { id: 'grooming', label: '梳子、刮鬍刀', note: '有需要的人自備' },
    ],
  },
  {
    id: 'activity-gear',
    title: '活動需要',
    subtitle: 'ACTIVITY ESSENTIALS',
    items: [
      { id: 'clothes', label: '換洗衣物', note: '第一天有水仗，多帶一套' },
      { id: 'rain-gear', label: '雨具' },
      { id: 'power', label: '手機、充電線、行動電源' },
      { id: 'jacket', label: '外套', note: '12 月山區早晚溫差大' },
      { id: 'medicine', label: '個人藥品', note: '暈車藥等' },
    ],
  },
]

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-1',
    question: '幾點集合？在哪裡？',
    answer: '12/5（六）08:00 北商大門，08:30 準時發車。',
  },
  {
    id: 'faq-2',
    question: '我坐哪台車？',
    answer: '第 1～3 小隊坐 A 車，第 4～6 小隊坐 B 車（登入後也可在「執照」頁直接查看）。',
  },
  {
    id: 'faq-3',
    question: '行李放哪裡？',
    answer: '第一天放飯店大廳（一小隊一排），下午發房卡後拿回房間；第二天早上 07:50 放飯店旁的行李放置處。',
  },
  {
    id: 'faq-4',
    question: '飯店有毛巾嗎？',
    answer: '沒有，毛巾、浴巾、牙刷、牙膏、洗髮精都要自己帶。',
  },
  {
    id: 'faq-5',
    question: '房卡掉了怎麼辦？',
    answer: '馬上告訴隊輔，遺失要賠 600 元／張。',
  },
  {
    id: 'faq-6',
    question: '下雨怎麼辦？',
    answer: '活動照常，關卡集中到有遮蔽的大本營和烤肉區，水仗取消。會由隊輔通知並於首頁公告。',
  },
  {
    id: 'faq-7',
    question: '身體不舒服怎麼辦？',
    answer: '立刻告訴隊輔或任何工作人員。',
  },
  {
    id: 'faq-8',
    question: '什麼時候回到學校？',
    // TODO(現場更新): 確認回程下車地點後更新此回答
    answer: '12/6（日）16:30 發車，約 19:20 抵達（下車地點依現場隊輔公告為準），19:30 在 LINE 上回報簽退。',
  },
]
