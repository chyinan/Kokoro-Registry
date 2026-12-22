<div align="center">
  <a href="README.md">简体中文</a> | <a href="README_ZH-TW.md">繁體中文</a> | <a href="README_EN.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_RU.md">Русский</a>
</div>

# Kokoro Registry

[Kokoro Engine](https://github.com/chyinan/Kokoro-Engine) の公式マーケットです。「設定 → ツールと拡張 → 見つける → オンラインマーケット」からコンテンツを探してインストールできます。

[マーケットのインデックス](https://raw.githubusercontent.com/chyinan/Kokoro-Registry/main/registry/v1/index.json) · [各バージョンのダウンロード](https://github.com/chyinan/Kokoro-Registry/releases/tag/packages)

## コンテンツの投稿

キャラクターは `characters/<id>/` に、テーマや機能拡張は `mods/<id>/` に配置します。似たパッケージをひな形に、固有の ID とセマンティック バージョンを設定し、ライセンスと素材の出典を明記してください。エンジンに新しい機能が必要な場合は、先にエンジン側で実装します。公開済みの ZIP を維持するため、内容を変更する際はバージョンを上げてください。

Node.js 22 で `node scripts/build-content-registry.mjs` を実行し、マニフェスト、パス、素材、ファイルサイズ、SHA-256 を検証します。プルリクエストにはソースファイルのみを含め、用途、必要な権限、対応バージョンを記載してください。メンテナーがライセンスと動作を確認してからマージします。

`mod.json` の `locales` に言語ごとの `name` と `description` を指定します。言語タグ、基本言語、最上位の既定値の順で表示します。

[`mods/lunar-desk/mod.json`](mods/lunar-desk/mod.json)

キャラクターの `character.json` では、`locales` に言語ごとの `name`、`description`、任意の `greeting` を指定できます。 [`characters/echo/character.json`](characters/echo/character.json)

## 公開

`main` へのマージ後、GitHub Actions が新しいバージョンを `packages` リリースにアップロードします。公開ファイルの検証が済むと、`registry/v1/index.json` が自動で更新されます。失敗した場合は Actions タブから再実行できます。以前のバージョンに戻すには、過去のダウンロードを残したまま、そのバージョンのソースファイルを復元してください。

MIT ライセンスの適用範囲は各パッケージのライセンスファイルをご確認ください。
