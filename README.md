# Greed IT Land — 115 外迎學員手冊

React 19 + Vite + Tailwind CSS v4 的手機版學員網站，部署在 Vercel（`greed.nagichiba.com`）。
登入驗證由 `api/` 的 Vercel Functions 處理，名單只存在 Vercel 環境變數，不進 git、不進前端 bundle。

## 常用指令

```powershell
npm run dev      # 本機開發（/api/* 會讀 .env.local 的伺服器變數）
npm run build    # tsc -b（app / node / api 三份 tsconfig）+ vite build
```

> `npm run lint`（oxlint）在開啟 Smart App Control 的 Windows 會被擋，可在其他環境執行。

## 現場 10 秒改檔速查

改完都是 `git add` → `git commit` → `git push`（推到 `main`），Vercel 約 30–60 秒自動更新。

| 要做的事 | 改哪裡 |
| --- | --- |
| 發新公告 | `src/data/announcements.ts`：在 `ANNOUNCEMENTS` 加一筆，`showFrom` 填開始顯示時間（`+08:00`），`level: 'urgent'` 為暗紅緊急公告，`pinned: true` 置頂 |
| 開啟雨天備案 | `src/data/siteConfig.ts`：`rainPlanActive: true`（全站暗紅橫幅＋水仗取消提示） |
| 換園區地圖 | 圖片放進 `public/`，修改 `src/data/siteConfig.ts` 的 `mapImagePath` 與 `mapImageSize`（原始像素尺寸），再確認關卡標記位置；載入失敗時自動顯示佔位圖 |
| 補最終試煉規則 | `src/data/trials.ts`：`FINAL_TRIAL_RULE_NOTICE.rulesDisplay`（目前為「14:00 現場公布」） |
| 補其他未定細節 | 搜尋 `TODO(現場更新)`：BONUS 關、副線計分、第五關運水、扭蛋點數、房卡交還、回程下車地點 |
| 更新登入名單 | 名單放 `docs/members.csv`（已 gitignore）→ 執行下方指令 → 貼到 Vercel 的 `MEMBERS_JSON` → Vercel 按 Redeploy |
| 上傳／刪除關卡照片提示 | 不用改程式：工作人員登入後在「地圖」頁上傳（可多選，上傳後所有登入者立刻看得到）；照片以場地為主，避免拍到人臉 |
| 換園區地圖後重新對位關卡 | `src/data/locations.ts` 的 `mapPosition`（佔圖片寬／高的百分比） |
| 資料處理方式有變（新欄位、Cookie、第三方服務、保存期限、聯絡方式） | **同步更新** `src/data/privacy.ts` 並修改 `PRIVACY_UPDATED_AT`（`/privacy` 頁） |

```powershell
node scripts/csv-to-members-json.mjs | Set-Clipboard
```

## Vercel 環境變數（Production 與 Preview 都要設）

| 變數 | 內容 |
| --- | --- |
| `SITE_PASSWORD` | 活動共用登入密碼 |
| `SESSION_SECRET` | 至少 32 字元的亂數，產生方式見 `.env.example` |
| `MEMBERS_JSON` | `scripts/csv-to-members-json.mjs` 的輸出 |
| `BLOB_READ_WRITE_TOKEN` | 關卡照片提示的儲存空間：Vercel → Storage 建立 **Public** Blob store 並連結專案後自動加入。本機沒設時，`npm run dev` 改用記憶體暫存 |

修改環境變數後要在 Vercel 重新部署（Redeploy）才會生效。

## 時間解鎖與測試

所有時間以台北時間（UTC+8）計算。網址加 `?previewTime=2026-12-06T09:45` 可模擬任一時間，畫面頂端會出現暗紅測試條，可切換常用時段或退出。

| 時間 | 解鎖內容 |
| --- | --- |
| 12/6 09:00 | 地圖關卡位置、小隊 PK 6 輪路線與地點、小隊 PK／找扭蛋提示 |
| 12/6 14:00 | 最終試煉故事、最終試煉提示（規則欄仍為「14:00 現場公布」） |

## 不可放進 repo 的內容

學員／隊輔姓名、學號、電話、房號；扭蛋與任務卡題目答案；前線支援物品清單；BOSS 是哪一關與隱藏事件；工作人員內部資訊；理執活身分；最後寶藏內容。`docs/members.csv`、`.env*`、`docs/GreedITLand_總檔.md` 已列入 `.gitignore`。活動結束後請於 2026/12/14 前刪除 Vercel 上的 `MEMBERS_JSON`，以及 Blob store 裡 `station-hints/` 的所有照片（隱私權說明已對外承諾）。
