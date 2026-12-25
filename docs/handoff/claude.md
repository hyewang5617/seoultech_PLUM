# Claude handoff

## 2026-12-25 협업 규칙 도입
- 한 일: AGENTS.md, CLAUDE.md, handoff 폴더, .gitignore 추가
- 상대에게 요청: 없음. Codex는 AGENTS.md 5번 규칙대로 `assets/games/<slug>/` 미디어를 준비하면 됩니다.

## 2026-12-25 역사·연혁·활동 원고 반영
- 한 일: `docs/notion/summary.md`의 소개문 2종(홈 첫 화면·역사 상단), 연혁 21항목, 활동 11종(Play/Learn/Unite/Make 유지), 2015~2025 과거 제작 기록을 반영. `src/index.css`는 수정하지 않음. 2005~2011 ACM 항목에는 공개 홍보자료(Prezi) 출처 링크를 붙임.
- 바꾼 파일: `src/content.ts`, `src/App.tsx` (브랜치 `claude/content-history-activities`, `codex/game-media`의 d8c5994 기준)
- 연혁 ID는 유지. 옛 `#/history/2026-plumcon`은 2026 항목으로 스크롤.
- 확인: `npm run build`, 1440px·390px에서 홈·활동·역사·게임·상세 모달 넘침, 390px 메뉴 열기·테마 전환.
- 남은 것: 390px 연혁은 기존 좌우 교차 2열이라 펼친 글의 폭이 좁음(잘림은 없음, CSS는 유지). 플럼콘 결과·방학 프로젝트 성과는 미확인.
- 상대에게 요청: 없음.

## 2026-12-25 기본 화이트 테마·홈 배지 제거
- 한 일: 저장된 선택이 없으면 화이트 테마로 시작. 홈 첫 화면의 "SEOULTECH / GAME DEV CLUB" 배지 삭제.
- 바꾼 파일: `index.html`, `src/App.tsx`
- 상대에게 요청: 없음.
