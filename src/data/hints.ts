export interface HintItem {
  id: string
  number: string
  category: '攻城' | '小隊 PK' | '找扭蛋' | '最終試煉'
  body: string
  /** 若設定時間，於該台北時間之後解鎖顯示 */
  unlockAt?: string
}

/**
 * 情報碎片（僅放玩法提示，絕不放答案或秘密關卡位置）
 */
export const HINTS: readonly HintItem[] = [
  {
    id: 'hint-01',
    number: '01',
    category: '攻城',
    body: '集點卡上有星星的指定關卡分數比較高（+200），記得優先挑戰。BOSS 關 14:00 才開。',
  },
  {
    id: 'hint-02',
    number: '02',
    category: '攻城',
    body: '挑戰失敗不用慌，先去下一關，之後還能回來再挑戰。',
  },
  {
    id: 'hint-03',
    number: '03',
    category: '攻城',
    body: '15:00 之後，大本營會開放 BONUS 關。',
  },
  {
    id: 'hint-04',
    number: '04',
    category: '小隊 PK',
    body: '第一關：猜不出來時，關主會給提示，每題有兩個。',
    unlockAt: '2026-12-06T09:00:00+08:00',
  },
  {
    id: 'hint-05',
    number: '05',
    category: '小隊 PK',
    body: '第三關：開始前有 2～3 分鐘可以討論撕報紙的順序和技巧，善用這段時間。',
    unlockAt: '2026-12-06T09:00:00+08:00',
  },
  {
    id: 'hint-06',
    number: '06',
    category: '小隊 PK',
    body: '第四關：先算好答案再跑，跑錯比慢更浪費時間。',
    unlockAt: '2026-12-06T09:00:00+08:00',
  },
  {
    id: 'hint-07',
    number: '07',
    category: '找扭蛋',
    body: '闖關移動的路上順便找，扭蛋藏在場地各處。',
    unlockAt: '2026-12-06T09:00:00+08:00',
  },
  {
    id: 'hint-08',
    number: '08',
    category: '最終試煉',
    body: '不是每個人都掌握正確的情報，找人之前先想清楚謎題指的是誰。',
    unlockAt: '2026-12-06T14:00:00+08:00',
  },
  {
    id: 'hint-09',
    number: '09',
    category: '最終試煉',
    body: '拿到答案後，要找到理執活確認，才算數。',
    unlockAt: '2026-12-06T14:00:00+08:00',
  },
]
