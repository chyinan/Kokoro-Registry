<div align="center">
  <a href="README.md">简体中文</a> | <a href="README_ZH-TW.md">繁體中文</a> | <a href="README_EN.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_RU.md">Русский</a>
</div>

# Kokoro Registry

這裡是 [Kokoro Engine](https://github.com/chyinan/Kokoro-Engine) 的官方線上市集。開啟「設定 → 工具與擴充 → 探索 → 線上市集」即可瀏覽並安裝內容。

[市集索引](https://raw.githubusercontent.com/chyinan/Kokoro-Registry/main/registry/v1/index.json) · [下載歷史版本](https://github.com/chyinan/Kokoro-Registry/releases/tag/packages)

## 提交內容

角色放在 `characters/<id>/`，主題和功能擴充放在 `mods/<id>/`。可複製類似的套件作為起點，指定唯一的 ID，採用語意化版本，並附上授權說明和素材來源。若模組需要新的內建功能，請先在引擎中實作。修改已發布的套件時，請提高版本號，保留原有的 ZIP 檔案。

使用 Node.js 22 執行 `node scripts/build-content-registry.mjs`，檢查套件清單、路徑、資源、檔案大小及 SHA-256。PR 只提交原始檔，並說明用途、權限及相容版本。維護者會在合併前檢查授權及實際執行效果。

在 `mod.json` 的 `locales` 中為各語言填寫 `name` 和 `description`。依序使用完整語言標籤、主要語言和頂層預設值。

[`mods/lunar-desk/mod.json`](mods/lunar-desk/mod.json)

角色套件可在 `character.json` 的 `locales` 中填寫各語言的 `name`、`description` 和選填的 `greeting`。 [`characters/echo/character.json`](characters/echo/character.json)

## 發布

合併到 `main` 後，GitHub Actions 會將新版本上傳至 `packages` 發行頁面。驗證發布的檔案後，工作流程會自動更新 `registry/v1/index.json`。若發布失敗，可在 Actions 中重新執行。若需回復舊版，請將原始檔還原至先前發布的版本，保留歷史下載。

MIT 授權範圍請參閱各套件的授權檔案。
