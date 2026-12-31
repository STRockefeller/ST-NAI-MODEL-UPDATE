# NovelAI Model Update

給 SillyTavern 1.20.2 的暫用前端擴充套件。沿用 ST 的連線、金鑰管理與生成流程，不需要修改伺服器或安裝額外套件。

## 安裝

將 ZIP 解壓縮到 SillyTavern 目錄下的 `data/default-user/extensions/ST-NAI-MODEL-UPDATE/`，確認該資料夾直接包含 `manifest.json` 和 `index.js`。多帳號環境請把 `default-user` 換成自己的使用者資料夾。重新整理 ST 頁面。

## 文字生成

1. 在 API Connections 選 **Text Completion → Generic (OpenAI-compatible)**。原本的 NovelAI 選單維持不變。
2. 把 Server URL 設為 `https://text.novelai.net/oa/v1`，在 Generic 的 API key 欄位另填一次 NovelAI 的持久 API Token。若原先使用其他 Generic 服務，請先保留原設定，切換服務前確認網址與金鑰配對正確。
3. 在 Available Models 選 **GLM-4.6** 或 **Xialong**。若伺服器已列出模型，可能會直接顯示 `glm-4-6` 或 `xialong-v1`。選取後 ST 會嘗試連線。
4. 如果模型清單查詢失敗，勾選 **Bypass status check** 再按 **Connect**，送出一則訊息確認能生成。略過檢查不代表金鑰或帳號權限有效。Xialong 需要 Opus 訂閱。

## 圖片生成

在 ST 設定好原本的 NovelAI 金鑰，啟用內建 Image Generation，將 Source 切到 **NovelAI Diffusion**。在 Model 選 **NAI Diffusion Anime V5 (Full)** 或 **NAI Diffusion Anime V5 (Curated)**。

建議先用 `k_euler_ancestral` 和 `karras`，關閉 SMEA、SMEA Dyn、Variety+ 和 Decrisper。擴充套件不會自動改動取樣設定。生成圖片可能消耗 Anlas。

## 移除

先切回 ST 原生支援的模型，再停用擴充套件或移除其資料夾並重新整理。Generic 的網址及金鑰由 ST 保存，請視需要切回原服務與對應金鑰。

## 驗證範圍

以 ST 1.20.2 的選單和部分生成函式模擬測試模型切換、選單重建、重複選項與模型 ID。尚未使用付費帳號驗證實際生成。
