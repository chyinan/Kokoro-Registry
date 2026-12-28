<div align="center">
  <a href="README.md">简体中文</a> | <a href="README_ZH-TW.md">繁體中文</a> | <a href="README_EN.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_RU.md">Русский</a>
</div>

# Kokoro Registry

[Kokoro Engine](https://github.com/chyinan/Kokoro-Engine) 的官方线上市场。打开「设置 → 工具与扩展 → 探索 → 线上市场」即可选择内容。

[市场索引](https://raw.githubusercontent.com/chyinan/Kokoro-Registry/main/registry/v1/index.json) · [下载历史版本](https://github.com/chyinan/Kokoro-Registry/releases/tag/packages)

## 提交内容

角色放在 `characters/<id>/`，主题和功能扩展放在 `mods/<id>/`。复制相近的目录作为起点，使用独立 ID 和语义版本，附上授权说明和素材来源。内置功能模组依赖客户端实现，新增能力需先在引擎中支持。现有内容变更时提升版本号，保持已发布的同名 ZIP 内容固定。

使用 Node.js 22 执行 `node scripts/build-content-registry.mjs` 检查清单、路径、资源、包大小及 SHA-256。PR 只提交源文件，说明用途、权限及兼容版本。请维护者审查授权和实际运行效果后合并。

在 `mod.json` 的 `locales` 中为每种语言填写 `name` 和 `description`。市场和已安装页面会先匹配完整语言标签，再匹配主语言，最后使用顶层默认值。

[`mods/lunar-desk/mod.json`](mods/lunar-desk/mod.json)

角色包在 `character.json` 的 `locales` 中填写 `name`、`description` 和可选的 `greeting`。 [`characters/echo/character.json`](characters/echo/character.json)

### 自带 VRM 的角色包

在角色目录根部放一份 **`model.vrm`**（自包含 VRM 0.x/1.0，最多 256 MiB），在 `LICENSE` 中说明模型作者、来源及再分发许可。打包器自动在 ZIP 的 `character.json` 中填写 `runtime.vrm_model` 内容 ID，不修改创作者的原始卡片。勿填本地路径或下载链接；若手写 ID，必须与模型字节匹配。只有角色卡、不带模型的旧包无需改动。

模型变化时提升角色包版本，在 `engine_version` 中排除尚不支持该功能的旧引擎。角色包其余 ZIP 内容仍限 64 MiB，整个 ZIP 上限 320 MiB；MOD 的规则不变。容量较大的资产还需满足源代码托管方的单文件限制。可自行托管**完整版本化 ZIP**，通过客户端既有的社区 HTTPS 导入测试；不要把大型模型提交到引擎本体。这里并未上线网页投稿或 Steam Workshop。

## 发布

合并到 main 后，GitHub Actions 将新版本上传到 packages Release。校验已发布的文件后，工作流自动更新 `registry/v1/index.json`。失败时可在 Actions 中重新运行。回滚时将源文件恢复到已发布的旧版本，保留历史下载。

MIT 授权范围见各包许可文件。
