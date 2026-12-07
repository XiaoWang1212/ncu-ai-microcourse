# 未來解方實驗室：AI 跨域創新實戰｜招生網站

國立中央大學 2 學分微課程「未來解方實驗室：AI 跨域創新實戰」的招生網站。純靜態網站，不需要建置步驟，可直接用 GitHub Pages 部署。

## 專案結構

```
.
├── index.html          頁面內容
├── css/style.css       所有樣式（含設計色票與各區塊）
└── js/
    ├── config.js       網站設定（報名表單連結、聯絡信箱）
    ├── scenarios.js    工作流示範區的各學院情境資料
    ├── demo.js         示範區的互動與動畫
    └── main.js         共用行為（報名按鈕）
```

## 常見修改

| 想改什麼 | 改哪裡 |
| --- | --- |
| 報名表單連結（填入後三個按鈕自動改為「立即報名」） | `js/config.js` 的 `formUrl` |
| 承辦聯絡信箱（FAQ 與頁尾） | `js/config.js` 的 `contactEmail` |
| 示範區的情境、步驟、結果 | `js/scenarios.js` |
| 老師、助教、招生日期、FAQ 文字 | `index.html` 對應區塊 |
| 顏色與字體 | `css/style.css` 最上方的 `:root` 變數 |

## 本機預覽

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

## 部署（GitHub Pages）

Settings → Pages → Source 選 `Deploy from a branch`，Branch 選 `main`、資料夾選 `/ (root)`。

## 注意事項

- 示範區的情境與數字為示意內容，尚非真實成果；換成真實成果後請移除「示意內容」標記。
- 未定案的企業名稱與 Logo 請勿放入網站。
- 頁面使用 Google Fonts（Noto Sans TC、Noto Serif TC），需可連外網才會載入。
