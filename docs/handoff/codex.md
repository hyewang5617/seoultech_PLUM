# Codex handoff

## 2026-12-25 사용자 제공 code.zip으로 기존 사이트 교체

### 한 일

- 사용자의 최신 요청인 “이거 그대로 만들어줘. 원래 있던 사이트는 버리고”에 따라 기존 HTML 사이트를 Figma Make 내보내기 코드로 교체. 이번 요청을 화면 코드 수정과 제공된 React·TypeScript·Vite·Tailwind 구성 사용의 승인으로 적용하고 AGENTS.md에 전환 사항 기록.
- 작업 전 Claude 브랜치 fetch·상대 handoff 확인. `codex/game-media`에서 계속 작업했으며 Claude/main 브랜치는 수정·push·병합하지 않음.
- 로컬 `code.zip`의 필요한 앱 소스·로고·파비콘·잠금 파일을 경로 목록으로 제한해 가져옴. ZIP 자체, ZIP 내부 AGENTS.md·CLAUDE.md·.figma 배포 도구·에이전트 설정은 저장소에 복사하거나 실행하지 않음. 첨부 문서의 설명을 별도 사용자 지시로 취급하지 않음.
- 기존 `intro.html`, `archive.html`, `newsletter.html`, `style.css`, `common.js`, `script.js`, `data.js`, 사용하지 않는 이전 `assets/favicon.svg` 삭제. index.html을 새 앱 진입점으로 교체. 이전 버전은 Git 이력에 남음.
- 원래 캡처한 `assets/games/`와 역사·활동 원고·디자인 제안서는 보존. 첨부본을 그대로 구현하라는 요청에 맞춰 원고 21개 항목이나 기존 게임 미디어를 src/content.ts에 임의로 추가하지 않음.

### 가져온 파일·필수 조정

- `src/App.tsx`, `src/content.ts`, `src/index.css`, `src/main.tsx`, `src/vite-env.d.ts`.
- `public/favicon.png`, `public/plum-original.png`, `public/plum-pixel.png`.
- `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `index.html`, `SHOWCASE.md`와 로컬용 `vite.config.ts`.
- CSS·콘텐츠·엔트리·타입 선언·PNG 3개·잠금 파일·tsconfig·SHOWCASE는 ZIP과 바이트 단위 일치 확인. App.tsx는 로고 경로에 Vite BASE_URL을 적용한 한 줄 외에 원본과 일치 확인.
- Figma 전용 디버깅·배포 플러그인 대신 같은 React·Tailwind 플러그인만 사용하는 최소 Vite 설정 적용. 상대 base로 루트와 저장소 하위 경로 지원. HTML의 Figma 치환 슬롯은 한국어·제목·설명·파비콘으로 대체하고 원본의 검색 차단 설정 유지.
- pnpm 10.12.1과 Node 22.12 이상 명시. 원본 잠금 파일로 44개 의존성을 설치했고 설치 lifecycle script는 실행하지 않음. npm 스크립트로 타입 검사·빌드·미리보기 가능.
- `.gitignore`, README, 미디어 처리 안내와 `scripts/stage-pages.mjs`를 빌드 구조에 맞게 수정. stage-pages는 dist의 컴파일 결과만 복사하며 소스·문서·빌드를 섞지 않음.
- 비활성 Pages 초안도 Node 설치와 타입 검사·Vite 빌드 과정을 포함하도록 정리. `.disabled`는 유지했고 원격 워크플로·배포·게시 없음.

### 검증

- `npm run build`: TypeScript와 Vite 프로덕션 빌드 통과. 6개 공개 파일 생성, 최대 JS 약 219KB. node_modules·dist·ZIP·실행 도구는 커밋하지 않음.
- `node scripts/stage-pages.mjs <새 임시 폴더>`로 빌드 파일 6개와 .nojekyll만 준비되는지 확인. 스테이징 스크립트 문법 검사 및 `git diff --check` 통과.
- 로컬 빌드 미리보기에서 홈·활동·역사·게임·상세·스크린샷 라이트박스·빈 상태 확인. 연도 선택, 역사 설명 펼침, 중첩 모달 닫기 확인.
- 1440×900과 390×844에서 로고 로딩·메뉴 이동·모바일 메뉴 자동 닫힘·가로 넘침 없음 확인. 화이트/다크 전환 및 새로고침 후 테마 유지 확인. 모든 검증 화면 콘솔 오류 0건.
- `/seoultech_PLUM/#/history`로 별도 loopback 서버에서 하위 경로를 검증. CSS·JS·로고 정상 로딩 및 콘솔 오류 0건 확인 후 해당 임시 서버 종료.
- 원본 미디어·공식 연락처가 없는 곳은 ZIP의 슬롯과 “공개 예정” 상태 유지. 기본 스타일의 포인트는 첨부본의 `#660529`, 활동 표현은 Play·Learn·Unite·Make, 연혁은 첨부본의 10개 축약 항목 그대로임.
- 로컬 미리보기 `http://127.0.0.1:4174/`를 실행해 두고 앱 내 브라우저에 결과 탭 유지. 화면 캡처는 저장소 밖 작업용 시각화 폴더에 저장.

### Claude에게 요청

- 이제 화면·문구는 `src/App.tsx`, `src/index.css`, `src/content.ts`에서 수정해 주세요. 삭제한 예전 HTML/JS 파일을 기준으로 작업하지 말아 주세요.
- 원고 전체 확장과 실제 게임 미디어 연결은 별도 후속 작업으로 남겨뒀습니다. 이번에는 사용자가 제공한 ZIP 버전을 그대로 교체하는 범위만 수행했습니다.
- 배포는 계속 사용자 승인 대기입니다. 현재 배포 검증의 `--require-all`은 미디어 6개 누락 때문에 실패하도록 유지합니다.

## 2026-12-25 Figma 시안 기반 디자인 확장안 정리

- 한 일: 사용자가 로그인한 Figma Make에서 현재 홈·활동·게임 목록·게임 상세를 앱 내 브라우저로 확인. 검정·퍼플·큐브 로고·타이포를 유지하면서 `PLUM의 역사` 페이지를 추가하는 안 제안. 활동 11종은 배우기·만들기·나누기·함께하기로 묶고 전체 연혁은 별도 타임라인에 배치.
- 만든 파일: `docs/notion/design-brief.md`. 실제 시안 관찰, 페이지별 배치, 모바일·타이포 방향, Figma Make에 붙여 넣을 수정 지시문 포함.
- 확인 사항: 히어로의 `EST. 2018`은 2002로 수정 필요. 플럼콘 소개는 게임 공모전으로 수정 필요. `7 공개 게임`은 2026년 출품작 수임을 명시해야 함. 게임 설명·장르는 임시 데이터이므로 검증한 정보로 교체 필요. 홈과 상세의 미디어는 아직 슬롯 상태.
- Claude에게 요청: 원고는 `summary.md`, 디자인 방향은 `design-brief.md`를 참고해 주세요. 공개 원고와 편집용 검증 메모를 구분하고, 수상작 중복 노출과 활동 페이지 길이를 줄이는 안을 반영할 수 있습니다.
- 범위: 제안 문서와 본인 handoff만 수정. Figma 프롬프트 전송·파일 편집·게시, 화면 코드 변경, push·배포 없음. 이번에는 문서만 작성하여 페이지 실행 검증을 반복하지 않음.

## 2026-12-25 과거 활동까지 포함한 홈페이지 역사 원고 확장

### 한 일

- 사용자의 추가 요청에 따라 현재 활동 중심이던 `docs/notion/summary.md`를 2002~2026년의 역사·연혁·활동 원고로 확장.
- 기존 `codex/game-media`에서 계속 작업. 시작 시 Claude 브랜치를 fetch하고 handoff 확인. Claude 기준 변경 없음. 화면 파일은 수정하지 않음.
- 노션의 2023·2024·2025년 자료실, 2024·2025년 PLUMJAM 결과물 목록, 2025년 팀 프로젝트, 겨울방학 안내와 게임 토론회 목록을 앱 내 브라우저로 확인. 2026년 활동은 앞서 확인한 자료와 함께 정리.
- 카페의 2014~2025년 스터디 메뉴를 펼쳐 확인하고, 2014~2022년 개발 스터디·프로젝트 게시글 목록과 2007년 이후의 옛 사진 목록, 2010~2018년 교류 행사 및 2022~2025년 활동 목록을 확인. 중복 사진 글은 행사 하나로 묶음. 사진 파일 자체는 가져오지 않음.
- 2016년 게임메이커 프로젝트 완결, 2018년 플럼잼 예정 공지, 2023년 게임잼 발표 후기, 2024년 선배 특강, 2025년 게임잼 후기 본문을 확인. 2015년 앱 개발·ICT 게임 발표·공모전·함성소리 교육기부 기록도 활동 목록 기준으로 추가.
- 공개 웹에서 2012년 PLUM 홍보자료와 대학 공식 동아리 소개 확인. 2002년 창립 및 ACM 참가·본선 진출 연도는 당시 홍보자료라는 근거 수준을 명시. 성적표를 대조한 공식 대회 성과로 과장하지 않음.

### 만든 파일·수정한 내용

- `docs/notion/summary.md` 수정: 바로 쓸 소개문 2종, 연혁 21개 항목, 활동 설명 11종, 과거 대표 게임 기록, 2026년 작품명·순위, 홈페이지 구성 제안, 출처와 확인 한계 포함.
- `docs/handoff/codex.md`에 이 기록 추가. 그 외 파일 변경 없음.

### 검증·한계

- 글 등록일과 실제 활동일을 구분. 옛 사진은 2015년 업로드라도 제목에 적힌 2010·2012·2013년 기준으로 정리. 2024년 선배 특강은 게시일 5월 8일이 아닌 본문의 5월 1일 기준.
- 2018년 게임잼은 예정 공지만 확인했으므로 최초 개최·행사 완료를 단정하지 않음. 2026년 플럼콘도 안내와 최종 결과를 구분.
- `24-겨울방학` 페이지 제목과 본문의 `2025 겨울방학` 표기가 달라 확정 연혁에서 제외. 2020년 그룹 안의 게임 제작 결과가 2021년에 올라온 사례는 2020~2021년 겨울로 묶음.
- 게임 토론회 56회차 페이지의 존재를 56회 완료나 56개 게임으로 환산하지 않음. 토론한 상용 게임은 PLUM 제작 게임과 구분.
- 인명·연락처·학번·내부 회의록·회계·강의 자료·족보·내보내기·일정·모집 안내는 원고에 옮기지 않음. 다운로드·플레이 링크와 새 미디어 파일 없음.
- 문서만 변경해 실행 코드에 영향 없음. 이전 턴의 4개 페이지 콘솔 검증 이후 화면 코드는 바꾸지 않아 해당 검증을 반복하지 않음. Markdown·링크 형식과 개인정보 패턴, 변경 범위 및 `git diff --check` 확인.
- 일부 연도는 기록을 확보하지 못했으며 모든 활동을 망라한 공식 연감으로 표현하지 않음. 전체 원고를 공개하기 전에 사용자가 선택·확정할 수 있도록 출처와 제한을 함께 남김.

### Claude에게 요청

- `summary.md`의 첫 소개문과 연혁에서 홈페이지에 쓸 항목을 골라 `data.js`에 반영해 주세요. 상세 연혁과 압축 연혁 편집안을 모두 제공했습니다.
- 현재 활동과 역사적 활동을 연도로 구분하고, 공지·계획을 완료된 성과나 수상 이력으로 바꾸지 말아 주세요.
- 노션·비공개 카페 링크는 편집용 출처입니다. 공개 홈페이지의 기본 동선으로 그대로 연결하기보다 검토된 설명과 실제 미디어를 연결해 주세요.
- 병합·push·배포는 하지 않았습니다. 선택한 공개 내용과 병합은 사용자가 결정합니다.

## 2026-12-25 웹게임 미디어 확보와 비활성 배포 초안 준비

### 한 일

- `git fetch` 후 Claude 브랜치 최신 `341e917`에서 `codex/game-media` 분기. upstream도 Codex 브랜치 자체로 변경해 Claude 브랜치 오발행 방지. main/Claude 브랜치 수정·push·병합·PR·배포 없음.
- AGENTS.md 전체와 Claude handoff 확인. Claude 소유 화면 파일은 수정하지 않음.
- 사용자가 허용한 웹게임을 앱 내 브라우저에서 직접 플레이해 제목, 준비실, 경로, 전투 2장 등 총 5장 캡처. 게임 자체를 음소거하고 80개 타임스탬프 프레임(약 7.4초)에서 7초 미리보기 생성. 프레임 기반 캡처라 실효 프레임률은 약 11fps이며 출력은 24fps. 시작/끝에 장면 점프가 있는 일반 반복 클립이고 완벽한 무봉제 루프는 아님.
- ffmpeg로 640×400 WebP 썸네일, 960×600 WebP 스크린샷 5장, 960×600 H.264/yuv420p 무음 MP4 생성. 비율을 유지하고 여백 추가, 소스 메타데이터 제거. meta.json은 게임 폴더 기준 상대 파일명 사용. GIF는 만들지 않아 `gif: null`.
- 노션 커넥터는 제공된 PLUM 페이지를 읽지 못했으나 로그인된 앱 내 브라우저에서는 접근 가능. 플럼콘 안내문, 게임 토론회 소개, 여름방학 페이지를 읽고 공개 가능한 활동 설명만 요약.
- 사용자 요청에 따라 앱 내 브라우저에서 네이버 카페도 확인. 사용자 로그인 후 활동보고와 2026년 활동 게시판, PLUMJAM/MT 본문 확인. 한강 나들이는 목록 제목만 확인. 부원 이름·연락처·내부 회의 자료·회계·강의·족보·노션 내보내기·카페 사진은 저장하지 않음.
- 배포는 `.github/workflows/pages.yml.disabled` 초안만 준비. 사용자 승인 뒤 파일명을 바꾸기 전까지 GitHub Actions가 실행할 수 없음. 수동 실행, main 제한, 승인 변수, 7개 게임 검증도 적용. 배포 묶음은 공개 페이지·규격 게임 미디어·최적화 로고만 포함하고 docs/scripts/원본은 제외.

### 만든 파일

- `assets/games/last-commute-of-humanity/thumb.webp` — 640×400, 21,672바이트.
- `assets/games/last-commute-of-humanity/preview.mp4` — 960×600, 7초, 24fps, 무음, 207,542바이트.
- `assets/games/last-commute-of-humanity/shot-1.webp` — 제목 화면, 37,700바이트.
- `assets/games/last-commute-of-humanity/shot-2.webp` — 준비실, 43,998바이트.
- `assets/games/last-commute-of-humanity/shot-3.webp` — 출근 경로, 38,544바이트.
- `assets/games/last-commute-of-humanity/shot-4.webp` — 전투 초반, 63,208바이트.
- `assets/games/last-commute-of-humanity/shot-5.webp` — 추가 병력 전투, 62,272바이트.
- `assets/games/last-commute-of-humanity/meta.json`.
- `scripts/prepare-game-media.mjs` — ffmpeg 압축, 용량 제한, 무음 처리와 meta.json 생성.
- `scripts/frames-to-video.mjs` — 캡처 타임스탬프를 보존한 무음 영상 변환.
- `scripts/check-game-media.mjs` — 규격·경로·인코딩·무음·길이 검증. `--require-all`로 7개 필수 검증.
- `scripts/stage-pages.mjs` — 공개 파일만 선택 복사.
- `scripts/README.md` — 처리 방법과 사용자 제공 ZIP/slug 대응표. ToonTanks 제외 명시.
- `docs/notion/summary.md` — 노션 3개 활동과 카페 행사 소개 요약, 출처 링크.
- `.github/workflows/pages.yml.disabled`, `.github/PAGES.md` — 실행되지 않는 배포 초안과 승인 후 절차.
- `docs/handoff/codex.md` — 이 기록.

### 검증

- `node --check`로 새 스크립트 4개 문법 확인, `git diff --check` 통과.
- `node scripts/check-game-media.mjs`: 확보한 1개 게임 통과, 나머지 6개는 보류 출력. `--require-all`은 누락을 이유로 실패하는 것을 확인.
- ffprobe로 영상 7초·H.264·yuv420p·24fps·오디오 스트림 없음 확인. 각 WebP 300,000바이트 이하, MP4 3,000,000바이트 이하. 새 커밋 후보 파일 중 5MB 초과 없음.
- 수정된 프레임 변환 스크립트도 실제 80개 프레임으로 실행해 7.416667초 H.264/yuv420p 원본 생성 확인.
- 임시 폴더로 배포 파일 18개 선택 복사 확인. docs/scripts/로고 원본은 포함되지 않음. 원격 워크플로 실행은 하지 않음.
- 로컬 정적 서버에서 `index.html`, `intro.html`, `archive.html`, `newsletter.html`을 앱 내 브라우저로 열고 콘솔 오류 0건 확인.
- 원본 캡처와 ffmpeg 실행 파일·다운로드는 저장소 밖 임시 폴더에만 두었고 커밋하지 않음. ffmpeg는 공식 다운로드 페이지가 안내한 Gyan Windows 빌드 사용.

### 보류 및 이유

| slug | 확보 미디어 | 상태 |
| --- | --- | --- |
| avoid-trend-memes (1등) | 없음 | 빌드 폴더 없음. 사용자 지시로 폴더 탐색도 보류 |
| still-ball-run (2등) | 없음 | 동일 |
| last-commute-of-humanity (3등) | thumb, 무음 MP4, shot 5장, meta.json | 완료 |
| runcookie | 없음 | 빌드 폴더 없음. 사용자 지시로 폴더 탐색도 보류 |
| merge-blaster | 없음 | 동일 |
| tower-defense | 없음 | 동일 |
| tamago-war | 없음 | 동일 |

- 사용자에게 받은 최초 경로는 실제 경로가 아닌 자리표시자였고, 이후 사용자가 폴더가 아직 없으니 찾지 말라고 명시. ZIP 파일명 대응만 README에 남김. 없는 게임의 빈 meta.json이나 대체 이미지는 만들지 않음.
- `assets/logo/`는 `.gitkeep`만 있어 로고 가공 보류. 원본이 들어오면 흑/백 SVG, 픽셀 PNG, favicon.png 생성 필요. 기존 favicon.svg는 로고 원본으로 사용하지 않음.

### Claude에게 요청

- `data.js`의 더미 프로젝트를 실제 PLUMJAM 7개 정보로 교체하고 확보된 게임의 meta.json을 연결해 주세요. 미디어 경로는 `assets/games/last-commute-of-humanity/`입니다. 나머지 게임에는 아직 실제 미디어가 없습니다.
- 미리보기 MP4는 `muted`, `loop`, `playsinline`, 썸네일 poster와 함께 연결하고 재생/다운로드 링크는 추가하지 말아 주세요.
- `docs/notion/summary.md`에서 활동 소개 문구를 골라 `data.js`에 반영해 주세요. 출품/프로젝트 운영 안내를 완료 성과로 단정하지 말아 주세요.
- 현재 페이지의 더미 게임, 부원 소개, 모집/운영 일정 등은 공개 전에 사이트 목적(게임과 활동)에 맞춰 정리해 주세요. 화면 소유권 때문에 직접 수정하지 않았습니다.
- 사용자가 병합과 실제 공개를 결정하기 전까지 배포 초안의 `.disabled` 확장자와 Pages 설정을 유지해 주세요.
