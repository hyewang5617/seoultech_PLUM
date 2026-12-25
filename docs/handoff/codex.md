# Codex handoff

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
