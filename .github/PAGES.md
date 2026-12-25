# GitHub Pages 배포 초안

`workflows/pages.yml.disabled`는 GitHub Actions가 읽지 않는 준비 파일이다. 현재 자동 배포, Pages 활성화, 원격 게시를 수행하지 않는다.

사용자가 실제 공개를 승인한 뒤에만 다음 절차를 진행한다.

1. Claude가 화면과 `data.js`의 실제 콘텐츠 연결을 마치고, 사용자가 병합할 브랜치와 공개 내용을 검토한다.
2. 7개 게임을 `node scripts/check-game-media.mjs --require-all`로 검증하고, `node scripts/stage-pages.mjs <새 임시 폴더>`의 결과를 검토한다. 스크립트는 공개 페이지와 규격 미디어만 복사한다. 로고 원본, docs, scripts, 게임 빌드는 배포하지 않는다.
3. 사용자 승인 후 `pages.yml.disabled`를 `pages.yml`로 바꾼다. 저장소 Pages 소스를 GitHub Actions로 설정하고 `PLUM_PAGES_APPROVED=true` 저장소 변수를 추가한다. `github-pages` 환경에 main 브랜치 제한과 필요 시 승인자를 설정한다.
4. 사용자가 결정한 병합이 끝난 main에서 수동 실행하고 `publish-plum`을 입력한다. push 이벤트로는 실행하지 않는다.

아직 `--require-all`은 빌드가 없는 게임 때문에 실패하는 것이 정상이다. 공개 전에 기본 더미 데이터와 내부 운영 메뉴가 남아 있지 않은지도 Claude와 검토해야 한다.

공식 참고: [GitHub Pages 사용자 지정 워크플로](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
