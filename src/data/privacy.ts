/**
 * 隱私權與 Cookie 說明（/privacy，免登入）。
 * 只要網站處理的個資、Cookie／本機儲存、第三方服務、保存期限或聯絡方式有變動，
 * 就要同步更新這個檔案並修改 PRIVACY_UPDATED_AT。
 */

export const ORGANIZER = {
  name: '國立台北商業大學 資管系科學會',
  instagram: '@ntub_imd',
  instagramUrl: 'https://www.instagram.com/ntub_imd/',
  email: 'ntubimd56@gmail.com',
} as const

export const PRIVACY_UPDATED_AT = '2026-12-05'

export interface PrivacyRow {
  label: string
  value: string
}

export interface PrivacySection {
  id: string
  title: string
  paragraphs?: readonly string[]
  rows?: readonly PrivacyRow[]
}

export const PRIVACY_SECTIONS: readonly PrivacySection[] = [
  {
    id: 'scope',
    title: '適用範圍',
    paragraphs: [
      `本網站是「115 外迎 Greed IT Land」的學員手冊，由${ORGANIZER.name}（以下稱主辦單位）建置與管理，只提供活動行程、規則、地圖與個人執照資訊，不販售任何商品或服務，也不收取任何費用。`,
    ],
  },
  {
    id: 'data',
    title: '我們使用哪些個人資料',
    paragraphs: [
      '網站本身不提供註冊或填寫表單。登入用的資料來自活動報名時主辦單位已取得的名單，只匯入以下欄位：',
    ],
    rows: [
      { label: '學號', value: '登入驗證用，不會顯示在任何頁面上' },
      { label: '姓名、身分', value: '顯示在你自己的「我的獵人執照」' },
      { label: '小隊、遊覽車、房號、烤肉組', value: '顯示在你自己的「我的獵人執照」' },
      { label: '同小隊隊輔姓名', value: '只顯示你所屬小隊的隊輔' },
    ],
  },
  {
    id: 'purpose',
    title: '使用目的與範圍',
    paragraphs: [
      '以上資料只用於登入驗證，以及讓你查看自己的活動資訊。網站只會回傳登入者本人的資料，不會顯示或提供整份名單；報名資料中的「年級」「備註」等欄位不會上傳到網站。',
    ],
  },
  {
    id: 'storage',
    title: '儲存位置與保存期限',
    rows: [
      { label: '名單', value: '只存放在網站主機（Vercel）的伺服器環境變數，不會出現在網頁程式碼或公開檔案中；將於 2026/12/14 前刪除' },
      { label: '登入狀態', value: '登入後在瀏覽器存一個登入 Cookie，2026/12/7 23:59 自動失效；按「登出」會立即清除' },
      { label: '關卡照片', value: '工作人員上傳的關卡位置照片存放在 Vercel Blob，只有登入後才拿得到連結；上傳前會在手機端重新壓縮，照片中的拍攝地點等資訊會一併移除；將於 2026/12/14 前刪除' },
      { label: '連線紀錄', value: '網站主機會依其服務規範暫存連線紀錄（例如 IP 位址），用於維運與防止濫用' },
    ],
  },
  {
    id: 'cookies',
    title: 'Cookie 與本機儲存',
    paragraphs: [
      '本網站只使用網站運作所必需的 Cookie 與瀏覽器本機儲存，沒有使用任何廣告、追蹤或分析工具，因此不另外顯示 Cookie 同意視窗。',
    ],
    rows: [
      { label: 'greed_session（Cookie）', value: '必要。記住你已登入，HttpOnly，網頁程式無法讀取；12/7 23:59 失效' },
      { label: '我的小隊（本機儲存）', value: '未登入或工作人員手動選擇的小隊，只存在你的裝置' },
      { label: '攜帶清單勾選（本機儲存）', value: '你勾選的攜帶物品，只存在你的裝置' },
      { label: '模擬時間（分頁儲存）', value: '工作人員測試用，關閉分頁即清除' },
    ],
  },
  {
    id: 'third-party',
    title: '第三方服務',
    rows: [
      { label: 'Vercel', value: '網站主機、登入驗證與關卡照片儲存（Vercel Blob）' },
      { label: 'Google Fonts', value: '載入網站字型時，你的瀏覽器會向 Google 傳送 IP 位址與瀏覽器資訊' },
    ],
  },
  {
    id: 'rights',
    title: '你的權利與聯絡方式',
    paragraphs: [
      `依《個人資料保護法》，你可以請求查詢、閱覽、補充、更正你的資料，或請求停止使用與刪除。請透過 Instagram ${ORGANIZER.instagram} 或 Email ${ORGANIZER.email} 聯絡主辦單位，也可以直接告訴你的小隊隊輔。`,
      '你也可以隨時自行清除瀏覽器的 Cookie 與網站資料；本機儲存的小隊與勾選紀錄可在「守則」頁按「重置勾選」或在首頁取消小隊選擇。',
    ],
  },
  {
    id: 'credits',
    title: '字型、圖示與圖片來源',
    rows: [
      { label: '字型', value: 'Oswald、IBM Plex Mono、Noto Sans TC（SIL Open Font License 1.1）' },
      { label: '圖示', value: 'Lucide（ISC License）' },
      { label: '園區地圖', value: '西湖渡假村園區導覽圖，著作權屬原權利人，僅供本活動導覽使用' },
      { label: '主題', value: '活動以「幻影旅團」為故事主題，網站未使用《獵人》官方圖像、角色或字型' },
    ],
  },
]
