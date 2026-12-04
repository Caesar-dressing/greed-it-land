# 115 外迎「Greed IT Land」學員網站 — 技術與視覺規格書（SPEC）

> **文件狀態**：已拍板定案（2026/12/4 晚間，隔日 12/5 08:00 出發）  
> **搭配閱讀**：開發每個 Stage 前，必須同時讀取本規格書、[GreedITLand_網站內容整理.md](./GreedITLand_網站內容整理.md) 與視覺參考圖 [style-ref.jpg](./style-ref.jpg)。  
> **核心策略**：**MVP 優先、分階段皆可直接部署上線**。純靜態網站，不接後端，改 `src/data/` 後 `git push` 即透過 Vercel 自動更新。

---

## 1. 技術棧與專案環境（重要限制）

### 1.1 現有依賴（已安裝於 `package.json`）
- **核心框架**：React `^19.3.1` + TypeScript `~7.0.2` + Vite `^8.4.0`
- **路由**：`react-router-dom` `^7.18.7`
- **樣式**：`tailwindcss` `^4.3.5` + `@tailwindcss/vite` `^4.3.5`（**不用 `shadcn/ui`**，全面以純 Tailwind v4 + 輕量原語元件實作）
- **圖示**：`lucide-react` `^1.87.0`
- **時間處理**：`dayjs` `^1.11.23`（內建 `dayjs/plugin/utc` 與 `dayjs/plugin/timezone`）
- **地圖縮放**：`react-zoom-pan-pinch` `^4.4.0`
- **Lint 工具**：`oxlint` `^1.94.0`（`npm run lint`）

### 1.2 必須注意的編譯器與設定規則（避免踩雷）
1. **Tailwind v4 設定**：目前 `vite.config.ts` 尚未掛載 `@tailwindcss/vite`，Stage 1 需補上 `tailwindcss()` plugin，並在 `src/index.css` 使用 `@import "tailwindcss";` 與 `@theme { ... }`（不需建立 `tailwind.config.js`）。
2. **`tsconfig.app.json` 嚴格規則**：
   - `erasableSyntaxOnly: true`：**禁止使用 TypeScript `enum`、namespace、constructor 參數屬性**。請改用 `as const` 物件與 string union types。
   - `verbatimModuleSyntax: true`：**所有型別匯入一律使用 `import type { ... }`**。
   - `noUnusedLocals: true` & `noUnusedParameters: true`：不可留有未使用的變數或參數。
3. **`.oxlintrc.json` 規則**：
   - 啟用 `react/only-export-components`：React 元件檔案只匯出元件，Context/Hooks/常數請拆分至獨立檔案（例如 `src/context/`、`src/hooks/`、`src/data/`）。
4. **路徑別名**：建議在 `vite.config.ts` 與 `tsconfig.app.json` 補上 `@/*` → `./src/*`，或統一使用清晰路徑。
5. **清理範本檔**：Stage 1 刪除 Vite 預設的 `src/App.css`、`src/assets/hero.png`、`src/assets/react.svg`、`src/assets/vite.svg`，重寫 `src/index.css` 與 `index.html`。

---

## 2. 視覺設計系統（最高優先，完全覆蓋原文件 0.3 節深紫／蜘蛛網描述）

嚴格遵循 `docs/style-ref.jpg` 的 **「瑞士網格／黑白編輯部品牌手冊風（Editorial Brutalism）」**：

### 2.1 色彩系統（Tokens）
| Token | 色碼 | 用途 |
| --- | --- | --- |
| `--color-ink` | `#141414` | 炭黑：深色區塊背景、淺色區塊主要文字、粗分隔線、反白按鈕 |
| `--color-paper` | `#F2EFE9` | 暖米白：主要頁面背景、深色區塊文字與標題 |
| `--color-stone` | `#B5AEA4` | 暖石灰：次要資訊帶（meta strip）、索引表、鎖定／未開放區塊、次要標籤 |
| `--color-ink-muted` | `#524E48` | 暖深灰：暖米白底上的次要輔助文字（確保 WCAG AA 高對比） |
| `--color-paper-muted` | `#C7C1B8` | 暖淺灰：炭黑底上的次要輔助文字 |
| `--color-alert` | `#9E1B1B` | 暗紅：**嚴格節制使用**，僅限「進行中 LIVE」狀態圓點／標籤、「緊急公告」、「雨天備案橫幅」與「`?previewTime=` 測試模式條」 |

- **版面節奏（參考 `style-ref.jpg`）**：透過**炭黑 `#141414`、暖米白 `#F2EFE9`、暖石灰 `#B5AEA4` 三色區塊交錯**建立強烈視覺層級，而非靠陰影或圓角區分卡片。
- **全面零圓角**：全站所有元素（按鈕、卡片、標籤、輸入框、Checkbox、Sheet、縮放控制鍵）一律 `border-radius: 0`（Tailwind `rounded-none`）。
- **禁止元素**：禁止漸層、禁止 drop-shadow、禁止紫色、禁止蜘蛛網／撲克牌花紋、禁止手繪風、**嚴禁任何《獵人》官方圖片、角色、團徽或字型**。

### 2.2 字體排版（Google Fonts）
於 `index.html` 載入：
- **Display（英文大標與編號）**：`Oswald`（weights `500, 700`）— 全大寫、緊密字距（`-0.02em`）、緊縮行高（`0.92–1.0`），用於頁首巨標（如 `GREED IT LAND`、`LICENSE`、`SCHEDULE`、`TRIALS`、`MAP`、`RULES`）及 `№ 01`～`№ 06` 編號。
- **Monospace（時間、數據、微縮 Metadata）**：`IBM Plex Mono`（weights `400, 500, 600`）— 搭配 `tabular-nums`，用於倒數計時、行程時間、輪次、地點編號、角落系統標記（如 `SEC. 01 // UTC+8`、`115 ORIENTATION`）。
- **中文正文**：`Noto Sans TC`（weights `400, 500, 700, 900`）— 手機閱讀優先，正文至少 `15px–16px`，行高 `1.6`。

### 2.3 瑞士網格特徵細節
- **1px 細線網格**：區塊與列表項之間以 `1px solid` 細線分隔（淺底用 `#141414` 或 `rgba(20,20,20,0.22)`，深底用 `rgba(242,239,233,0.22)`）。
- **`№` 品牌編號符號**（呼應 `style-ref.jpg` 的 `№ NORA` 與幻影旅團編號感）：以 `Oswald` 粗體呈現 `№ 01`～`№ 06`（小隊編號、關卡編號、章節索引）。
- **角落微縮 Metadata Bar**：每頁頂部保留一行 `10px–11px` `IBM Plex Mono` 狀態列（左：`GREED IT LAND // 115`，右：目前時間或頁碼 `01/05`）。
- **手機優先版寬**：以行動裝置為主體驗（`max-w-[480px] mx-auto` 置中，桌機檢視時左右以 `1px solid #141414` 邊框呈現手冊書頁感），所有互動按鈕點擊區 `min-h-[44px]`，底部導覽保留 `env(safe-area-inset-bottom)` 留白。

---

## 3. 資訊架構與導覽（5 分頁底部導覽）

將原文件 9 頁收斂為 **5 個底部導覽分頁**，單手即可切換：

| 序號 | 分頁名 | 英文標 | 路由 | 整合內容 | 完成階段 |
| --- | --- | --- | --- | --- | --- |
| `01` | 執照 | `LICENSE` | `/` | 基本資訊、活動倒數、現在進行中／下一個行程、雨天備案橫幅、旅團情報公告區、快速小隊切換（決定 A/B 車與 PK 路線） | Stage 1 |
| `02` | 行程 | `SCHEDULE` | `/schedule` | Day 1（12/5）與 Day 2（12/6）切換、自動高亮「進行中 LIVE／下一個」、收合式「晚會節目單（12/5 19:30）」 | Stage 1 |
| `03` | 試煉 | `TRIALS` | `/trials` | 頁內 3 分頁 Tabs：① 故事線（世界觀＋3 階段，最終試煉 Day 2 14:00 解鎖且只放故事文字）② 試煉規則（Day 1 團康／攻城／水仗；Day 2 小隊 PK 含我的小隊 6 輪時間軸＋扭蛋＋最終試煉顯示「14:00 現場公布」）③ 情報碎片（提示卡片，依時間解鎖） | Stage 2（基礎）＋ Stage 3（PK 路線＋時間解鎖） |
| `04` | 地圖 | `MAP` | `/map` | 可縮放園區地圖（`react-zoom-pan-pinch`，自動讀取 `public/map.jpg` 否則顯示黑白瑞士風 SVG 佔位圖）＋分時地點清單（Day 1 隱藏關卡位置，Day 2 09:00 解鎖） | Stage 3 |
| `05` | 守則 | `RULES` | `/rules` | 頁內 3 區塊／Tabs：① 獵人守則（住宿／用餐／園區／雨天）② 攜帶物品清單（可勾選並存 `localStorage`）③ 新手獵人 Q&A（手風琴展開） | Stage 1 |

> **Stage 1 佔位頁規範**：為確保 Stage 1 完成即可立即部署上線且無 404 死鏈，Stage 1 需在 `/trials` 與 `/map` 放置符合瑞士網格風格的「任務情報整備中（COMING SOON）」佔位頁，引導學員先查看執照、行程與守則。

---

## 4. 第 11 節【待確認】項目的預設處理規範

所有待確認欄位集中於 `src/data/` 並附上 `// TODO(現場更新):` 註解，方便活動前或現場改檔 `git push` 即時更新：

1. **園區地圖圖片**：
   - `siteConfig.mapImagePath = '/map.jpg'`。
   - 地圖元件預設嘗試載入 `/map.jpg`；若圖片不存在或載入失敗（`onError`），自動切換顯示**黑白瑞士編輯部風格 SVG 佔位圖框架**（標示「西湖渡假村 // 地圖影像待置入」，保留縮放操作與下方地點清單）。現場只要將掃描圖放入 `public/map.jpg` 並 push 即可零改碼替換。
2. **Day 1 / Day 2 地圖關卡顯示**：
   - **Day 1（`2026-12-06 09:00` 前）**：地圖頁僅顯示公共區域（飯店門口、飯店大廳、飯店旁行李放置處、大本營、麗景餐廳、會議室、烤肉區、垃圾區）。**注意：`大本營` 的用途說明在 Day 1 不得出現「第六關」字樣**，避免洩漏副線看圖找關卡。
   - **Day 2 `09:00` 後**：自動解鎖顯示全部 6 個關卡點位與園區編號（第一關 地點 17、第二關 巨蛋會議廳後方、第三關 地點 22、第四關 地點 14、第五關 地點 34、第六關 大本營）。
3. **最終試煉（Day 2 14:20 大地遊戲）**：
   - **只放故事文字**（取自原文件第 2 章「最終試煉｜大地遊戲：幻影旅團的最後情報」），**不寫規則與計分**。
   - 規則欄位固定顯示：**`「14:00 現場公布」`**（待玩法版本確認後再由 `src/data/trials.ts` 補上）。
   - 故事內容於 **Day 2 `2026-12-06T14:00:00+08:00` 解鎖**；解鎖前顯示密封檔案樣式（`CLASSIFIED // 12.06 14:00 解鎖`）。
4. **其餘未定細節統一預設文案**：
   - Day 1 副線「看圖找關卡」計分方式 → `依現場關主／隊輔公告為準`
   - Day 1 BONUS 關（1～10 遊戲）玩法 → `大本營 15:00 開放，詳細玩法依現場關主公告為準`
   - Day 2 第五關「運水」詳細玩法 → 保留既有器材說明，末句加註 `詳細規則依現場關主公告為準`
   - Day 2 副線「找扭蛋」點數／顏色意義／每隊上限 → 保留 6 色 36 顆與題型說明，計分與上限標示 `點數、顏色規則與上限依現場關主／隊輔公告為準`
   - Day 2 房卡交還方式 → `依現場隊輔公告為準（遺失須賠 600 元／張）`
   - 回程下車地點 → `依現場隊輔公告為準`
5. **保密不放項目**：
   - 最後的寶藏：維持神秘，不寫內容。
   - 小隊名單／隊輔名單：不放上網站，僅提供「選擇我的小隊（№01～№06）」。

---

## 5. 保密紅線（嚴格遵守原文件 0.4 節）

**以下內容嚴禁出現在任何原始碼、資料檔、JSON、註解、圖片或測試檔中：**
- [ ] 學員姓名、學號、電話、房號、隊輔姓名
- [ ] 扭蛋題目與答案、任務卡題目與答案
- [ ] 團康「前線支援」要湊的物品清單（不可出現在規則或攜帶物品清單中）
- [ ] 第一天副線「看圖找關卡」的關卡位置（Day 1 畫面與地點描述不可出現第幾關在哪）
- [ ] BOSS 關是哪一關、任何隱藏事件（例如旅團成員突襲關主）
- [ ] 工作人員分工、房長電話、檢討會等內部資訊
- [ ] 「理執活」的真實身分是誰
- [ ] 最後的寶藏內容

---

## 6. 資料層設計（`src/data/`）

所有內容與即時開關集中在 `src/data/`，確保活動現場只需改一個檔案並 `git push` 即可生效：

```text
src/
├── data/
│   ├── siteConfig.ts      # 全站開關（rainPlanActive、rainBannerText、mapImagePath、事件時間常數、解鎖時間常數）
│   ├── announcements.ts   # 旅團情報公告陣列（id, title, body, level: 'urgent'|'normal'|'rain', pinned, showFrom?, active）
│   ├── schedule.ts        # Day 1 行程、Day 2 行程、晚會節目單（含 startAt/endAt ISO +08:00 時間戳供 LIVE 判斷）
│   ├── trials.ts          # 世界觀用語表、故事 3 章節、Day 1 規則、Day 2 PK 6 輪時間＋6 關＋6 小隊路線矩陣、扭蛋、最終試煉
│   ├── hints.ts           # 情報碎片陣列（含 category 與 unlockAt ISO 時間戳）
│   ├── locations.ts       # 地點清單（區分 public 與 station，大本營提供 day1Usage 與 day2Usage）
│   └── rules.ts           # 獵人守則（住宿／用餐／園區／雨天）、攜帶物品清單（分飯店不提供／活動需要）、Q&A
├── lib/
│   ├── time.ts            # Asia/Taipei（UTC+8）dayjs 工具、倒數計算、區間比對、?previewTime= 解析
│   └── storage.ts         # localStorage 讀寫工具（我的小隊 1–6、攜帶物品勾選狀態）
├── context/
│   ├── TimeContext.tsx    # 提供 now（每 30 秒更新）、previewTime、setPreviewTime、clearPreviewTime、isUnlocked(iso)
│   └── SquadContext.tsx   # 提供 squadId (1..6 | null)、setSquadId、bus ('A'|'B'|null)
├── components/
│   ├── layout/            # AppShell, TopMetaBar, BottomNav, PreviewTimeBanner
│   └── ui/                # 純 Tailwind 輕量元件：SectionHeader, NumberBadge(№), Accordion, Tabs, RainBanner, SealedBlock
└── pages/
    ├── LicensePage.tsx    # / 執照（首頁）
    ├── SchedulePage.tsx   # /schedule 行程
    ├── TrialsPage.tsx     # /trials 試煉
    ├── MapPage.tsx        # /map 地圖
    └── RulesPage.tsx      # /rules 守則
```

### 6.1 核心開關設計（`src/data/siteConfig.ts`）
```ts
export const SITE_CONFIG = {
  eventName: 'Greed IT Land',
  eventSubtitle: '115 外迎學員手冊',
  venue: '西湖渡假村',
  /** 現場切雨天備案：改成 true 後 push，首頁與行程頁立即顯示暗紅雨天橫幅 */
  rainPlanActive: false,
  rainBannerTitle: '雨天備案已啟動',
  rainBannerBody: '關卡集中至大本營與烤肉區進行，第一天水仗取消，改成提早發房卡回房休息。請攜帶雨具並聽從隊輔指示。',
  /** 放入 public/map.jpg 即自動顯示；若尚未放圖則自動降級為黑白 SVG 佔位圖 */
  mapImagePath: '/map.jpg',
  /** 所有時間鎖定 Asia/Taipei (UTC+8) */
  timezone: 'Asia/Taipei',
  departureAt: '2026-12-05T08:00:00+08:00',
  busDepartAt: '2026-12-05T08:30:00+08:00',
  eventEndAt: '2026-12-06T19:30:00+08:00',
  /** 關鍵時間解鎖點 */
  unlockTimes: {
    day2StationsAndPk: '2026-12-06T09:00:00+08:00',
    day2FinalTrial: '2026-12-06T14:00:00+08:00',
    day1BonusStation: '2026-12-05T15:00:00+08:00',
  },
} as const;
```

### 6.2 時間引擎與 `?previewTime=` 規範
- 全站所有時間計算統一鎖定 `Asia/Taipei`（UTC+8），不得依賴使用者裝置時區。
- 支援 URL query：`?previewTime=YYYY-MM-DDTHH:mm`（例如 `?previewTime=2026-12-06T09:45`），自動解析為 `Asia/Taipei` 時間。
- 進入 preview 模式時：
  - 記住於 `sessionStorage`（確保在底部導覽切換分頁時模擬時間不會消失，且 URL 變更也能即時覆寫）。
  - 畫面上方固定顯示一條暗紅 `#9E1B1B` 細橫條：`PREVIEW // 2026-12-06 09:45 (UTC+8)`，附「快速跳轉時段」與「恢復即時時間」按鈕。
- 行程 LIVE 判斷：
  - 每個行程項定義 `startAt` 與 `endAt`（ISO `+08:00`）。
  - `now >= startAt && now < endAt` → 標示暗紅 `● LIVE` 徽章並反白高亮。
  - 首頁「執照」顯示：
    - 出發前（`< 12/5 08:00`）：顯示 `距離出發集合` 倒數（天／時／分）＋第一項行程。
    - 活動期間（`12/5 08:00` ～ `12/6 19:30`）：顯示 `NOW // 進行中` 卡片＋`NEXT // 下一個行程`。
    - 活動結束後（`>= 12/6 19:30`）：顯示簽退提醒（LINE 回報簽退）與結語。

---

## 7. 部署與現場即時更新設定（Vercel + GitHub）

### 7.1 `vercel.json`（Stage 1 建立於專案根目錄）
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### 7.2 Push 自動更新流程
1. Stage 1 完成並通過 `npm run build` 後，將專案 push 至 GitHub。
2. 於 Vercel 匯入該 GitHub repo（Framework Preset 自動偵測 `Vite`，Build Command `npm run build`，Output Directory `dist`），綁定自訂網域。
3. 之後每次推送至 `main` 分支，Vercel 約 30～60 秒自動重新建置並發布：
   - **發新公告**：編輯 `src/data/announcements.ts` → `git push`
   - **啟動雨天備案**：將 `src/data/siteConfig.ts` 的 `rainPlanActive` 改為 `true` → `git push`
   - **補園區地圖**：將照片存為 `public/map.jpg` → `git push`
   - **補最終試煉或關卡規則**：編輯 `src/data/trials.ts` → `git push`

---

## 8. 分段開發與驗收計畫（4 Stages — MVP 優先）

| Stage | 目標與交付範圍 | 驗收重點 | 可部署狀態 |
| --- | --- | --- | --- |
| **Stage 1** | 專案地基（Tailwind v4、Google Fonts、零圓角瑞士設計系統、`vercel.json`、`Asia/Taipei` 時間工具）＋完整 `src/data/` ＋ AppShell 與 5 分頁底部導覽（`/trials`、`/map` 放高質感佔位頁）＋ **執照首頁（含公告區、倒數、LIVE/下一個行程、雨天橫幅、小隊切換）** ＋ **行程頁（含晚會節目單）** ＋ **守則頁（注意事項、localStorage 攜帶清單、Q&A）** | `npm run build` 過關、手機 375px 無爆版、風格精準還原 `style-ref.jpg`、無任何 `shadcn/ui` | **立刻部署上線（MVP）** |
| **Stage 2** | **試煉頁 `/trials`**：頁內 Tabs（故事線／試煉規則／情報碎片）、世界觀用語表、故事 3 階段（最終試煉僅放故事文字且預設鎖定至 Day 2 14:00）、Day 1 完整規則（團康前線支援不含題目、攻城基本規則／計分／6 關＋BONUS、副線、水仗）、Day 2 規則預告（扭蛋、最終試煉規則欄顯示「14:00 現場公布」）、情報碎片卡片 | 確認最終試煉不寫規則計分、未定細節標「依現場公告為準」、無 0.4 保密內容 | **Push 自動更新** |
| **Stage 3** | **Day 2 小隊 PK 路線**（選我的小隊 №01～№06，只顯示該隊 6 輪時間／關卡／地點／對手並高亮現在輪次與換場狀態＋6 關玩法）＋ **地圖頁 `/map`**（`react-zoom-pan-pinch` 縮放、`public/map.jpg` 自動降級 SVG 佔位圖、Day 1 隱藏關卡／Day 2 09:00 解鎖）＋ **完整時間解鎖機制與 `?previewTime=` 測試條** | 用多組 `?previewTime=` 驗證：Day 1 不見關卡位置與最終試煉、Day 2 `09:45` 高亮第 2 輪 PK 與關卡點位、Day 2 `14:05` 解鎖最終試煉故事與提示 | **Push 自動更新** |
| **Stage 4** | **0.4 保密紅線全專案掃描** ＋ **手機版最終檢查**（375px/390px 溢位、點擊區、safe-area、對比度、零圓角一致性）＋ `npm run lint`（oxlint）與 `npm run build` 終檢 | 零 lint 錯誤、零 TS 錯誤、保密清單 100% 通過、打包產物乾淨 | **正式版上線** |
