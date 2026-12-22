<div align="center">
  <a href="README.md">简体中文</a> | <a href="README_ZH-TW.md">繁體中文</a> | <a href="README_EN.md">English</a> | <a href="README_JA.md">日本語</a> | <a href="README_KO.md">한국어</a> | <a href="README_RU.md">Русский</a>
</div>

# Kokoro Registry

[Kokoro Engine](https://github.com/chyinan/Kokoro-Engine)의 공식 온라인 마켓입니다. **설정 → 도구 및 확장 → 탐색 → 온라인 마켓**에서 콘텐츠를 찾아 설치할 수 있습니다.

[마켓 색인](https://raw.githubusercontent.com/chyinan/Kokoro-Registry/main/registry/v1/index.json) · [버전별 다운로드](https://github.com/chyinan/Kokoro-Registry/releases/tag/packages)

## 콘텐츠 기여하기

캐릭터는 `characters/<id>/`에, 테마와 확장 기능은 `mods/<id>/`에 넣습니다. 비슷한 패키지를 복사한 뒤 고유 ID와 시맨틱 버전을 지정하고 라이선스와 자료 출처를 명시하세요. 모드에 새로운 내장 기능이 필요하면 엔진에 먼저 구현하세요. 이미 배포된 ZIP 파일을 유지하려면 내용을 바꿀 때 버전 번호를 올려 주세요.

Node.js 22에서 `node scripts/build-content-registry.mjs`를 실행해 매니페스트, 경로, 리소스, 파일 크기와 SHA-256 체크섬을 검증하세요. 풀 리퀘스트에는 소스 파일만 포함하고 용도, 필요한 권한, 호환되는 엔진 버전을 설명해 주세요. 관리자가 라이선스와 실제 동작을 확인한 후 병합합니다.

`mod.json`의 `locales`에 언어별 `name`과 `description`을 추가하세요. 전체 언어 태그, 기본 언어, 최상위 기본값 순으로 표시합니다.

[`mods/lunar-desk/mod.json`](mods/lunar-desk/mod.json)

캐릭터의 `character.json`에서 `locales`에 언어별 `name`, `description`, 선택 사항인 `greeting`을 지정하세요. [`characters/echo/character.json`](characters/echo/character.json)

## 배포

`main`에 병합하면 GitHub Actions가 새 버전을 `packages` 릴리스에 업로드합니다. 배포 파일 검증이 끝나면 `registry/v1/index.json`을 자동으로 갱신합니다. 실패한 작업은 Actions 탭에서 다시 실행할 수 있습니다. 이전 버전으로 되돌리려면 기존 다운로드를 유지한 채 해당 버전의 소스 파일을 복원하세요.

MIT 라이선스 적용 범위는 각 패키지의 라이선스 파일에서 확인하세요.
