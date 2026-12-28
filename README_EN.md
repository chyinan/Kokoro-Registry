<div align="center">
  <a href="README.md">简体中文</a> | <a href="README_ZH-TW.md">繁體中文</a> | <a href="README_EN.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_RU.md">Русский</a>
</div>

# Kokoro Registry

The official marketplace for [Kokoro Engine](https://github.com/chyinan/Kokoro-Engine). Open **Settings → Tools & extensions → Explore → Online Market** to browse and install content.

[Market index](https://raw.githubusercontent.com/chyinan/Kokoro-Registry/main/registry/v1/index.json) · [Download package versions](https://github.com/chyinan/Kokoro-Registry/releases/tag/packages)

## Contributing

Put characters in `characters/<id>/` and themes or extensions in `mods/<id>/`. Start from a similar package, choose a unique ID, follow semantic versioning, and include license information and asset credits. If a mod needs a new built-in capability, implement it in the engine first. Bump the version whenever you change a published package so existing ZIP files stay intact.

With Node.js 22, run `node scripts/build-content-registry.mjs` to check manifests, paths, assets, archive sizes, and SHA-256 checksums. Submit only source files in your pull request. Describe what the package does, which permissions it needs, and which engine versions it supports. Maintainers review licensing and test the package before merging.

In `mod.json`, add a `name` and `description` for each language under `locales`. The market and installed list try the exact tag, the base language, then the top-level defaults.

[`mods/lunar-desk/mod.json`](mods/lunar-desk/mod.json)

Character packages can declare `name`, `description`, and an optional `greeting` per language in `character.json` under `locales`. [`characters/echo/character.json`](characters/echo/character.json)

## Publishing

After a merge into `main`, GitHub Actions uploads new versions to the `packages` release. Once it verifies the published files, it updates `registry/v1/index.json`. You can rerun failed jobs from the Actions tab. To roll back, restore the source files from a previously published version and keep historical downloads available.

See each package’s license file for the scope of the MIT license.

### Self-contained VRM characters

Add a redistributable `model.vrm` at the character package root and document the model license, creator and source in the root license notice. The builder stamps the content ID into `runtime.vrm_model` in the ZIP only. Bump the package version when changing the avatar; exclude older clients in `engine_version`. Card-only packages and standalone library IDs remain supported. The model is limited to 256 MiB; non-model ZIP bytes keep their 64 MiB budget. This does not increase MOD limits or permissions.
