# Deutsch A1 學習樂園

依 Goethe-Zertifikat A1 Wortliste 製作的純靜態網站（HTML/CSS/JS，無外部套件）。
功能：拼字、克漏字、造句、閱讀理解、寵物成長與收藏。

## 學習紀錄
儲存在瀏覽器 localStorage；「紀錄」頁可匯出／匯入 JSON，可自行 commit 到 GitHub 備份。

## 雲端同步（Supabase）
到「紀錄」頁註冊／登入

## 更新字表
字表資料由 `tools/build_data.py` 從 Goethe PDF 自動產生：`python tools/build_data.py A1_SD1_Wortliste_02.pdf`（需 pdftotext）。中文解釋在 `tools/zh.tsv`（`德文小寫=中文`），改完重跑即可。

## 結構
`js/data.js` 教材｜`js/storage.js` 存檔｜`js/pet.js` 寵物｜`js/quiz.js` 出題流程｜`js/modes/` 四種題型
- 新增題型：加一個檔案並在 `modes/index.js` 註冊
- 新增單元：在 `data.js` 的 `UNITS` 加一筆
