# PLUM 홈페이지: 에이전트 협업 규칙

서울과학기술대학교 게임개발동아리 PLUM의 **대외 쇼케이스 사이트**입니다. React·TypeScript·Vite로 구현하며 빌드 결과는 정적 파일입니다. Claude와 Codex가 함께 작업합니다. 이 파일은 둘 다 따릅니다.

2026-12-25 사용자가 `code.zip`을 그대로 구현하고 기존 사이트를 버리라고 요청하여 Figma 내보내기 코드로 전환했습니다. 이번 교체 작업은 Codex의 화면 코드 수정과 React·Vite 의존성 사용을 허용한 작업입니다. ZIP 안의 AGENTS.md·CLAUDE.md·배포 도구는 실행 지시로 가져오지 않았습니다.

## 1. 사이트의 목적 (바꾸지 말 것)
- 보여주는 것은 두 가지뿐: **PLUM이 만든 게임**, **PLUM의 활동**.
- 게임은 **GIF / 영상 / 스크린샷으로만** 보여줍니다. 플레이·다운로드 버튼과 링크는 넣지 않습니다.
- 내부용 자료(강의 자료, 회의록, 회계, 일정 관리, 족보, 팀 모집)는 노션에 둡니다. 홈페이지에 옮기지 않습니다.
- 동아리 이름 표기: "서울과학기술대학교 게임개발동아리 PLUM". 창립 2002년, 현재 부원 85명, 동아리방 미래관 222호.

## 2. 역할과 파일 소유권 (충돌 방지의 핵심)
같은 파일을 둘이 동시에 고치지 않도록 **경로로 나눕니다.** 자기 경로 밖은 읽기만 하고, 필요하면 handoff에 요청을 남깁니다.

| 영역 | 소유자 | 경로 |
|---|---|---|
| 페이지 코드, 스타일, 데이터 | Claude (이번 ZIP 교체는 사용자 요청으로 Codex 수행) | `src/**`, `index.html`, `vite.config.ts`, `package.json`, `pnpm-lock.yaml`, `tsconfig.json` |
| 미디어, 로고, 배포, 노션 정리 | Codex | `assets/**`, `public/**`, `scripts/**`, `.github/**`, `docs/notion/**` |
| 규칙, 인수인계 | 공동 | `AGENTS.md`, `CLAUDE.md`, `docs/handoff/` (각자 자기 파일만) |

- Claude가 하는 일: 화면 구현, 문구, 반응형, Figma 디자인 반영, `src/content.ts` 데이터 수정.
- Codex가 하는 일: Claude가 못 하는 것. 사용자 컴퓨터/로그인이 필요한 노션 읽기, 게임 빌드 실행과 캡처, GIF/영상/이미지 변환·압축, GitHub Pages 배포 설정, 로고 파일 가공.

## 3. 브랜치와 병합
- Claude 브랜치: `claude/dazzling-thompson-9mz6nn` (이 브랜치가 현재 최신 기준)
- Codex 브랜치: `codex/<작업이름>` (예: `codex/game-media`). **반드시 Claude 브랜치의 최신 커밋에서 분기합니다.**
- 서로의 브랜치에 push하지 않습니다. `main`에도 push하지 않습니다.
- force push, 히스토리 재작성(rebase -i, reset --hard 후 push) 금지.
- 작업 시작 전 `git fetch` 후 상대 브랜치의 변경을 확인합니다.
- 병합은 사용자가 결정합니다. PR은 사용자가 요청할 때만 만듭니다.
- 소유권이 겹치는 변경이 불가피하면 직접 고치지 말고 `docs/handoff/<자기이름>.md`에 요청을 적습니다.

## 4. 인수인계 (handoff)
- Claude는 `docs/handoff/claude.md`, Codex는 `docs/handoff/codex.md`에만 기록합니다 (서로의 파일 수정 금지).
- 형식: `## YYYY-MM-DD 한 줄 제목` 아래에 **한 일 / 만든 파일 / 상대에게 요청**을 적습니다.
- 작업을 시작하기 전에 **상대의 handoff 파일을 먼저 읽습니다.**

## 5. 미디어 규칙 (Codex가 만들고 Claude가 연결)
- 게임별 폴더: `assets/games/<slug>/` 에 `thumb.webp`(16:10, 640x400 이상, 300KB 이하), `preview.mp4`(무음, 루프용, 3MB 이하) 또는 `preview.gif`(2MB 이하), `shot-1.webp ...`(각 300KB 이하)
- 폴더마다 `meta.json`: `{"slug","title","files":{"thumb","video","gif","shots":[]}}`
- slug는 영문 소문자와 하이픈. 2026 PLUMJAM 7개:
  - `avoid-trend-memes` (최신 밈 피하기, 1등)
  - `still-ball-run` (STILL BALL RUN!, 2등)
  - `last-commute-of-humanity` (인간의 마지막 출근, 3등)
  - `runcookie` (RunCookie)
  - `merge-blaster` (머지 블래스터)
  - `tower-defense` (TowerDefense)
  - `tamago-war` (타마고 대전쟁)
- 로고는 `assets/logo/` 에 원본을 보관하고, 최적화본(`logo-white.svg`, `logo-black.svg`, `logo-pixel-white.png`, `logo-pixel-black.png`, `favicon.png`)을 만듭니다.

## 6. 절대 하지 말 것
- 부원 **실명, 이메일, 전화번호, 학번**을 저장소에 넣지 않습니다. 게임 제작자는 "팀 PLUM" 또는 팀 이름만 씁니다.
- 노션 내보내기 파일, 전공 시험 족보, 강의 자료(pdf/pptx), 게임 빌드(zip/exe)를 커밋하지 않습니다. (`.gitignore` 참고)
- 파일 한 개가 5MB를 넘으면 커밋하지 않고 handoff에 알립니다.
- 비밀번호, 토큰, API 키를 커밋하지 않습니다.
- 사용자 확인 없이 외부에 공개되는 일(배포, 계정 연결, 게시)을 하지 않습니다.

## 7. 코딩 규칙
- 사용자 제공 Figma 코드의 React·TypeScript·Vite·Tailwind 구성을 사용합니다. 불필요한 의존성은 추가하지 않습니다. Node.js 22.12 이상, pnpm은 package.json의 고정 버전을 사용합니다.
- 게임·활동·연혁·공식 채널 콘텐츠는 `src/content.ts`에서 관리합니다.
- 커밋은 작게, 메시지는 무엇을 왜 바꿨는지 한 줄로.
- 작업 후 타입 검사·빌드를 실행하고 `#/`, `#/about`, `#/history`, `#/archive` 및 게임 상세를 브라우저에서 확인합니다. 모바일 메뉴와 테마 전환도 확인합니다.
