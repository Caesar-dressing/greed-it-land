export interface GlossaryTerm {
  term: string
  meaning: string
}

export interface StoryChapter {
  id: string
  number: string
  phaseLabel: string
  title: string
  paragraphs: readonly string[]
  unlockAt?: string
  lockedHint?: string
}

export interface Day1Station {
  number: string
  name: string
  game: string
  description: string
  isBonus?: boolean
}

export interface Day2Station {
  stationNumber: number
  name: string
  locationLabel: string
  game: string
  description: string
}

export interface PkRoundTime {
  round: number
  playStart: string
  playEnd: string
  moveStart: string
  moveEnd: string
  playLabel: string
  moveLabel: string
}

export interface SquadRoundSlot {
  round: number
  stationNumber: number
  stationName: string
  locationCode: string
  opponentSquad: number
}

export const WORLDVIEW_GLOSSARY: readonly GlossaryTerm[] = [
  { term: 'Greed IT Land', meaning: '這兩天的活動世界' },
  { term: '獵人', meaning: '新生（學員）' },
  { term: '幻影旅團', meaning: '工作人員、關主' },
  { term: '理執活', meaning: '潛伏在 Greed IT Land 中的幻影旅團成員（最終試煉用）' },
  { term: '攻城', meaning: '第一天下午的踢館關卡' },
]

export const STORY_CHAPTERS: readonly StoryChapter[] = [
  {
    id: 'story-day1',
    number: '01',
    phaseLabel: 'DAY 01 // 攻城',
    title: '獵人的初次試煉',
    paragraphs: [
      '新生們進入 Greed IT Land 後，才發現事情並沒有想像中簡單。想要在這個世界繼續前進，就必須先證明自己的實力。',
      '幻影旅團早已在各處設下關卡。每一位旅團成員，都守護著自己的領域與試煉。於是，旅團向新生們下達了第一個挑戰：「想要繼續留在 Greed IT Land？」「先擊敗我們再說。」',
      '新生們必須組成自己的小隊，逐一向幻影旅團的成員攻城。每一位關主都擁有不同的能力與考驗。新生必須運用自己的智慧、反應、默契與團隊合作，完成關主所設下的挑戰。',
      '成功挑戰關主，就能獲得通往下一階段的重要情報。但幻影旅團並不會輕易認輸。對他們而言，這只是對新手獵人的第一場測試。',
    ],
  },
  {
    id: 'story-day2',
    number: '02',
    phaseLabel: 'DAY 02 // 試煉',
    title: '獵人之間的戰爭',
    paragraphs: [
      '經過第一天的攻城考驗，新生們逐漸熟悉了 Greed IT Land 的規則。然而，真正的挑戰才正要開始。第二天，幻影旅團將展開更激烈的試煉，讓各個新生小隊彼此競爭。',
      '這次的試煉以小隊對小隊的方式進行，各隊必須在指定時間內前往不同區域完成關卡，透過速度、智慧與團隊合作，爭取更高的成績。',
      '除此之外，場地中還藏有另一項副線任務——尋找扭蛋！扭蛋裡藏著不同的題目，各小隊在闖關之餘，也必須四處尋找扭蛋，取得題目並找出正確答案，找到關主回答。只要回答正確，關主就會給予點數作為獎勵。',
      '在這場試煉中，除了要與其他隊伍一較高下，還得把握機會尋找扭蛋、累積點數。究竟哪一支小隊能在競爭中脫穎而出，成為 Greed IT Land 中最優秀的獵人？',
    ],
  },
  {
    id: 'story-final',
    number: '03',
    phaseLabel: 'FINAL // 大地遊戲',
    title: '幻影旅團的最後情報',
    unlockAt: '2026-12-06T14:00:00+08:00',
    lockedHint: '12/6（日）14:00 規則說明時解鎖',
    paragraphs: [
      '經過兩天的試煉，新生們以為自己終於即將抵達終點。然而，就在這時，幻影旅團再次出現。旅團成員拿出了最後的遊戲情報，並宣布：「想要找到 Greed IT Land 最終的寶藏？」「那就先證明你們有能力取得真正的情報。」',
      '原來，幻影旅團早已將最後的考驗藏在 Greed IT Land 的各個角落。新生小隊必須自行尋找隱藏的任務卡，而每張任務卡上都藏著一道謎題。新生們必須運用小隊的聰明才智，解開謎題，找出對應的人物，並向對方詢問指定的問題，取得所需要的答案。',
      '然而，事情並沒有想像中簡單。Greed IT Land 中充滿了各式各樣的人物，並不是每個人都掌握著正確的情報。當小隊取得答案後，還必須找到潛伏其中的幻影旅團成員——理執活，向他確認答案是否正確。',
      '如果判斷正確，成功找到對應的人物並取得正確答案，就能通過這項考驗，獲得代表完成任務的印章。但如果判斷錯誤，找錯了詢問對象——那麼，你們所得到的，也將會是錯誤的情報！',
      '在這場遊戲中，光有答案還不夠，更重要的是判斷情報的真偽，以及能否找到正確的人。隨著一張又一張任務卡被找到，各小隊逐漸累積手中的印章，也一步步接近 Greed IT Land 的最終寶藏。而當所有指定任務都完成後——最後的寶藏終於現身。',
    ],
  },
]

export const DAY1_FRONTLINE_RULES = {
  title: '團康「前線支援」',
  time: '12/5 11:40｜大本營',
  bullets: [
    '主持人喊出一組要湊齊的物品，小隊要在最短時間內湊齊。',
    '一題 5 點；魔王題另有加分。',
    '湊齊後由工作人員檢查數量，依完成先後計分。',
  ],
} as const

export const DAY1_SIEGE_RULES = {
  title: '攻城（踢館）',
  time: '12/5 13:30～16:00（最後挑戰時間 15:40）',
  basic: [
    '每一小隊自己去找關主挑戰（玩遊戲 PK）。',
    '每隊會拿到一張「踢館集點卡」：左上角有星星的是指定關卡（每隊兩個）；有驚嘆號的是 BOSS 關，14:00 之後才能挑戰。',
    '每關大約 15 分鐘，最後挑戰時間 15:40。',
  ],
  scoring: [
    { label: '指定關卡、BOSS 關', points: '+200' },
    { label: '其他關卡', points: '+100' },
  ],
  outcomes: [
    { label: '成功', detail: '關主在集點卡上畫 ☆＋簽名，前往下一關，不能再回來挑戰同一關。' },
    { label: '失敗', detail: '要先去挑戰下一關，之後才能回來再挑戰。' },
  ],
  sideQuest: {
    title: '副線：看圖找關卡',
    bullets: [
      '開始前會把每個關卡位置的照片傳給隊輔，小隊要依照照片找到關卡。',
      '找不到關卡時，可以詢問附近的工作人員。',
      // TODO(現場更新): 確認 115 副線計分方式後更新此句
      '計分方式：依現場關主／隊輔公告為準。',
    ],
  },
  waterBattle: {
    title: '水仗',
    time: '12/5 16:00～16:30｜大本營',
    bullets: [
      '15:40 會先帶大家回飯店拿毛巾，毛巾和換洗衣服請放在行李最上面。',
      '下雨就取消，改成提早發房卡、回房休息。',
    ],
  },
} as const

/** 第一天攻城關卡：嚴禁附帶園區實際位置 */
export const DAY1_STATIONS: readonly Day1Station[] = [
  {
    number: '01',
    name: '第一關',
    game: '描述動作猜題',
    description: '關主出題（例如「游泳」），只給一個人看。這個人用講的描述動作，另一個人照著做動作（不能講話），其他隊員猜答案。',
  },
  {
    number: '02',
    name: '第二關',
    game: '筷子頂杯子傳遞',
    description: '嘴巴咬著筷子傳遞紙杯，不能用手輔助。',
  },
  {
    number: '03',
    name: '第三關',
    game: '咬紙片傳糖果',
    description: '隊員嘴巴咬紙片，把有包裝的小糖果傳給下一個人；中途糖果掉了就全部重來。',
  },
  {
    number: '04',
    name: '第四關',
    game: 'yes／no 猜動作',
    description: '隊員輪流猜。關主把題目給其他隊員看（例如「把關主的狗牌拿下來」），其他人只能回答 yes 或 no，引導猜的人做出動作。',
  },
  {
    number: '05',
    name: '第五關',
    game: '敲敲杯',
    description: '小隊跟關主輪流喊「敲敲杯啊敲敲杯，敲這杯啊敲這杯」，敲到同一杯就像「烏龜烏龜翹」一樣分勝負，輸的會被潑水。',
  },
  {
    number: '06',
    name: '第六關',
    game: '3 個小遊戲',
    description: '① 看手機鏡像放筷子 ② 把黏在身上的便利貼甩掉 ③ 穿衣服挑戰：派一個人拉衣服，其他人彎腰手牽手，讓衣服傳過去。',
  },
  {
    number: 'BN',
    name: 'BONUS 關',
    game: '1～10 遊戲',
    // TODO(現場更新): 確認 BONUS 關 1～10 遊戲詳細玩法後更新
    description: '在大本營，15:00 開放。詳細玩法依現場關主／隊輔公告為準。',
    isBonus: true,
  },
]

export const DAY2_PK_ROUNDS: readonly PkRoundTime[] = [
  {
    round: 1,
    playStart: '2026-12-06T09:20:00+08:00',
    playEnd: '2026-12-06T09:32:00+08:00',
    moveStart: '2026-12-06T09:32:00+08:00',
    moveEnd: '2026-12-06T09:41:00+08:00',
    playLabel: '09:20–09:32',
    moveLabel: '09:32–09:41 換場',
  },
  {
    round: 2,
    playStart: '2026-12-06T09:41:00+08:00',
    playEnd: '2026-12-06T09:53:00+08:00',
    moveStart: '2026-12-06T09:53:00+08:00',
    moveEnd: '2026-12-06T10:02:00+08:00',
    playLabel: '09:41–09:53',
    moveLabel: '09:53–10:02 換場',
  },
  {
    round: 3,
    playStart: '2026-12-06T10:02:00+08:00',
    playEnd: '2026-12-06T10:14:00+08:00',
    moveStart: '2026-12-06T10:14:00+08:00',
    moveEnd: '2026-12-06T10:23:00+08:00',
    playLabel: '10:02–10:14',
    moveLabel: '10:14–10:23 換場',
  },
  {
    round: 4,
    playStart: '2026-12-06T10:23:00+08:00',
    playEnd: '2026-12-06T10:35:00+08:00',
    moveStart: '2026-12-06T10:35:00+08:00',
    moveEnd: '2026-12-06T10:44:00+08:00',
    playLabel: '10:23–10:35',
    moveLabel: '10:35–10:44 換場',
  },
  {
    round: 5,
    playStart: '2026-12-06T10:44:00+08:00',
    playEnd: '2026-12-06T10:56:00+08:00',
    moveStart: '2026-12-06T10:56:00+08:00',
    moveEnd: '2026-12-06T11:05:00+08:00',
    playLabel: '10:44–10:56',
    moveLabel: '10:56–11:05 換場',
  },
  {
    round: 6,
    playStart: '2026-12-06T11:05:00+08:00',
    playEnd: '2026-12-06T11:17:00+08:00',
    moveStart: '2026-12-06T11:17:00+08:00',
    moveEnd: '2026-12-06T11:20:00+08:00',
    playLabel: '11:05–11:17',
    moveLabel: '11:17–11:20 集合',
  },
]

export const DAY2_STATIONS: readonly Day2Station[] = [
  {
    stationNumber: 1,
    name: '第一關',
    locationLabel: '地點 17',
    game: '注音字母開頭猜謎',
    description: '關主出題，例如「程式語言［ㄔㄕㄩㄧ］」，兩隊比誰先猜出來；猜不出來關主會給提示（每題有兩個提示）。',
  },
  {
    stationNumber: 2,
    name: '第二關',
    locationLabel: '巨蛋會議廳後方',
    game: '兩塊紙板輪流踩',
    description: '腳只能踩在紙板上，用手把紙板輪流往前擺，前進到目標線後交棒；腳沒踩到紙板，那個人重來。',
  },
  {
    stationNumber: 3,
    name: '第三關',
    locationLabel: '地點 22',
    game: '撕報紙',
    description: '每隊 5 張報紙，每人撕 30 秒、輪流撕兩到三輪；報紙斷了就換新的一張。比哪隊撕得最長而且不斷。開始前有 2～3 分鐘討論順序和技巧。',
  },
  {
    stationNumber: 4,
    name: '第四關',
    locationLabel: '地點 14',
    game: '跑跑跑，找數字',
    description: '地上擺著寫了 1～100 的數字紙。關主出題（例如 3+2），小隊算出答案後跑去找到那張紙並圈起來；時間到時圈最多的隊伍獲勝。',
  },
  {
    stationNumber: 5,
    name: '第五關',
    locationLabel: '地點 34',
    game: '運水',
    // TODO(現場更新): 確認第五關運水詳細玩法後更新
    description: '板子上放兩個裝滿水的紙杯，板子下接氣球支架和塑膠管，要把水運到終點。詳細玩法依現場關主／隊輔公告為準。',
  },
  {
    stationNumber: 6,
    name: '第六關',
    locationLabel: '大本營',
    game: '搶杯子',
    description: '關主喊要摸哪裡，大家跟著摸；關主隨機喊「搶」，沒搶到杯子的人淘汰，其他人進入下一輪，三戰兩勝。',
  },
]

export const DAY2_PK_ROUTES: Readonly<Record<number, readonly SquadRoundSlot[]>> = {
  1: [
    { round: 1, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 3 },
    { round: 2, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 6 },
    { round: 3, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 2 },
    { round: 4, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 5 },
    { round: 5, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 4 },
    { round: 6, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 2 },
  ],
  2: [
    { round: 1, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 5 },
    { round: 2, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 4 },
    { round: 3, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 1 },
    { round: 4, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 3 },
    { round: 5, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 6 },
    { round: 6, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 1 },
  ],
  3: [
    { round: 1, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 1 },
    { round: 2, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 5 },
    { round: 3, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 4 },
    { round: 4, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 2 },
    { round: 5, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 5 },
    { round: 6, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 4 },
  ],
  4: [
    { round: 1, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 6 },
    { round: 2, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 2 },
    { round: 3, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 3 },
    { round: 4, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 6 },
    { round: 5, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 1 },
    { round: 6, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 3 },
  ],
  5: [
    { round: 1, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 2 },
    { round: 2, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 3 },
    { round: 3, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 6 },
    { round: 4, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 1 },
    { round: 5, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 3 },
    { round: 6, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 6 },
  ],
  6: [
    { round: 1, stationNumber: 5, stationName: '第五關', locationCode: '地點 34', opponentSquad: 4 },
    { round: 2, stationNumber: 4, stationName: '第四關', locationCode: '地點 14', opponentSquad: 1 },
    { round: 3, stationNumber: 6, stationName: '第六關', locationCode: '大本營', opponentSquad: 5 },
    { round: 4, stationNumber: 1, stationName: '第一關', locationCode: '地點 17', opponentSquad: 4 },
    { round: 5, stationNumber: 2, stationName: '第二關', locationCode: '巨蛋會議廳後方', opponentSquad: 2 },
    { round: 6, stationNumber: 3, stationName: '第三關', locationCode: '地點 22', opponentSquad: 5 },
  ],
}

export const DAY2_GASHAPON_RULES = {
  title: '副線：找扭蛋',
  time: '12/6 09:20～11:20（與小隊 PK 同時進行）',
  bullets: [
    '場地裡藏有扭蛋，共 6 種顏色、36 顆。',
    '扭蛋裡有題目。小隊在闖關之餘四處尋找扭蛋，解出答案後找關主回答，答對即可獲得點數。',
    '題目類型包含：數獨、台灣常識、會計、程式、英文圈詞、計概等。',
    // TODO(現場更新): 確認每顆點數、顏色意義與每隊上限後更新
    '每顆點數、顏色規則與每隊上限：依現場關主／隊輔公告為準。',
  ],
} as const

/**
 * 最終試煉（12/6 14:20）：依決策只放故事文字（於 STORY_CHAPTERS），不寫規則與計分。
 */
export const FINAL_TRIAL_RULE_NOTICE = {
  title: '最終試煉：大地遊戲',
  time: '12/6 14:20～15:20｜園區',
  // TODO(現場更新): 確認玩法版本與計分後替換此欄位
  rulesDisplay: '14:00 現場公布',
  unlockAt: '2026-12-06T14:00:00+08:00',
} as const
