/* =========================================================
   網站設定：常改的東西都集中在這裡
   改完存檔、重新整理網頁就會套用到所有對應的按鈕和文字
   ========================================================= */
window.SITE = {
  // 插件版本（顯示在 Hero 和下載按鈕上）
  version: "v1.0",

  // 下載連結
  // GitHub Release 每次發版都把 zip 取同一個檔名，這個網址就會永遠指向最新版：
  // https://github.com/<帳號>/<repo>/releases/latest/download/onecomme-advent-gifts.zip
  downloadUrl: "https://github.com/tairuicontact/2026-christmas-open-gifts/releases/latest/download/onecomme-advent-gifts.zip",

  // 問題回報
  email: "tairui.contact@gmail.com",
  formUrl: "https://forms.gle/FZwd8nA3mKY7JXL88",
  mailSubject: "【Christmas Gifts】問題回報",

  // 回報範本（「複製回報範本」按鈕和 Email 內文會用這段）
  reportTemplate: [
    "■ 插件版本：",
    "■ OneComme 版本：",
    "■ OBS 版本：",
    "■ 直播平台：",
    "■ 發生了什麼：",
    "■ 怎麼重現（步驟）：",
    "■ 截圖 / 錄影：",
  ].join("\n"),
};
