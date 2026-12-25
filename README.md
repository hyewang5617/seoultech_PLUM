# PLUM 홈페이지

서울과학기술대학교 게임개발동아리 PLUM의 게임·활동·역사 쇼케이스입니다. 사용자 제공 Figma Make 코드를 React·TypeScript·Vite 프로젝트로 가져왔습니다.

## 실행

Node.js 22.12 이상이 필요합니다. package.json에 pnpm 버전이 고정되어 있습니다.

```powershell
corepack pnpm@10.12.1 install --frozen-lockfile --ignore-scripts
npm run dev
```

개발 주소는 `http://127.0.0.1:5173`입니다.

```powershell
npm run typecheck
npm run build
npm run preview
```

빌드 결과는 `dist/`, 빌드 미리보기는 `http://127.0.0.1:4174`입니다. 상대 경로 빌드와 해시 라우팅을 사용합니다.

## 편집 위치

- `src/App.tsx`: 홈·활동·역사·게임과 상세 갤러리, 모바일 메뉴, 다크·화이트 테마.
- `src/index.css`: 첨부 시안의 레이아웃·색상·타이포·반응형 스타일.
- `src/content.ts`: 게임·활동·연혁·공식 채널 데이터.
- `public/`: ZIP의 로고·파비콘 원본. 비율과 파일을 유지합니다.
- `assets/games/`: 기존에 검증한 게임 미디어 보관. 첨부본에 없는 연결은 추가하지 않았습니다.
- `docs/notion/summary.md`: 검증한 전체 역사·활동 원고와 출처.
- `SHOWCASE.md`: 사용자 제공 코드의 콘텐츠·미디어 편집 안내.

주소는 `#/`, `#/about`, `#/history`, `#/archive`이며 게임 상세 예시는 `#/archive/last-commute`입니다. 게임 빌드·실행·다운로드 기능은 없습니다. 첨부본에 미디어가 지정되지 않은 곳은 원래 코드의 슬롯으로 표시합니다.

## 배포

실제 배포는 활성화하지 않았습니다. 준비 파일은 `.github/workflows/pages.yml.disabled`이며 사용자 승인 후에만 켭니다. [배포 안내](.github/PAGES.md)를 참고하세요. ZIP의 Figma 배포 스크립트와 외부 계정 설정은 가져오지 않았습니다.
