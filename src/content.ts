import shot1 from "../assets/games/last-commute-of-humanity/shot-1.webp";
import shot2 from "../assets/games/last-commute-of-humanity/shot-2.webp";
import shot3 from "../assets/games/last-commute-of-humanity/shot-3.webp";
import shot4 from "../assets/games/last-commute-of-humanity/shot-4.webp";
import shot5 from "../assets/games/last-commute-of-humanity/shot-5.webp";

// 홈 배경으로 돌아가는 게임 화면과, 그 위에 차례로 나오는 문장. 줄을 더하면 늘어납니다.
export const storyShots = [shot1, shot2, shot3, shot4, shot5];
export const storyTexts = ["혼자 품었던 상상,", "함께라면 어디까지 만들어볼 수 있을까요?"];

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
// 가입 신청 폼 주소 (https://)
export const joinHref = "";

export const channels = [
  { label: "이메일", href: "" },
  { label: "Instagram", href: "" },
  { label: "YouTube", href: "" },
];

export const shortIntro =
  "서울과학기술대학교 게임개발동아리 PLUM은 2002년부터 게임을 만들고 함께 배우는 활동을 이어오고 있습니다. 프로그래밍과 게임 엔진 스터디에서 시작해 팀 프로젝트, 게임잼, 게임 토론회까지, 게임을 좋아하는 사람들이 창작의 경험을 나누는 곳입니다.";

// 홈 첫 화면 문장에서 번갈아 나오는 단어 (순서대로 반복)
export const rotatingWords = ["게임 공유", "협업 경험", "네트워킹", "팀원 모집", "동기 부여"];

// 홈의 1년 활동 줄. 과거 기록의 시기를 묶은 것이라, 올해 일정이 정해지면 여기서 고칩니다.
export const yearPlan = [
  { when: "3–6월", title: "스터디 · 토론회 · MT" },
  { when: "7–8월", title: "여름방학 프로젝트" },
  { when: "10월", title: "PLUMJAM" },
  { when: "12–2월", title: "겨울방학 스터디" },
];

// 동아리 소개 > 커뮤니티 탭. href가 비어 있으면 "링크 공개 예정"으로 표시합니다.
export const communities = [
  {
    logo: "cafe" as const,
    title: "네이버 카페",
    goal: "플럼의 전통과 내부 자료를 지킵니다.",
    audience: "부원 내부용",
    items: ["활동 사진", "회계", "기타 내부 자료"],
    href: "https://cafe.naver.com/seoultechplum",
  },
  {
    logo: "notion" as const,
    title: "노션",
    goal: "만들고 배운 과정을 포트폴리오로 보여줍니다.",
    audience: "활동 기록",
    items: ["프로젝트 진행 과정", "스터디 내용", "포트폴리오 기록"],
    href: "https://app.notion.com/p/Plum-1e690c957a2e43c08c68430e29e05366?source=copy_link",
  },
  {
    logo: "discord" as const,
    title: "디스코드",
    goal: "부원과 선배가 자유롭게 만납니다.",
    audience: "부원 · 플럼 출신 선배",
    items: ["친목 · 게임팟", "비대면 프로젝트 회의", "취업 · 게임 엔진 정보", "자유 질문 · 게임 공유", "선배님과의 교류"],
    href: "",
  },
];

export const historyIntro = [
  "PLUM은 2002년 게임 제작 동아리로 출발했습니다. 초기에는 프로그래밍 학습과 경시대회 참가, 프로그램 개발을 함께했고, 이후 Unity·Unreal·게임메이커를 활용한 게임 제작과 팀 프로젝트의 기록을 쌓아왔습니다. 선배들의 경험과 동료들의 배움을 나누며, 직접 기획하고 구현한 결과물을 함께 선보이는 문화를 이어가고 있습니다.",
  "오늘의 PLUM은 게임 개발 스터디와 프로젝트, PLUMJAM, 플럼콘, 게임 토론회를 통해 다양한 방식으로 게임을 만나고 있습니다. 게임을 만드는 경험과 플레이를 돌아보는 대화, 서로의 작품을 나누는 시간을 통해 함께 성장합니다.",
];

type ActivityGroup = {
  id: string;
  title: string;
  english: string;
  summary: string;
  colors: [string, string];
  photo?: MediaAsset;
  items: { title: string; body: string; record?: string; period?: string }[];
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
        title: "프로그래밍·알고리즘 스터디",
        body: "C와 C++부터 알고리즘과 자료구조까지, 게임 개발의 바탕이 되는 프로그래밍을 함께 공부합니다. 과거 ACM 경시대회 준비와 학습 활동의 경험을 이어받아 서로의 풀이와 구현 방법을 나누며 기초를 다집니다.",
        record:
          "2016년에는 C·C++·Java·ACM 스터디 기록이 있고, 2023년에는 C/C++·알고리즘·자료구조, 2025년에는 언어·알고리즘 스터디를 진행했습니다.",
      },
      {
        title: "게임 엔진 스터디",
        body: "Unity와 Unreal 등 게임 엔진을 함께 익히고 배운 내용을 게임 제작으로 연결합니다. 기초 사용법부터 직접 움직이는 게임을 구현하는 과정까지, 혼자 막히는 부분을 동료들과 나누며 개발 경험을 쌓습니다.",
        record:
          "2014년 Unity3D, 2016년 게임메이커, 2019년 Unreal, 2024년 Unreal Engine 5, 2026년 Unity·Unreal까지 여러 세대의 엔진 학습 기록이 있습니다.",
      },
      {
        title: "선배 특강과 경험 공유",
        body: "먼저 현장을 경험한 선배들의 이야기를 듣고 개발자로 성장하는 데 필요한 역량과 경험을 나눕니다. 서로 다른 세대가 연결되어 개발과 진로를 함께 생각하는 시간입니다.",
        record:
          "2024년 5월 1일 특강에서는 개발자에게 기대하는 역량과 백엔드 개발 경험을 주제로 이야기를 나눴습니다.",
        period: "2024년 기록",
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
        title: "팀 프로젝트와 방학 프로젝트",
        body: "직접 만들고 싶은 게임을 정하고 기획과 구현을 함께 진행합니다. 장기 팀 프로젝트와 방학 프로젝트를 통해 아이디어를 구체적인 결과물로 옮기고 개발 과정에서 협업의 경험을 쌓습니다.",
        record:
          "2015년 장기 프로젝트의 ‘틀린 그림 찾기’ 발표, 2016년 게임메이커 방학 제작, 2025년 팀 프로젝트 기록이 있습니다. 2026년 여름방학에는 언리얼 스터디·알고리즘 소모임·유니티 MCP 등의 주제가 안내되었습니다.",
      },
      {
        title: "PLUMJAM",
        body: "주어진 시간과 주제 안에서 팀을 이루어 게임을 만드는 PLUM의 게임잼입니다. 아이디어를 정하고 개발한 뒤 서로의 결과물을 나누는 과정을 통해 짧은 기간 안에 하나의 게임을 만들어보는 경험을 쌓습니다.",
        record:
          "2018년 진행 예정 공지(8월 30일~9월 1일), 2023년 발표, 2024년 결과물 목록, 2025년 여름방학 후기, 2026년 10월 3~4일 개최 기록이 있습니다.",
      },
      {
        title: "플럼콘",
        body: "PLUM이 주관하는 게임 공모전입니다. 자유로운 주제로 만든 게임을 선보이며 여름방학 프로젝트와 PLUMJAM의 작품도 출품할 수 있도록 안내하고 있습니다. 게임 개발에 도전하고 작품을 발전시키는 계기를 만드는 활동입니다.",
        record:
          "2026년 안내문에서 제1회로 소개했습니다.",
        period: "2026년 안내",
      },
      {
        title: "공모전·외부 프로젝트 도전",
        body: "PLUM의 과거 기록에는 앱 개발과 ICT 창작, 다양한 아이디어 공모전에 도전한 활동도 남아 있습니다. 배운 기술을 새로운 프로젝트와 발표로 연결해온 경험입니다.",
        record:
          "2015년 ICT 창작대전에서는 Leap Motion을 활용한 인체 탐험 게임의 본선 발표·최종 시연·예고편 기록이 있습니다. 앱 개발·Withus 활동과 웨어러블·여행 아이디어 공모전 관련 기록도 남아 있습니다.",
        period: "과거 기록",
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
        body: "다양한 장르의 게임을 직접 경험하고 장점과 아쉬운 점, 인상 깊었던 요소를 함께 이야기합니다. 같은 게임을 서로 다른 시선으로 돌아보며 좋은 게임의 조건과 개발 아이디어를 탐구합니다.",
        record:
          "2023년 겨울방학 모집 소개와 56회차까지의 기록 페이지가 남아 있습니다.",
      },
      {
        title: "교육기부",
        body: "함께 배운 기술을 밖으로 나누는 활동도 진행했습니다. 2015년에는 함성소리 교육기부에 참여해 스크래치 게임 제작과 로봇 활용을 주제로 학습 경험을 나눈 기록이 있습니다.",
        record:
          "중학생을 대상으로 한 활동이었습니다.",
        period: "2015년 기록",
      },
      {
        title: "작품 공유와 동아리 홍보",
        body: "직접 만든 작품과 활동을 기록하고 공유합니다. 작품 게시판과 게임잼 결과물, 동아리 홍보 영상을 통해 PLUM에서 쌓아온 경험을 다음 사람들에게 전합니다.",
        record:
          "졸업작품·PLUM작품 게시판을 두었고, 2022년과 2025년에는 홍보 영상 기록을 남겼습니다.",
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
        title: "MT·나들이·교류 활동",
        body: "개발을 함께하는 동료를 알아가는 시간도 PLUM의 한 부분입니다. MT와 나들이, 체육 활동 등으로 서로 가까워지고 함께 만드는 즐거움을 동아리 생활 속에서도 나눕니다.",
        record:
          "2010년 봄 MT, 2012년 봄·가을 MT, 2013년 봄 MT, 2015년 물총대전·체육대회·MT, 2016년 봄·여름 MT와 가을 나들이, 2017년 가을 MT, 2018년 봄소풍·여름 MT, 2022·2023·2024·2026년 MT와 2023·2026년 한강 나들이 기록이 있습니다.",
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
const acmSource = { label: "2012년 PLUM 홍보자료", href: "https://prezi.com/ziflcpj4r-w7/plum-/" };

export const history: HistoryEntry[] = [
  {
    id: "founding",
    period: "2002",
    title: "PLUM 창립",
    featured: true,
    home: true,
    detail:
      "게임 제작 동아리 PLUM을 창립했습니다.",
  },
  {
    id: "early-exchange",
    period: "2005",
    title: "ACM 아시아지역 본선 진출",
    detail:
      "당시 홍보자료에 기재된 실적입니다.",
    source: acmSource,
  },
  {
    id: "acm-2007",
    period: "2007",
    title: "ACM 아시아지역 본선 진출",
    detail:
      "당시 홍보자료에 기재된 실적입니다.",
    source: acmSource,
  },
  {
    id: "acm-study",
    period: "2008–2010",
    title: "ACM 참가와 프로그래밍 학습",
    detail:
      "ACM 참가와 프로그래밍 학습을 이어갔습니다.",
    source: acmSource,
  },
  {
    id: "exchange-2010",
    period: "2010",
    title: "봄 MT와 졸업식",
    detail:
      "봄 MT와 졸업식 등 교류 활동의 기록을 남겼습니다.",
  },
  {
    id: "acm-2011",
    period: "2011",
    title: "ACM 아시아지역 본선 진출",
    detail:
      "당시 홍보자료에 본선 진출 실적이 기록되어 있습니다.",
    source: acmSource,
  },
  {
    id: "exchange-2012",
    period: "2012",
    title: "봄·가을 MT",
    detail:
      "봄·가을 MT 등 부원 교류 활동을 진행했습니다.",
  },
  {
    id: "exchange-2013",
    period: "2013",
    title: "활동 사진 기록",
    detail:
      "봄 MT를 비롯한 동아리 활동의 사진 기록을 남겼습니다.",
  },
  {
    id: "game-development",
    period: "2014",
    title: "여러 분야 학습과 Unity 팀 프로젝트",
    featured: true,
    home: true,
    detail:
      "C·ACM·Unity3D·안드로이드 등 여러 분야를 배우고 Unity 팀 프로젝트를 진행했습니다.",
  },
  {
    id: "long-projects",
    period: "2015",
    title: "장기 프로젝트·외부 도전·교육기부",
    detail:
      "장기 팀 프로젝트, 앱 개발, ICT 분야 게임 제작과 교육기부로 활동을 넓혔습니다. 장기 프로젝트의 ‘틀린 그림 찾기’ 발표, Leap Motion을 활용한 인체 탐험 게임의 발표·시연 기록이 남아 있습니다.",
  },
  {
    id: "gamemaker-2016",
    period: "2016",
    title: "게임메이커 방학 프로젝트",
    detail:
      "게임메이커 프로젝트로 방학 동안 게임의 기본 구조를 구현하고 결과물을 남겼습니다. 보완할 부분이 남아 있던 작업으로, 정식 출시작은 아닙니다. C·C++·Java·ACM 스터디 기록도 남아 있습니다.",
  },
  {
    id: "study-2017",
    period: "2017",
    title: "Unity·프로그래밍 학습과 가을 MT",
    detail:
      "Unity와 프로그래밍·알고리즘 학습을 이어가고 가을 MT 등 교류 활동을 진행했습니다.",
  },
  {
    id: "game-jam-notice",
    period: "2018",
    title: "스터디·MT와 플럼잼 안내",
    detail:
      "Unity·C/C++·ACM 스터디와 봄소풍·여름 MT를 진행하고 플럼잼 운영을 안내했습니다. 게임잼은 예정 공지까지 확인된 기록입니다.",
  },
  {
    id: "unreal-2019",
    period: "2019",
    title: "Unreal 스터디와 팀 프로젝트",
    detail:
      "Unreal 스터디와 언리얼 팀 프로젝트 기록을 남기고 C/C++·ACM 학습을 이어갔습니다.",
  },
  {
    id: "development-studies",
    period: "2020–2021 겨울",
    title: "게임 개발 스터디",
    detail:
      "게임 개발 스터디를 진행하고 점프 게임·지뢰 찾기·퍼즐 등 여러 제작 결과를 공유했습니다.",
  },
  {
    id: "unity-2021",
    period: "2021",
    title: "여름방학 Unity 스터디",
    detail:
      "여름방학 Unity 스터디를 진행했습니다.",
  },
  {
    id: "study-2022",
    period: "2022",
    title: "학습·MT·홍보 영상",
    detail:
      "Unity·C/C++·ACM 학습을 이어가고 MT와 동아리 홍보 영상 기록을 남겼습니다.",
  },
  {
    id: "game-jams-and-presentations",
    period: "2023",
    title: "PLUMJAM 게임 발표",
    featured: true,
    home: true,
    detail:
      "PLUMJAM에서 게임을 발표하고 C/C++·알고리즘·자료구조·초급 Unity 스터디와 MT·한강 나들이를 진행했습니다. 발표작: 사생팬 피하기, 콘서트 관람 대작전, 당신의 아이도루가 되고 싶어, 최애의 플럼, 아이돌 콘서트 보러가기.",
  },
  {
    id: "engines-and-talks",
    period: "2024",
    title: "엔진 스터디·PLUM JAM·선배 특강",
    home: true,
    detail:
      "C·Unity·Unreal Engine 5 스터디와 PLUM JAM을 이어가고 선배 특강으로 개발 경험을 나눴습니다. PLUM JAM 결과물에는 DAWN_JIS, 3D 풍선 디펜스, 티라미수의 모험, 삐에로의 풍선 등이 있습니다.",
  },
  {
    id: "project-2025",
    period: "2025",
    title: "팀 프로젝트와 여름방학 PLUMJAM",
    detail:
      "언어·알고리즘·Unity 스터디와 팀 프로젝트(1·2·3팀)를 이어가고 여름방학 PLUMJAM과 홍보 영상 기록을 남겼습니다.",
  },
  {
    id: "2026-plumjam",
    period: "2026",
    title: "PLUMJAM·플럼콘",
    featured: true,
    home: true,
    detail:
      "10월 3~4일 PLUMJAM을 개최했고, 스터디·게임 토론회·여름방학 프로젝트·플럼콘을 활동으로 소개합니다. 게임 페이지에서 PLUMJAM 출품작 7편을 살펴볼 수 있습니다. 플럼콘은 게임 공모전 안내이며 결과와 수상 내역은 확인되지 않았습니다.",
  },
];
