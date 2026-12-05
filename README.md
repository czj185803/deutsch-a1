# Deutsch A1 學習樂園

依 Goethe-Zertifikat A1 Wortliste 製作的純靜態網站（HTML/CSS/JS，無外部套件）。
功能：拼字、克漏字、造句、閱讀理解、寵物成長與收藏。

## 部署到 GitHub Pages
1. 建立 repo，把本資料夾內容放在根目錄並 push
2. Settings → Pages → Branch 選 `main` / `/ (root)` → Save
3. 開啟 `https://<帳號>.github.io/<repo>/`

> 使用 ES Modules，不能直接雙擊 index.html；本機測試請執行 `python -m http.server`

## 學習紀錄
儲存在瀏覽器 localStorage；「紀錄」頁可匯出／匯入 JSON，可自行 commit 到 GitHub 備份。
（GitHub Pages 是靜態空間，網頁不能寫回 repo，這也是安全設計的一部分。）

## 雲端同步（Supabase）
1. 在 Supabase 建專案，於 SQL Editor 執行 `supabase/setup.sql`
2. 把 Project URL 與 Publishable key 填入 `js/config.js`
3. 把 `index.html` 內 `connect-src` 的網址改成同一個 Project URL
4. 到「紀錄」頁註冊／登入

## 安全機制
- CSP：只允許同源腳本/樣式，禁止內嵌 script、外部連線、base、form
- 全程使用 textContent，不用 innerHTML/eval，防 XSS
- 讀取與匯入的 JSON 皆經白名單驗證並限制檔案大小
- 無後端、無帳號、無第三方 CDN；建議 GitHub 帳號開啟 2FA、Pages 啟用 Enforce HTTPS

## 更新字表
字表資料由 `tools/build_data.py` 從 Goethe PDF 自動產生：`python tools/build_data.py A1_SD1_Wortliste_02.pdf`（需 pdftotext）。中文解釋在 `tools/zh.tsv`（`德文小寫=中文`），改完重跑即可。

## 結構
`js/data.js` 教材｜`js/storage.js` 存檔｜`js/pet.js` 寵物｜`js/quiz.js` 出題流程｜`js/modes/` 四種題型
- 新增題型：加一個檔案並在 `modes/index.js` 註冊
- 新增單元：在 `data.js` 的 `UNITS` 加一筆
