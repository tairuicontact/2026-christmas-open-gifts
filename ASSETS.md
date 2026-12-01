# 網站素材清單

> 檔名照下面的建議命名，丟進對應資料夾就能直接接上網頁。
> ★ = 必備（沒有就做不出版面）　☆ = 有更好

## 規格總則

| 類型 | 格式 | 尺寸 / 長度 | 大小上限 |
|---|---|---|---|
| 展示影片 | **WebM (VP9)** ＋ 同內容 **MP4 (H.264)** 備援（iPhone Safari 對 WebM 支援不穩） | 寬 1280px 以內、3–8 秒、可無縫循環、**不要聲音** | 每支 ≤ 2MB（Hero 可到 4MB） |
| 影片封面 | WebP（＋JPG 備援） | 跟影片同比例，取影片第一格 | ≤ 150KB |
| 插畫 / 角色 | **透明背景 PNG → 轉 WebP** | 以顯示尺寸 ×2 輸出（Retina） | ≤ 300KB |
| 截圖 | PNG（UI）或 WebP | 原尺寸截，網頁會縮 | ≤ 400KB |
| 裝飾小物 | **SVG** 優先，否則透明 PNG | — | 越小越好 |

所有影片、圖片都不要放進 GitHub Release，Release 只放插件 zip。

## 1. Hero（首屏）
- ★ `video/hero-loop.webm` / `.mp4`：聖誕樹 overlay 的實際畫面，觀眾戳 → 盒子震動 → 蓋子飛走 → 卡片出現，剪成一個循環
- ★ `poster/hero-loop.webp`
- ★ `img/illust/logo.png`：插件名稱的手寫標題字（繪師手寫最有味道）
- ☆ `img/illust/mascot-hero.png`：兔子角色抱著禮物盒，站在影片旁邊

## 2. 功能特色（建議 4–6 張卡片，每張一個功能）
每個功能：一支短影片 **或** 一張插畫，二選一就好，不用兩個都有。
- ★ `video/feat-poke.webm`：留言「戳」→ 計數增加
- ★ `video/feat-open.webm`：達標開箱＋卡片演出
- ☆ `video/feat-goldkey.webm`：SC / 會員 / Bits 金鑰匙
- ☆ `img/screens/feat-console.png`：直播控制台（封印 / 跳過 / 隱藏）
- ☆ `img/screens/feat-memorial.png`：完結紀念圖（用參與者名字畫的樹）
- ☆ `img/illust/feat-icon-*.png`：每個功能一個手繪小圖示（禮物、鈴鐺、鑰匙、星星…）

## 3. 需求環境
- ★ `icons/onecomme.svg`、`icons/obs.svg`、`icons/youtube.svg`、`icons/twitch.svg`…（官方 logo，注意各家使用規範）
- 不需要其他素材，文字表格就好

## 4. 快速上手（建議 4 步）
- ★ `img/screens/step1-plugin-folder.png`：插件資料夾位置
- ★ `img/screens/step2-enable.png`：OneComme 打開插件開關
- ★ `img/screens/step3-obs-source.png`：OBS 新增瀏覽器來源（URL、寬高）
- ★ `img/screens/step4-connected.png`：設定頁顯示「✅ 已連線」
- 截圖上的重點用**手繪風紅圈 / 箭頭**標出（見下方「裝飾」）

## 5. 細節設定
- ★ `img/screens/settings-basic.png`：日期、關鍵字、門檻
- ★ `img/screens/settings-goldkey.png`：金鑰匙設定
- ★ `img/screens/settings-gift.png`：禮物內容上傳
- ☆ `video/settings-preview.webm`：兩種預覽按鈕的差別

## 6. FAQ ／ 7. Bug 回報 ／ 8. 開發者
- ☆ `img/illust/mascot-think.png`：角色歪頭（FAQ 旁）
- ☆ `img/illust/mascot-oops.png`：角色跌倒 / 慌張（Bug 回報旁）
- ★ `img/illust/avatar-<名字>.png`：每位成員頭像（正方形 400×400，可用繪師畫的 Q 版）
- ★ 每位成員：名字、角色（繪師 / 程式…）、連結（X、YouTube、個人網站…）

## 裝飾（讓整站像手繪繪本的關鍵）
- ★ `img/deco/paper-texture.webp`：淡米色紙張紋理（可平鋪，512×512）
- ★ `img/deco/divider-*.svg`：Section 之間的手繪分隔（雪地起伏線、彩帶、毛線）
- ☆ `img/deco/snow-*.svg`、`star-*.svg`、`holly.svg`、`bell.svg`：散落小物
- ☆ `img/deco/circle.svg`、`arrow.svg`、`underline.svg`：手繪圈圈、箭頭、底線（標註截圖、強調文字用）
- ☆ `img/deco/frame.png`：手繪外框（可用 `design-ref/frame sample.png` 風格）
- ☆ `img/illust/ogp.png`：1200×630，分享到 X / Discord 時的預覽圖

## 文字素材（不是圖，但一樣要準備）
- 一句話介紹（15–25 字）
- 3–6 個功能的標題＋一兩句描述
- 支援平台清單、OneComme / OBS 最低版本
- FAQ 題目 5–10 題（可從測試時大家問過的問題整理）
- Bug 回報管道（GitHub Issues / Google 表單 / Discord）
- 授權 / 使用條款（可否商用、可否二次散布、改圖規範）
