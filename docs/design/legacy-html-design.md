# 예전 HTML 사이트 디자인 기록 (Claude 구현)

> 상태: **보관용.** 현재 사이트는 React + TypeScript + Vite로 교체되었고, 이 문서의 디자인은 "따올 요소를 고르는 참고 자료"입니다. 예전 구조로 되돌리지 않습니다.
> 원본 코드: 커밋 `341e917` (브랜치 `claude/dazzling-thompson-9mz6nn`). 삭제된 뒤에도 git 기록에 남아 있습니다.
> 스크린샷: `docs/design/legacy-html/*.jpg` (1280px 데스크톱, 390px 모바일)

## 0. 예전 사이트를 직접 열어 보는 방법
저장소 폴더를 건드리지 않고 별도 폴더에 꺼냅니다.
```bash
git worktree add ../plum-legacy 341e917
# ../plum-legacy/index.html 을 브라우저로 열기 (빌드 필요 없음)
git worktree remove ../plum-legacy   # 다 본 뒤 정리
```
특정 파일만 읽을 때: `git show 341e917:style.css`, `git show 341e917:common.js`

## 1. 한눈에 보는 성격
- 어두운 배경(거의 검정, 보라 기운) + **플럼 퍼플** 포인트 하나. 보조로 핑크는 그라데이션과 숫자 강조에만.
- 둥근 카드(18px), 얇은 1px 보더, hover 시 위로 6px 뜨며 보더가 보라색으로 바뀜.
- 큰 굵은 한글 제목 + 영문 대문자 라벨(letter-spacing 넓게)로 섹션을 구분.
- 정적 HTML 4페이지, 프레임워크 없음. 콘텐츠는 `data.js` 한 곳.
- 로고는 임시 "P" 글자 마크(보라→핑크 그라데이션 사각형)였고, **실제 큐브 로고는 쓰지 않았음.** 현재 사이트의 큐브 로고가 우선.

## 2. 디자인 토큰
```css
:root{
  --bg:#0e0b16;      /* 페이지 배경 */
  --bg2:#15111f;     /* 교차 섹션 배경(.alt) */
  --card:#1c1729;    /* 카드 표면 */
  --line:#2d2640;    /* 1px 보더 */
  --text:#f2effa;
  --muted:#a59fba;   /* 보조 텍스트 */
  --p:#8b5cf6;       /* 포인트 퍼플 */
  --p2:#c084fc;      /* 밝은 퍼플(라벨, 링크, 숫자) */
  --pink:#f472b6;    /* 보조 핑크(그라데이션, 번호) */
  --r:18px;          /* 카드 둥글기 */
}
```
- 글꼴: 한글 `Noto Sans KR`(400/500/700/900), 영문·숫자 `Space Grotesk`(500/700). 숫자·라벨·날짜에 Space Grotesk.
- 제목: `clamp(28px,4vw,44px)` weight 900. 히어로 `clamp(40px,7vw,84px)`.
- 본문 line-height 1.7, 섹션 위아래 padding 120px(모바일 80px), 컨테이너 max-width 1120px + 좌우 24px.
- 중단점: 860px(2열화, 햄버거 메뉴), 560px(1열화).
- 포인트 그라데이션: `linear-gradient(90deg, #8b5cf6, #a855f7)`(버튼), `linear-gradient(135deg,#5b21b6,#a21caf)`(JOIN US 띠), 텍스트 강조 `#c084fc → #f472b6`.

## 3. 페이지 구성(정보 구조)
- 메뉴: 동아리 소개 / 게임 아카이빙 / PLUM 소식지 / JOIN US(알약형 버튼)
- **메인**: 히어로 → "무엇이 하고싶나요?" 카드 마퀴 → CURRENT STATUS 숫자 3개 → 일정+공지 2단 → 최근 게임 3개 → JOIN US 보라 띠 → 푸터
- **동아리 소개**: sticky 탭(인사말/비전/활동/현황/연혁) → 각 섹션
- **게임 아카이빙**: 연도 필터 칩 → 3열 카드 → 페이지네이션 → 상세 모달
- **소식지**: 아코디언 리스트
(※ 현재 사이트는 홈·활동·역사·게임 구조이므로, 위 페이지가 아니라 아래 "컴포넌트"를 골라 쓰는 용도.)

## 4. 컴포넌트 카탈로그 (가져오기 후보)
각 항목의 원본은 `341e917:style.css`의 해당 클래스.

| 컴포넌트 | 클래스 | 모양과 동작 | 스크린샷 |
|---|---|---|---|
| 상단바 | `.nav` | 고정, 스크롤 20px 이상이면 반투명+blur+하단 보더. 활성 메뉴는 흰색 | 모든 컷 |
| 히어로 배경 | `#bg` canvas | 보라/핑크 **픽셀 사각형**(4~14px)이 천천히 위로 떠오름. 입자 수는 `min(70, 폭/18)` | 01 |
| 회전 키워드 | `#rot` | 2.2초마다 위로 사라지며(opacity+translateY) 교체. 키워드: 게임 공유/협업 경험/네트워킹/팀원 모집/동기 부여 | 01 |
| 스크롤 표시 | `.scroll` | 하단 중앙 세로선이 위→아래로 채워지는 무한 애니메이션 | 01 |
| 마퀴 카드 | `.marquee .track` | 이모지 카드 5장 무한 가로 스크롤(40s), hover 시 정지, 양끝 페이드 mask | 02 |
| 현황 숫자 | `.status b` | 큰 Space Grotesk 숫자가 스크롤 진입 시 1.2초 카운트업(ease-out cubic) | 02 |
| 목록 행 | `.news li`, `.sched li` | 뱃지+제목+날짜 한 줄, hover 시 왼쪽으로 10px 밀림. 일정은 핑크 날짜 | 03 |
| 게임 카드 | `.proj`, `.thumb` | 16:10 그라데이션 썸네일(첫 글자 큰 표시) + 본문. hover 시 뜸 | 03, 07 |
| 필터 칩 | `.filters button` | 알약형, 선택 시 보라 채움 | 07 |
| 페이지네이션 | `.pager` | 원형 ‹ › 버튼 + "1 / 3" | 07 |
| 상세 모달 | `.modal .sheet` | blur 배경, 520px 시트, Esc/바깥 클릭/× 로 닫기 | 08 |
| 아코디언 | `.acc .row` | 클릭하면 본문 펼침(`aria-expanded` 갱신) | 09 |
| 세로 타임라인 | `.timeline` | 왼쪽 2px 선 + 보라 점(바깥에 배경색 4px 링), 연도는 Space Grotesk 22px 보라 | 06 |
| 활동·가치 카드 | `.card .ico` | 핑크 번호(01~04) + 제목 + 설명 | 05 |
| 멤버 카드 | `.avatar` | 원형 이니셜(색 20% 투명 배경+같은 색 글자) | 05 |
| 탭 내비 | `.tabs` | sticky, 알약형 앵커 칩(섹션 점프) | 05, 06 |
| JOIN US 띠 | `.recruit` | 보라→마젠타 대각 그라데이션 풀폭, 흰 버튼 + 테두리 버튼 | 04 |
| 스크롤 등장 | `.reveal` | opacity 0→1 + translateY 28px→0 (0.7s), IntersectionObserver | 전체 |

## 5. 모션 규칙
- 등장: `IntersectionObserver` threshold 0.12, 한 번만 실행. 숫자는 threshold 0.6.
- hover: 카드 `translateY(-6px)` + 보더 `--p`, 버튼 `translateY(-2px)`. 전환 0.25~0.3s.
- `prefers-reduced-motion: reduce`이면 모든 애니메이션 제거, `.reveal`은 즉시 표시.
- 접근성: 메뉴 버튼 `aria-expanded`, 모달 `aria-hidden`/Esc, 카드 `tabindex=0` + Enter로 열기.

## 6. 현재(React) 사이트로 가져올 때의 제안
현재 에이전트가 판단하세요. **현재 디자인(큐브 로고, Play/Learn/Unite/Make, 다크·화이트 테마)이 우선**이고, 아래는 충돌하지 않는 것만 추린 후보입니다.

가져오기 좋음 (현재 구조에 덧붙이기 쉬움)
1. **스크롤 등장 훅**: `useReveal()`(IntersectionObserver → `in` 클래스). 새 의존성 없음.
2. **숫자 카운트업 훅**: 활동/현황 숫자(2002, 85 등)에 적용.
3. **타임라인 모양**: 보라 점 + 왼쪽 선. 연혁 21항목 표시에 적합.
4. **히어로 픽셀 입자 canvas**: 큐브 로고의 픽셀 버전과 잘 어울림. 색은 현재 팔레트로 교체.
5. **마퀴 카드**: 홈에서 활동/키워드를 흘려 보여줄 때.
6. **회전 키워드**: Play/Learn/Unite/Make 단어를 돌리는 방식으로 변형 가능.

주의 (그대로 쓰면 안 됨)
- 색: 예전은 보라 단일 포인트. 현재 팔레트·화이트 테마용 토큰으로 **변수만 매핑**하고 값은 현재 것을 따를 것.
- 일정·공지·소식지·팀 모집은 대외 쇼케이스 목적에 맞지 않아 가져오지 않음(AGENTS.md 1번).
- 게임 카드의 플레이/다운로드 버튼은 없었고, 앞으로도 추가 금지.
- 예전 임시 "P" 마크, 더미 데이터(김플럼 등 가상 인물), 2018 창립 같은 값은 **틀린 값이므로 가져오지 말 것.** 실제 사실은 `docs/notion/summary.md` 기준.

## 7. 이식용 코드 조각 (React)
```ts
// useReveal.ts: 스크롤 등장
import { useEffect, useRef } from 'react';
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return ref;
}
```
```css
.reveal{opacity:0;transform:translateY(28px);transition:opacity .7s,transform .7s}
.reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.reveal{opacity:1;transform:none;transition:none}}
```
```ts
// useCountUp.ts: 숫자 카운트업(ease-out cubic, 1.2s)
export function countUp(el: HTMLElement, to: number, ms = 1200) {
  const t0 = performance.now();
  const tick = (t: number) => {
    const k = Math.min((t - t0) / ms, 1);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
```

## 8. 바뀌는 단어(회전 키워드) 버전 정리
같은 "단어만 바뀌는 효과"가 위치별로 세 가지 모양이 있었습니다. 어느 것을 쓸지 고를 때 참고하세요.

| 버전 | 위치와 모양 | 단어 | 출처 |
|---|---|---|---|
| A. 첫 버전 | 히어로 큰 제목 **중간**: "우리는 [게임]으로 이야기합니다" | 게임 / 기획 / 코드 / 아트 / 사운드 / 도전 | 커밋 `2e79f02` (스크린샷 `00-first-version-hero-1~3.jpg`). **조사가 어색한 버그**: "코드으로"처럼 받침 유무에 따라 으로/로가 틀림 |
| B. 마지막 HTML 버전 | 히어로 설명 문장 **맨 앞**: "[게임 공유], 그리고 함께 만드는 즐거움." | 게임 공유 / 협업 경험 / 네트워킹 / 팀원 모집 / 동기 부여 | 커밋 `341e917` (스크린샷 `01-home-hero.jpg`) |
| C. 참고 사이트 INGAME | 두 번째 화면 "무엇이 하고싶나요?" **위의 흰색 알약 라벨** 한 단어. 위치 고정, 겹쳐 놓고 opacity로 교차 페이드(0.5s) | 게임 공유 / 협업 경험 / 네트워킹 / 동기 부여 / 팀원 모집 | 참고 사이트 관찰 |

- "문장 끝의 단어가 바뀌는" 모양은 A, B, C 어디에도 없었음. 그런 모양을 쓰려면 새로 설계해야 함 (이때 받침에 따라 조사가 틀리지 않게 "게임을 만들어요"처럼 조사까지 단어에 포함할 것).
- C 방식(자리 고정 + 교차 페이드)은 단어 길이가 달라도 레이아웃이 흔들리지 않아 가장 안전함.
