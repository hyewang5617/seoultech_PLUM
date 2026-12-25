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

## 2026-12-25 홈 큐브 조각 애니메이션
- 한 일: 홈 첫 화면의 큐브 로고를 사용자 제공 누끼 4조각으로 바꾸고 조각마다 시차를 두고 위아래로 움직이게 함(동작 줄이기 설정에서는 정지).
- 만든 파일: `public/cube-{top,left,right,center}.png`
- 바꾼 파일: `src/App.tsx`, `src/index.css`
- 상대에게 요청: public/은 Codex 소유 경로라 알림. 조각 PNG를 최적화하면 파일명과 비율을 유지해 주세요.

## 2026-12-25 큐브 조각 호버·이동
- 한 일: 조각에 마우스를 올리면 #660529, 클릭하면 활동 범주로 이동(위 Play, 왼쪽 Learn, 중간 Unite, 오른쪽 Make). 누끼 외곽선을 CSS clip-path로 옮겨 클릭 영역을 조각 모양에 맞춤.
- 바꾼 파일: `src/App.tsx`, `src/index.css`
- 직전 항목의 `public/cube-*.png`는 더 쓰지 않아 삭제(최적화 요청 취소).

## 2026-12-25 버튼 삭제
- 한 일: 상단 "문의하기" 버튼, 홈 첫 화면의 "만든 게임 보기"·"활동 보기" 버튼 삭제. 페이지 아래 문의 영역은 유지.
- 바꾼 파일: `src/App.tsx`

## 2026-12-25 대표 게임을 흐르는 박스로 변경
- 한 일: 큰 슬라이더 대신 9bb5f66 사이트의 marquee 방식(너비 260px·모바일 220px, 오른쪽→왼쪽 자동 이동, 마우스를 올리면 정지, 일시정지 버튼)으로 수상작 3편을 반복 표시. 슬라이더 코드와 CSS 삭제.
- 바꾼 파일: `src/App.tsx`, `src/index.css`

## 2026-12-25 넘어가는 문구와 소개 위치 이동
- 한 일: 홈 첫 화면의 소개 문단을 활동 페이지 상단으로 옮기고, 그 자리에 "PLUM에서 ~" 문구가 2.2초마다 바뀌게 함(동작 줄이기 설정에서는 첫 문구 고정). 문구는 `src/content.ts`의 `heroPhrases`.
- 바꾼 파일: `src/content.ts`, `src/App.tsx`, `src/index.css`

## 2026-12-25 동아리 소개 탭
- 한 일: 메뉴 첫 항목에 "동아리 소개"(`#/intro`) 추가. 짧은 소개와 창립·부원·동아리방(AGENTS.md 기준)을 표시. 활동 페이지 상단 설명은 원래 문구로 복원.
- 바꾼 파일: `src/App.tsx`

## 2026-12-25 예전 사이트의 모션 규칙 이식
- 한 일: 스크롤 등장(`useReveal`), 숫자 카운트업(2002·85·7), 모션 줄이기 대응. 동아리 소개에 "2026 PLUMJAM 출품작 7편" 카드 추가.
- 만든 파일: `src/motion.tsx` / 바꾼 파일: `src/App.tsx`, `src/index.css` (브랜치 `claude/legacy-motion`)
- 겹쳐서 기존 것을 유지(사용자 확인): 카드 hover 3px(규칙은 6px), 연혁 카드는 hover 이동 없음. 버튼 hover 2px·0.2s는 기존 그대로.
- 겹쳐서 등장 효과를 뺀 것: 흐르는 게임 박스(marquee), 홈 첫 화면(큐브·넘어가는 문구). 연혁은 카드 대신 항목(li)에 적용.
- 확인: `npm run build`, 1440px·390px에서 화면 이동 후 등장, 모달·스크린샷 확대, 테마, 모바일 메뉴. 모션 줄이기 설정은 코드만 확인하고 실제 화면으로는 미확인.

## 2026-12-25 창립 연도 카운트다운
- 한 일: 창립 카드 숫자가 올해에서 2002까지 줄어들며 표시.
- 바꾼 파일: `src/motion.tsx`, `src/App.tsx`

## 2026-12-25 홈 가입·문의 안내
- 한 일: 사용자 요청으로 홈 아래에 "가입·문의" 영역 추가(가입 신청·이메일·Instagram·동아리방). 홈에서는 기존 문의 띠 대신 이 영역이 `#contact`. 주소는 `src/content.ts`의 `joinHref`, `channels`에 넣으면 링크가 됨(이메일은 `mailto:` 포함). 현재 모두 "공개 예정".
- 바꾼 파일: `src/content.ts`, `src/App.tsx` (브랜치 `claude/join-contact`, main 기준)

## 2026-12-25 단어만 바뀌는 회전 문구
- 한 일: 홈의 "PLUM에서 ~" 줄을 "게임 공유, 그리고 함께 만드는 즐거움."으로 바꾸고 첫 단어만 2.2초마다 교체(가장 긴 단어 기준 너비 고정, 탭 숨김 시 정지, 모션 줄이기면 첫 단어 고정, 스크린리더는 문장 한 번).
- 바꾼 파일: `src/content.ts`(`rotatingWords`), `src/App.tsx`, `src/index.css` (브랜치 `claude/hero-rotating-word`, `claude/join-contact` 위)
- 확인: 빌드, 1440px·390px 한 줄·흔들림 없음, 5단어 순서, 테마·모바일 메뉴. 탭 숨김·모션 줄이기는 코드만 확인.

## 2026-12-25 알약 라벨 회전 키워드
- 한 일: 홈 "PLUM 활동" 섹션 위에 알약 라벨 추가. 5개 단어를 3초마다 0.5s 교차 페이드, 크기는 가장 긴 단어 기준(grid로 겹침), 탭 숨김 시 정지, 모션 줄이기면 첫 단어 고정, aria-live 없음.
- 바꾼 파일: `src/content.ts`(`pillWords`), `src/App.tsx`, `src/index.css` (브랜치 `claude/keyword-pill`, `claude/hero-rotating-word` 위)
- 참고: 히어로 문장의 회전 단어와 같은 5개 단어가 홈에 두 곳에서 따로 돈다.
- 확인: 빌드, 1440px·390px 크기 고정, 순서, 두 테마 대비(9.95 / 7.37), 모바일 메뉴. 탭 숨김·모션 줄이기는 코드만 확인.

## 2026-12-25 알약 단어 변경
- 한 일: 사용자 선택으로 알약 단어를 활동 이름(알고리즘 스터디·게임 토론회·PLUMJAM·플럼콘·선배 특강)으로 교체. 히어로 문장은 그대로.
- 바꾼 파일: `src/content.ts`

## 2026-12-25 히어로 원래 문장 복원
- 한 일: 사용자 제공 원문 "게임을 좋아하는 우리가 모여, [키워드]의 기회를 만들어요."로 교체. 키워드는 알약(`KeywordPill`)에서 교차 페이드: 게임 공유→협업 경험→네트워킹→팀원 모집→동기 부여. 이전 `.rot` 코드는 삭제.
- 바꾼 파일: `src/App.tsx`, `src/index.css`

## 2026-12-25 히어로 문장 모양·움직임 변경
- 한 일: 히어로 키워드의 알약 테두리·배경 제거, 문장 크기 절반(30px→15px, 모바일은 가독성 때문에 최소 12px), 단어가 위에서 내려오고 아래로 빠지게 변경.
- 바꾼 파일: `src/App.tsx`, `src/index.css`

## 2026-12-25 히어로 문장 한 줄
- 한 일: 히어로 문장의 줄바꿈 제거.
- 바꾼 파일: `src/App.tsx`

## 2026-12-25 "PLUM 활동" 위 알약 삭제
- 한 일: 활동 이름 알약과 `pillWords`, 알약 모양 CSS 삭제. 히어로 단어 회전은 유지.
- 바꾼 파일: `src/App.tsx`, `src/content.ts`, `src/index.css`

## 2026-12-25 검은색 파비콘
- 한 일: 탭 아이콘을 흰 큐브에서 검은 큐브로 변경.
- 만든 파일: `public/favicon-black.png` (public/은 Codex 소유 경로라 알림) / 바꾼 파일: `index.html`

## 2026-12-25 홈 소개·1년 활동 줄
- 한 일: 홈 "PLUM 활동"에 동아리 소개 문단과 가로 1년 활동 줄 추가(640px 이하는 세로). 일정은 `src/content.ts`의 `yearPlan`.
- 주의: 3–6월/7–8월/10월/12–2월 구분은 과거 기록에서 묶은 것이며 올해 확정 일정이 아님. 공개 전 동아리 확인 필요. 플럼콘은 시기 미확인이라 제외.
- 바꾼 파일: `src/App.tsx`, `src/content.ts`, `src/index.css`

## 2026-12-25 홈 소개 문단 삭제
- 한 일: 사용자 요청으로 홈의 소개 문단 삭제(동아리 소개 탭에는 유지). 일정 줄은 유지.
- 바꾼 파일: `src/App.tsx`, `src/index.css`

## 2026-12-25 히어로 작은 글자 삭제
- 한 일: "FIG 01 / PLUM CUBE", "P / L / U / M", "SINCE 2002 / SEOUL, KR"와 관련 CSS 삭제. "SCROLL TO EXPLORE"는 유지. (브랜치 `claude/hero-labels`)
- 바꾼 파일: `src/App.tsx`, `src/index.css`
