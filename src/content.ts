export type MediaAsset = {
  kind: "video" | "gif" | "image";
  src: string;
  alt: string;
  poster?: string;
};
export type Game = {
  id: string;
  title: string;
  eventId: string;
  award?: 1 | 2 | 3;
  genre?: string;
  description?: string;
  colors: [string, string];
  cover?: MediaAsset;
  screenshots?: MediaAsset[];
};
export const showcases = [{ id: "2026-plumjam", year: 2026, name: "PLUMJAM" }];
export function eventLabel(id: string) {
  const event = showcases.find((item) => item.id === id);
  return event ? `${event.year} ${event.name}` : id;
}
const eventId = "2026-plumjam";
export const games: Game[] = [
  {
    id: "meme-dodge",
    title: "최신 밈 피하기",
    eventId,
    award: 1,
    colors: ["#141026", "#7040b4"],
  },
  {
    id: "still-ball-run",
    title: "STILL BALL RUN!",
    eventId,
    award: 2,
    colors: ["#10263a", "#267987"],
  },
  {
    id: "last-commute",
    title: "인간의 마지막 출근",
    eventId,
    award: 3,
    colors: ["#30202d", "#8b4c55"],
  },
  {
    id: "run-cookie",
    title: "RunCookie",
    eventId,
    colors: ["#342219", "#8f5c30"],
  },
  {
    id: "merge-blaster",
    title: "머지 블래스터",
    eventId,
    colors: ["#252448", "#5447a0"],
  },
  {
    id: "tower-defense",
    title: "TowerDefense",
    eventId,
    colors: ["#182d23", "#426d43"],
  },
  {
    id: "tamago-war",
    title: "타마고 대전쟁",
    eventId,
    colors: ["#332039", "#88477a"],
  },
];

// 공식 주소가 확인되면 입력합니다. 이메일은 mailto:를 포함합니다.
export const channels = [
  { label: "이메일", href: "" },
  { label: "Instagram", href: "" },
  { label: "YouTube", href: "" },
];

export const clubIntro =
  "PLUM은 2002년에 시작한 서울과학기술대학교 게임개발동아리입니다. 프로그래밍과 게임 엔진을 함께 배우고, 팀을 이루어 게임을 만들며, 작품과 제작 경험을 나눕니다.";

type ActivityGroup = {
  id: string;
  title: string;
  english: string;
  summary: string;
  colors: [string, string];
  photo?: MediaAsset;
  items: { title: string; body: string; period?: string }[];
};
export const activities: ActivityGroup[] = [
  {
    id: "learn",
    title: "배우기",
    english: "LEARN",
    summary: "프로그래밍·엔진 스터디와 선배 특강",
    colors: ["#18172e", "#523586"],
    items: [
      {
        title: "프로그래밍·알고리즘",
        body: "C와 C++로 프로그래밍의 기초를 익히고, 알고리즘 문제를 풀며 서로의 접근 방식을 비교합니다.",
      },
      {
        title: "게임 엔진 스터디",
        body: "Unity와 Unreal로 게임 화면, 입력, 캐릭터 동작을 구현하며 게임 제작에 필요한 기능을 익힙니다.",
      },
      {
        title: "선배 특강",
        body: "선배들의 작업 경험을 듣고 게임 제작과 진로에 관한 이야기를 나눕니다.",
      },
    ],
  },
  {
    id: "make",
    title: "만들기",
    english: "MAKE",
    summary: "팀 프로젝트, PLUMJAM, 플럼콘",
    colors: ["#142734", "#2c617e"],
    items: [
      {
        title: "팀·방학 프로젝트",
        body: "기획·프로그래밍·아트·사운드 역할을 나누고, 팀의 아이디어를 게임으로 구현합니다.",
      },
      {
        title: "PLUMJAM",
        body: "팀을 꾸려 짧은 기간 안에 아이디어를 게임으로 만드는 교내 게임잼입니다.",
      },
      { title: "플럼콘", body: "PLUM이 주관하는 게임 공모전입니다.", period: "2026년 안내" },
      {
        title: "공모전·외부 프로젝트",
        body: "교내 활동을 넘어 공모전과 외부 프로젝트에도 도전한 기록이 있습니다.",
        period: "2014~2019년 기록",
      },
    ],
  },
  {
    id: "share",
    title: "나누기",
    english: "SHARE",
    summary: "게임 토론회, 교육기부, 작품 공유",
    colors: ["#2a1c30", "#643760"],
    items: [
      {
        title: "게임 토론회",
        body: "게임의 규칙, 이야기, 조작감이 플레이 경험에 어떤 영향을 주는지 각자의 관점으로 이야기합니다.",
      },
      {
        title: "교육기부",
        body: "동아리에서 쌓은 배움과 경험을 학교 밖과 나눈 활동입니다.",
        period: "2014~2019년 기록",
      },
      {
        title: "작품 공유·동아리 홍보",
        body: "부원들이 만든 게임과 작업 과정을 소개하며 PLUM의 활동을 알립니다.",
      },
    ],
  },
  {
    id: "connect",
    title: "함께하기",
    english: "CONNECT",
    summary: "MT·나들이·교류",
    colors: ["#192d2b", "#38685c"],
    items: [
      {
        title: "MT·나들이·교류",
        body: "모임과 나들이를 통해 서로를 알아가고, 함께 작업할 동료와 교류합니다.",
      },
    ],
  },
];

type HistoryEntry = {
  id: string;
  period: string;
  title: string;
  status?: string;
  featured?: boolean;
  home?: boolean;
  detail?: string;
  source?: { label: string; href: string };
  photo?: MediaAsset;
};
export const history: HistoryEntry[] = [
  {
    id: "founding",
    period: "2002",
    title: "PLUM 창립",
    featured: true,
    home: true,
  },
  {
    id: "early-exchange",
    period: "2002–2013",
    title: "프로그래밍과 초기 교류 활동",
  },
  {
    id: "game-development",
    period: "2014–2019",
    title: "Unity·게임메이커·Unreal로 게임 제작",
    featured: true,
    home: true,
  },
  {
    id: "long-projects",
    period: "2014–2019",
    title: "장기 프로젝트와 외부 도전, 교육기부",
  },
  {
    id: "game-jam-notice",
    period: "2018",
    title: "게임잼 예정 공지",
    status: "당시 안내",
    detail: "게임잼을 열 계획이 공지되었습니다. 개최 결과를 나타내는 기록은 아닙니다.",
  },
  {
    id: "development-studies",
    period: "2020–2023",
    title: "게임 개발·방학 스터디",
  },
  {
    id: "game-jams-and-presentations",
    period: "2020–2023",
    title: "게임잼과 발표",
    featured: true,
    home: true,
  },
  {
    id: "engines-and-talks",
    period: "2024–현재",
    title: "게임 엔진 학습과 선배 특강",
    home: true,
  },
  {
    id: "2026-plumjam",
    period: "2026",
    title: "2026 PLUMJAM 출품작",
    featured: true,
    home: true,
    detail: "게임 페이지에서 2026 PLUMJAM 출품작 7편을 살펴볼 수 있습니다.",
  },
  {
    id: "2026-plumcon",
    period: "2026",
    title: "플럼콘 안내",
    status: "당시 안내",
    detail: "PLUM이 주관하는 게임 공모전 안내입니다. 개최 결과나 수상 이력을 나타내지 않습니다.",
  },
];
