# GitHub Pages 배포 초안

`workflows/pages.yml.disabled`는 GitHub Actions가 읽지 않는 준비 파일이다. 현재 자동 배포, Pages 활성화, 원격 게시를 수행하지 않는다.

사용자가 실제 공개를 승인한 뒤에만 다음 절차를 진행한다.

1. `src/content.ts`의 콘텐츠와 실제 미디어 연결을 마치고, 사용자가 병합할 브랜치와 공개 내용을 검토한다. 현재는 사용자 제공 Figma 코드의 미디어 슬롯을 그대로 사용한다.
2. 7개 게임을 `node scripts/check-game-media.mjs --require-all`로 검증한다. 의존성 설치 후 `npm run build`로 타입 검사와 Vite 빌드를 실행하고, `node scripts/stage-pages.mjs <새 임시 폴더>`의 결과를 검토한다. 스크립트는 `dist/`의 컴파일된 공개 파일만 복사한다. docs, scripts, 개발 소스와 게임 빌드는 배포하지 않는다. 첨부본에서 사용하는 public 로고 3개는 포함한다.
3. 사용자 승인 후 `pages.yml.disabled`를 `pages.yml`로 바꾼다. 저장소 Pages 소스를 GitHub Actions로 설정하고 `PLUM_PAGES_APPROVED=true` 저장소 변수를 추가한다. `github-pages` 환경에 main 브랜치 제한과 필요 시 승인자를 설정한다.
4. 사용자가 결정한 병합이 끝난 main에서 수동 실행하고 `publish-plum`을 입력한다. push 이벤트로는 실행하지 않는다.

아직 `--require-all`은 미디어가 없는 게임 때문에 실패하는 것이 정상이다. 공개 전에 첨부본의 미디어 슬롯과 축약 원고를 검토해야 한다. 해시 라우팅과 상대 URL로 저장소 하위 경로를 지원하며 검색 차단 메타 태그도 아직 유지한다.

공식 참고: [GitHub Pages 사용자 지정 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
