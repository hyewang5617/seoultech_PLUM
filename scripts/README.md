# 게임 미디어 처리

Node.js와 ffmpeg/ffprobe를 사용하며 npm 패키지는 필요 없다. 빌드·압축파일·원본 녹화는 저장소 밖 임시 폴더에 둔다. 이미지는 개인정보가 없는 게임 화면인지 먼저 확인한다. ToonTanks는 대상에서 제외한다.

## 녹화 변환

게임별로 실제 플레이 5–10초와 서로 다른 화면 3–5장을 준비한 후 실행한다. `--shot`은 3–5번 지정한다. `--thumb`을 생략하면 첫 스크린샷을 쓴다.

```powershell
$env:FFMPEG = 'C:/tools/ffmpeg/bin/ffmpeg.exe'
$env:FFPROBE = 'C:/tools/ffmpeg/bin/ffprobe.exe'
node scripts/prepare-game-media.mjs --slug last-commute-of-humanity --video C:/capture/play.mp4 --duration 7 --thumb C:/capture/title.jpg --shot C:/capture/room.jpg --shot C:/capture/map.jpg --shot C:/capture/battle.jpg
node scripts/check-game-media.mjs
```

640×400 썸네일과 960×600 스크린샷은 원래 화면 비율을 보존하고 여백을 넣는다. WebP 품질을 단계적으로 낮춰 각 300,000바이트 이하로 맞춘다. 미리보기는 H.264/yuv420p, 24fps, faststart, 무음이며 3,000,000바이트 이하이다. 원본 메타데이터를 제거한다. 제한을 맞추지 못하면 assets에 복사하지 않고 실패한다. 기존 게임 폴더를 덮어쓰지 않는다. MP4는 페이지에서 반복 재생하도록 Claude가 연결해야 하며, 자연스러운 끝/시작 연결은 사람이 확인한다.

## 브라우저 프레임으로 녹화한 경우

연속 브라우저 스크린샷 `play-000.jpg` 등의 파일과 밀리초 캡처 시작 시각 배열 `[{"i":0,"at":0},{"i":1,"at":100},...]`을 저장소 밖에 준비한다. 캡처 시각을 유지해 무음 원본 영상을 만든다. 이 방식은 약 10fps 캡처이므로 빠른 액션은 일반 화면 녹화를 권장한다.

```powershell
node scripts/frames-to-video.mjs C:/capture C:/capture/play-timing.json C:/capture/play.mp4
```

## 검증과 배포 파일 준비

`check-game-media.mjs`는 썸네일 비율·해상도, WebP/MP4 인코딩, 오디오 제거, 영상 길이, 파일 크기, meta.json 참조를 확인한다. 없는 게임은 보류로 출력한다. `--require-all`이면 7개가 모두 있어야 통과한다.

`npm run build` 후 `stage-pages.mjs <새 출력 폴더>`를 실행하면 `dist/`의 컴파일된 공개 파일만 복사한다. 현재 첨부 시안에서 사용하는 public 로고·파비콘 3개도 포함한다. 개발 소스와 docs/scripts는 제외한다. 배포 설정은 `.github/PAGES.md`를 참고한다. 실제 활성화는 사용자 승인 후에만 한다.

## 빌드 대응표

| slug | 사용자 제공 ZIP 이름 |
| --- | --- |
| avoid-trend-memes | Avoid_Trend_Memes.zip |
| still-ball-run | STILL_BALL_RUN!.zip |
| last-commute-of-humanity | plumjam-web-0.1.0.zip |
| runcookie | RunCookie.zip |
| merge-blaster | MergeBlaster_v1.0_Win64.zip |
| tower-defense | TowerDefense_Build_v1.0.0.zip |
| tamago-war | tamagowar.zip |

로고는 `assets/logo/`에 실제 원본이 들어온 후 가공한다. 기존 `assets/favicon.svg`는 새 로고의 원본으로 간주하지 않는다.
