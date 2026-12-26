import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { activities, channels, communities, eventLabel, games, history, historyIntro, joinHref, rotatingWords, yearPlan, storyShots, storyTexts, shortIntro, showcases } from "./content";
import type { Game, MediaAsset } from "./content";
import { useReveal } from "./motion";

type Theme = "dark" | "light";
type IconName =
  | "arrow"
  | "diagonal"
  | "down"
  | "left"
  | "right"
  | "menu"
  | "close"
  | "game"
  | "sun"
  | "moon";
const paths: Record<IconName, ReactNode> = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6" />,
  diagonal: <path d="M6 18 18 6M8 6h10v10" />,
  down: <path d="M12 4v15m-6-6 6 6 6-6" />,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19" />
    </>
  ),
  moon: <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1 9 9 0 1 0 20.9 13.1Z" />,
  game: (
    <path d="M7 7h10a4 4 0 0 1 4 4l1 5a2 2 0 0 1-3 2l-4-3H9l-4 3a2 2 0 0 1-3-2l1-5a4 4 0 0 1 4-4Zm1 2v5m-2.5-2.5h5m5.5-1h.01m2.5 2h.01" />
  ),
};

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ pixel = false }: { pixel?: boolean }) {
  return (
    <img
      className={`logo ${pixel ? "logo-pixel" : "logo-original"}`}
      src={`${import.meta.env.BASE_URL}${pixel ? "plum-pixel.png" : "plum-original.png"}`}
      width={pixel ? 1024 : 2048}
      height={pixel ? 1024 : 2259}
      alt=""
    />
  );
}

function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "light";
  icon?: IconName;
}) {
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={16} />}
    </>
  );
  return href ? (
    <a className={`button button-${variant}`} href={href}>
      {content}
    </a>
  ) : (
    <button type="button" className={`button button-${variant}`} onClick={onClick}>
      {content}
    </button>
  );
}

function Badge({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return <span className={`badge ${accent ? "badge-accent" : ""}`}>{children}</span>;
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <div className="section-label">
      <span aria-hidden="true" />
      {children}
    </div>
  );
}

function SectionHead({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <SectionLabel>{label}</SectionLabel>
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  );
}

const nav = [
  ["intro", "동아리 소개"],
  ["archive", "게임"],
  ["about", "활동"],
];

// 동아리 소개 안의 탭. 주소는 #/intro, #/history, #/community 입니다.
const introTabs = [
  ["intro", "인사말"],
  ["history", "역사"],
  ["community", "커뮤니티"],
];

function Header({
  page,
  theme,
  onThemeChange,
}: {
  page: string;
  theme: Theme;
  onThemeChange: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      className={`site-header${scrolled || open ? " header-solid" : ""}`}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div className="shell header-inner">
        <a className="brand-link" href="#/" aria-label="PLUM 홈" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <div className="header-actions">
          <nav id="site-nav" className={`site-nav ${open ? "nav-open" : ""}`} aria-label="주 메뉴">
            {nav.map(([id, title]) => (
              <a
                key={id}
                href={`#/${id}`}
                aria-current={page === id ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {title}
              </a>
            ))}
          </nav>
          <button type="button" className="icon-button theme-toggle" onClick={onThemeChange}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
            {theme === "dark" ? "화이트 테마" : "다크 테마"}
          </button>
          <button
            type="button"
            className="menu-toggle icon-button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={23} />
          </button>
        </div>
      </div>
    </header>
  );
}

const pixels = [
  [8, 32, 5],
  [15, 74, 8],
  [23, 15, 5],
  [33, 81, 4],
  [46, 12, 4],
  [69, 14, 6],
  [79, 20, 4],
  [90, 29, 8],
  [86, 51, 5],
  [92, 66, 4],
  [80, 75, 7],
  [65, 88, 6],
  [7, 58, 4],
  [74, 83, 4],
  [15, 24, 3],
  [94, 44, 3],
];

// 누끼 조각의 외곽선. 자리는 plum-pixel.png(1024x1024) 기준이며, 외곽선이 곧 클릭 영역입니다.
const cubePieces = [
  {
    title: "Play",
    activityId: "share",
    box: [234, 114, 589, 282],
    outline:
      "44.4% 0.2%,49.5% 0.2%,49.7% 6%,54.8% 6%,54.7% 12.2%,59.5% 12.2%,59.6% 18.2%,64.7% 18.2%,64.7% 23.9%,69.9% 23.7%,70.1% 29%,75.1% 29.3%,75.1% 34.8%,79.9% 34.8%,79.9% 39.9%,84.8% 39.9%,85% 45.2%,90.2% 45%,90.2% 50.8%,95.3% 50.8%,95.3% 56.8%,99.8% 56.8%,99.8% 63.6%,95.4% 63.6%,95.3% 70.7%,90.3% 70.7%,90.3% 76.9%,85.2% 76.9%,85.1% 83.6%,80.3% 83.6%,80.3% 91.1%,76.8% 91.1%,76.7% 99.8%,73.6% 99.8%,73.6% 91.6%,69.5% 91.4%,69.4% 85.6%,64.7% 85.6%,64.6% 79.8%,59.8% 79.8%,59.7% 74.3%,54.9% 74.3%,54.9% 69%,49.9% 68.7%,49.9% 63%,44.6% 63%,44.4% 57.2%,40.2% 57.2%,40.1% 66.3%,35.1% 66.3%,35% 72.1%,30.1% 71.8%,29.9% 77.8%,25.1% 77.8%,25% 84.5%,20.2% 84.5%,20.2% 95.6%,16.5% 95.8%,16.5% 85.6%,14.2% 85.1%,14.2% 78.9%,9.2% 78.9%,9.1% 72.3%,4.2% 72.3%,4.1% 66.3%,0.1% 66.3%,0.1% 51%,4.4% 51%,4.6% 45.2%,9.3% 45.5%,9.4% 39.7%,14.3% 39.7%,14.4% 34.6%,19.3% 34.6%,19.3% 28.8%,24.2% 28.8%,24.2% 23.5%,29.2% 23.5%,29.3% 18%,34.3% 18%,34.3% 12.4%,39.4% 12.4%,39.3% 6.7%,44.3% 6.4%",
  },
  {
    title: "Learn",
    activityId: "learn",
    box: [145, 321, 342, 560],
    outline:
      "0.4% 0.2%,7.8% 0.2%,8% 3%,15.8% 3.2%,15.8% 6.1%,23.6% 6.1%,23.6% 9%,31.6% 8.9%,31.7% 12%,39.2% 12%,39.2% 14.5%,44.9% 14.5%,44.9% 60.3%,52.5% 60.3%,52.5% 57.8%,58.7% 57.7%,58.9% 60.8%,67.2% 60.9%,67.2% 63.9%,75.4% 63.8%,75.5% 67.3%,83.7% 67.3%,83.9% 70.4%,92.2% 70.4%,92.2% 73%,99.8% 73%,99.8% 99.8%,91.1% 99.8%,91.1% 97.1%,83.5% 97.1%,83.3% 94.3%,75.4% 94.3%,75.2% 91.6%,67.7% 91.6%,67.6% 88.7%,59.9% 88.7%,59.8% 85.9%,51.6% 85.9%,51.6% 83.2%,43.6% 83.2%,43.6% 80.3%,35.8% 80.3%,35.6% 77.8%,27.3% 77.8%,27.3% 74.9%,19.9% 74.9%,19.7% 72.1%,12.2% 72.1%,12.2% 67.3%,6.6% 67.2%,6.6% 62.6%,0.2% 62.5%",
  },
  {
    title: "Unite",
    activityId: "connect",
    box: [381, 395, 238, 224],
    outline:
      "48.6% 0.3%,62.8% 0.3%,63.2% 7.5%,75.4% 7.5%,75.7% 14.6%,88.2% 14.7%,88.3% 22%,99.7% 22.2%,99.7% 29.5%,88.3% 29.9%,87.9% 37.4%,75.8% 37.3%,75.6% 44.9%,63.6% 44.9%,63.2% 52.1%,50.9% 52.1%,50.6% 59.8%,38.1% 59.6%,38.1% 82.7%,38% 99.6%,30.7% 99.7%,30.7% 91.9%,21.3% 91.8%,20.9% 84.1%,11.8% 84.3%,11.4% 76.3%,0.4% 76.3%,0.4% 30.6%,11.4% 30.6%,11.8% 22%,23.9% 22.1%,24% 14.7%,35.9% 14.6%,36.1% 7.5%,48.2% 7.5%",
  },
  {
    title: "Make",
    activityId: "make",
    box: [529, 321, 350, 555],
    outline:
      "91.9% 0.1%,99.8% 0.1%,99.8% 63.5%,93.7% 63.5%,93.5% 67.1%,86.7% 67.1%,86.7% 70.6%,76.8% 70.6%,76.6% 67.1%,69% 67.1%,69% 75%,61.4% 75.1%,61.4% 78%,54.1% 78%,54.1% 81.2%,48.2% 81.2%,48.2% 84.3%,41.9% 84.2%,41.9% 78%,34.3% 78%,34.3% 87.2%,27.1% 87.2%,26.9% 90.8%,19.7% 90.7%,19.4% 93.8%,12% 93.8%,11.8% 97%,5.7% 97%,5.5% 99.9%,0.2% 99.8%,0.2% 46.2%,6.6% 46%,6.8% 43.1%,14.4% 43.1%,14.6% 40.1%,22.1% 40.2%,22.5% 37.2%,30.8% 37.2%,30.8% 34.1%,42.1% 34.1%,42.3% 28.3%,48% 28.3%,48% 18.7%,53.9% 18.7%,54.1% 14.8%,61.4% 14.8%,61.4% 11.7%,69.2% 11.7%,69.2% 8.6%,76.8% 8.6%,76.8% 5.8%,84.9% 5.8%,84.9% 3%,91.7% 2.9%",
  },
] as const;

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-inner">
        <div className="hero-content">
          <h1 id="hero-title">
            PLUM<span>.</span>
          </h1>
          <p className="hero-subtitle">서울과학기술대학교 게임개발동아리</p>
          <p className="hero-rotator">
            <span className="sr-only">
              게임을 좋아하는 우리가 모여, {rotatingWords[0]}의 기회를 만들어요.
            </span>
            <span aria-hidden="true">
              게임을 좋아하는 우리가 모여,{" "}
              <span className="pill-unit">
                <KeywordPill words={rotatingWords} />의
              </span>{" "}
              기회를 만들어요.
            </span>
          </p>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-cross cross-one" />
          <div className="art-cross cross-two" />
          <div className="art-cross cross-three" />
          {pixels.map(([x, y, s], index) => (
            <i
              className="pixel"
              key={index}
              style={
                {
                  "--x": `${x}%`,
                  "--y": `${y}%`,
                  "--size": `${s}px`,
                  "--delay": `${index * -0.46}s`,
                } as CSSProperties
              }
            />
          ))}
          <nav className="cube" aria-label="큐브 로고로 활동 이동">
            {cubePieces.map(({ title, activityId, box: [x, y, w, h], outline }, index) => (
              <a
                key={title}
                href={`#/about/${activityId}`}
                aria-label={`${title} 활동 보기`}
                style={{
                  left: `${x / 10.24}%`,
                  top: `${y / 10.24}%`,
                  width: `${w / 10.24}%`,
                  height: `${h / 10.24}%`,
                  clipPath: `polygon(${outline})`,
                  animationDelay: `${index * -1.5}s`,
                }}
              />
            ))}
          </nav>
        </div>
        <a className="hero-scroll" href="#/highlights" aria-label="아래로 스크롤">
          <Icon name="down" size={14} /> SCROLL TO EXPLORE
        </a>
      </div>
    </section>
  );
}

function PageHero({
  label,
  title,
  description,
  quiet = false,
  children,
}: {
  label: string;
  title: string;
  description: string;
  quiet?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className={`page-hero${quiet ? " page-hero-quiet" : ""}`}>
      <div className="shell page-hero-inner">
        <div>
          <SectionLabel>{label}</SectionLabel>
          <h1>
            {title}
            <span>.</span>
          </h1>
          <p>{description}</p>
          {children}
        </div>
        <div className="page-watermark" aria-hidden="true">
          <Logo pixel />
        </div>
      </div>
    </div>
  );
}

function Empty({ title, icon }: { title: string; icon: IconName }) {
  return (
    <div className="empty-state">
      <span>
        <Icon name={icon} size={27} />
      </span>
      <h2>{title}</h2>
      <p>새로운 콘텐츠가 등록되면 이곳에서 확인할 수 있어요.</p>
    </div>
  );
}

function ChannelLinks({ contactOnly = false }: { contactOnly?: boolean }) {
  const items = contactOnly ? channels.slice(0, 2) : channels;
  return (
    <div className="footer-links">
      {items.map(({ label, href }) =>
        href ? (
          <a href={href} key={label}>
            {label}
            <Icon name="diagonal" size={13} />
          </a>
        ) : (
          <span key={label}>
            {label} <small>공개 예정</small>
          </span>
        ),
      )}
    </div>
  );
}

function Footer({ hideContact = false }: { hideContact?: boolean }) {
  return (
    <>
      {!hideContact && (
        <aside className="contact-band" id="contact" aria-label="문의하기" tabIndex={-1}>
          <div className="shell">
            <strong>문의</strong>
            <ChannelLinks contactOnly />
          </div>
        </aside>
      )}
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#/" aria-label="PLUM 홈">
                <Logo />
              </a>
              <div>
                <strong>서울과학기술대학교 게임개발동아리</strong>
                <p>함께 만드는 게임, 함께 성장하는 우리.</p>
              </div>
            </div>
            <ChannelLinks />
          </div>
          <div className="footer-bottom">© 2026 PLUM. ALL RIGHTS RESERVED.</div>
        </div>
      </footer>
    </>
  );
}

function AwardBadge({ rank }: { rank?: Game["award"] }) {
  return rank ? <Badge accent>{rank}등</Badge> : null;
}

type MediaMode = "cover" | "detail" | "still";
function Media({
  asset,
  colors,
  label,
  code,
  mode = "cover",
}: {
  asset?: MediaAsset;
  colors: string[];
  label: string;
  code: string;
  mode?: MediaMode;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [hovered, setHovered] = useState(false);
  const [motion, setMotion] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setMotion(!query.matches);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  const animated = mode === "detail" || (mode === "cover" && hovered);
  const video = asset?.kind === "video" && mode === "detail";
  const image =
    asset && !video
      ? asset.kind === "image" || (asset.kind === "gif" && animated && motion)
        ? asset.src
        : asset.poster
      : undefined;
  const hasSource = Boolean(video || image);
  return (
    <div
      className="media-frame"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{ "--game-base": colors[0], "--game-accent": colors[1] } as CSSProperties}
    >
      <div className="media-placeholder" aria-hidden="true">
        <span className="media-code">{code}</span>
        <span className="media-slot">{label}</span>
      </div>
      {hasSource && status === "loading" && (
        <div className="media-skeleton" role="status">
          <span className="sr-only">미디어를 불러오는 중</span>
        </div>
      )}
      {status === "error" && (
        <span className="media-error" role="status">
          미디어를 불러올 수 없습니다
        </span>
      )}
      {video && status !== "error" && (
        <video
          src={asset?.src}
          poster={asset?.poster}
          className="media-file"
          autoPlay={motion}
          muted
          loop
          playsInline
          controls={mode === "detail"}
          controlsList="nodownload"
          onLoadedData={() => setStatus("ready")}
          onError={() => setStatus("error")}
          aria-label={asset?.alt}
        />
      )}
      {image && status !== "error" && (
        <img
          className="media-file"
          src={image}
          alt={asset?.alt ?? ""}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
    </div>
  );
}

const ranked = games.filter((game) => game.award).sort((a, b) => a.award! - b.award!);
const mediaLabel = "게임 미디어 준비 중";
const gameHref = (game: Game) => `#/archive/${game.id}`;

const activityPreview = [
  {
    title: "Play",
    label: "즐기기",
    description: "게임을 즐기고,\n어떤 경험이 재미를 만드는지 함께 이야기합니다.",
    activityId: "share",
  },
  {
    title: "Learn",
    label: "배우기",
    description: "프로그래밍과 게임 엔진을 함께 공부하고,\n선배들의 제작 경험을 통해 함께 배웁니다.",
    activityId: "learn",
  },
  {
    title: "Unite",
    label: "함께하기",
    description: "모임과 교류를 통해 서로를 알아가고,\n함께 게임을 만들 동료를 만납니다.",
    activityId: "connect",
  },
  {
    title: "Make",
    label: "만들기",
    description: "팀 프로젝트와 PLUMJAM에서\n아이디어를 실제 게임으로 만듭니다.",
    activityId: "make",
  },
] as const;

function jumpToSection(id: string) {
  const target = document.getElementById(id);
  // 이동 대상은 등장 효과를 빼야 밀려 있는 위치로 스크롤되지 않습니다.
  target?.classList.remove("reveal");
  target?.scrollIntoView({ block: "start" });
}

// 주소가 비어 있는 항목은 누를 수 없는 "공개 예정" 카드로 보여줍니다.
function JoinSection() {
  const items = [{ label: "가입 신청", href: joinHref }, ...channels.slice(0, 2)];
  return (
    <section className="shell section home-history" id="contact" aria-label="가입·문의" tabIndex={-1}>
      <SectionHead label="03 / JOIN US" title="가입·문의" />
      <div className="four-grid">
        {items.map(({ label, href }) => {
          const body = (
            <>
              <span className="index-label">{label}</span>
              <h3>{href ? "바로가기" : "공개 예정"}</h3>
            </>
          );
          return href ? (
            <a className="card detail-card" key={label} href={href}>
              {body}
            </a>
          ) : (
            <div className="card detail-card" key={label}>
              {body}
            </div>
          );
        })}
        <div className="card detail-card">
          <span className="index-label">동아리방</span>
          <h3>미래관 222호</h3>
        </div>
      </div>
    </section>
  );
}

function KeywordPill({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const sync = () => {
      window.clearInterval(timer);
      if (document.hidden) return;
      timer = window.setInterval(
        () => setIndex((current) => (current + 1) % words.length),
        3000,
      );
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [words]);
  return (
    <span className="keyword-pill">
      <span className="sr-only">{words[index]}</span>
      {/* 모든 단어를 같은 칸에 겹쳐 가장 긴 단어 크기로 고정합니다. */}
      <span className="keyword-stack" aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={word}
            className={
              i === index ? "on" : i === (index + words.length - 1) % words.length ? "prev" : undefined
            }
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
}

// 처음에는 스크롤이 게임 화면을 넘기고, 문장이 나오기 시작하면 배경은 스스로 돌아갑니다.
function PhotoStory() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0); // 0은 문장 없음, 1부터 storyTexts 순서
  const [shot, setShot] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const update = () => {
      const box = ref.current!.getBoundingClientRect();
      const progress = Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
      const at = progress * (storyTexts.length + 1);
      setStep(Math.min(Math.floor(at), storyTexts.length));
      if (at < 1) setShot(Math.floor(at * storyShots.length));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (step === 0 || paused) return;
    const timer = window.setInterval(
      () => setShot((current) => (current + 1) % storyShots.length),
      2500,
    );
    return () => window.clearInterval(timer);
  }, [step, paused]);
  return (
    <section
      ref={ref}
      className="story"
      style={{ height: `${(storyTexts.length + 1) * 100}vh` }}
      aria-label="PLUM이 만든 게임 화면"
    >
      <div className="story-stage">
        {storyShots.map((src, i) => (
          <img key={src} src={src} alt="" className={i === shot ? "on" : undefined} />
        ))}
        {storyTexts.map((text, i) => (
          <p key={text} className={i + 1 === step ? "on" : i + 1 < step ? "past" : undefined}>
            {text}
          </p>
        ))}
        {step > 0 && (
          <button type="button" className="story-pause" onClick={() => setPaused(!paused)}>
            {paused ? "배경 자동 전환 켜기" : "배경 멈추기"}
          </button>
        )}
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <section id="highlights" className="shell section zigzag" aria-label="PLUM이 하는 일">
        {activityPreview.map(({ title, label, description, activityId }) => (
          <a className="zig" key={title} href={`#/about/${activityId}`}>
            <span className="zig-word">
              <b>{title[0]}</b>
              <span>{title.slice(1)}</span>
            </span>
            <span className="zig-text">
              <strong>{label}</strong>
              <span>{description}</span>
            </span>
          </a>
        ))}
      </section>
      <PhotoStory />
      <section className="shell section">
        <SectionHead label="01 / ACTIVITIES" title="PLUM 활동">
          <Button href="#/about" variant="ghost" icon="arrow">
            활동 전체 보기
          </Button>
        </SectionHead>
        <ol className="year-line" aria-label="1년 활동 흐름">
          {yearPlan.map(({ when, title }, i) => (
            <li key={when} style={{ "--i": i } as CSSProperties}>
              <span>{when}</span>
              <strong>{title}</strong>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell section home-history">
        <SectionHead label="02 / SINCE 2002" title="PLUM의 역사">
          <Button href="#/history" variant="ghost" icon="arrow">
            PLUM의 역사 보기
          </Button>
        </SectionHead>
        <ol className="milestones">
          {history
            .filter((entry) => entry.home)
            .map((entry) => (
              <li key={entry.id}>
                <a href={`#/history/${entry.id}`}>
                  <span>{entry.period}</span>
                  <strong>{entry.title}</strong>
                  <Icon name="diagonal" size={15} />
                </a>
              </li>
            ))}
        </ol>
      </section>
      <JoinSection />
    </>
  );
}

function ActivityJumpLinks({ current }: { current?: string }) {
  return (
    <nav className="jump-links" aria-label="활동 범주">
      {activityPreview.map(({ activityId, title }) => (
        <a
          key={activityId}
          href={`#/about/${activityId}`}
          className="filter"
          aria-current={activityId === current ? "location" : undefined}
          onClick={(event) => {
            if (
              activityId === current &&
              !event.altKey &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.shiftKey
            ) {
              event.preventDefault();
              jumpToSection(activityId);
            }
          }}
        >
          {title}
        </a>
      ))}
    </nav>
  );
}

function About({ current }: { current?: string }) {
  return (
    <>
      <PageHero
        label="01 / ACTIVITIES"
        title="활동"
        description="PLUM은 배우고, 만들고, 나누는 게임개발동아리입니다."
      />
      <div className="shell activity-body">
        <ActivityJumpLinks current={current} />
        {activityPreview.map(({ activityId, title, label }, i) => {
          const group = activities.find((item) => item.id === activityId);
          if (!group) return null;
          return (
            <section className="section activity-group" key={group.id}>
              <div id={activityId} className="activity-anchor">
                <SectionHead label={`0${i + 1} / ${label}`} title={title}>
                  {group.id === "make" && (
                    <Button href="#/archive/2026-plumjam" variant="ghost" icon="arrow">
                      PLUMJAM 게임 보기
                    </Button>
                  )}
                </SectionHead>
              </div>
              <div className="activity-composition">
                <div className="activity-media">
                  <Media
                    asset={group.photo}
                    colors={group.colors}
                    label="현장 사진 준비 중"
                    code={title.toUpperCase()}
                  />
                </div>
                <div className="activity-items">
                  {group.items.map((item) => (
                    <article className="card detail-card" key={item.title}>
                      {item.period && <Badge>{item.period}</Badge>}
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      {item.record && <p>{item.record}</p>}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

function Intro({ tab }: { tab: string }) {
  return (
    <>
      <PageHero label="ABOUT PLUM" title="동아리 소개" description={shortIntro} />
      <nav className="shell sub-tabs" aria-label="동아리 소개 하위 메뉴">
        {introTabs.map(([id, title]) => (
          <a key={id} href={`#/${id}`} aria-current={tab === id ? "page" : undefined}>
            {title}
          </a>
        ))}
      </nav>
      {tab === "history" ? (
        <HistoryPanel />
      ) : tab === "community" ? (
        <CommunityPanel />
      ) : (
        <div className="tab-empty" />
      )}
    </>
  );
}

// 서비스를 알아보는 용도의 간단한 표시입니다. 공식 로고 파일을 받으면 교체합니다.
function BrandLogo({ name }: { name: "cafe" | "notion" | "discord" }) {
  return (
    <svg className="brand-logo" viewBox="0 0 24 24" aria-hidden="true">
      {name === "cafe" ? (
        <>
          <rect width="24" height="24" rx="5" fill="#03c75a" />
          <path d="M6 6h4l4 6V6h4v12h-4l-4-6v6H6z" fill="#fff" />
        </>
      ) : name === "notion" ? (
        <>
          <rect x="1" y="1" width="22" height="22" rx="4" fill="#fff" stroke="#000" strokeWidth="2" />
          <path d="M6 6h4l5 8V6h3v12h-4L9 10v8H6z" fill="#000" />
        </>
      ) : (
        <>
          <rect width="24" height="24" rx="5" fill="#5865f2" />
          <path d="M8 7q4-2 8 0 3 4 3 9-2 2-4 2l-1-2q-2 1-4 0l-1 2q-2 0-4-2 0-5 3-9z" fill="#fff" />
          <circle cx="9.5" cy="12.5" r="1.5" fill="#5865f2" />
          <circle cx="14.5" cy="12.5" r="1.5" fill="#5865f2" />
        </>
      )}
    </svg>
  );
}

function CommunityPanel() {
  return (
    <div className="shell community">
      <div className="community-grid">
        {communities.map(({ logo, title, goal, audience, items, href }) => (
          <article className="card detail-card" key={title}>
            <h2>
              <BrandLogo name={logo} />
              {title}
            </h2>
            <p>{goal}</p>
            <span className="index-label">{audience}</span>
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {href ? (
              <Button href={href} variant="ghost" icon="diagonal">
                {title} 바로가기
              </Button>
            ) : (
              <span className="community-soon">링크 공개 예정</span>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

function HistoryPanel() {
  return (
    <>
      <div className="shell history-intro">
        {historyIntro.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="shell history-layout">
        <ol className="timeline" aria-label="오래된 기록부터 보는 PLUM 연혁">
          {history.map((entry) => (
            <li
              id={entry.id}
              key={entry.id}
              className={entry.featured ? "timeline-major" : undefined}
            >
              <article className="card timeline-copy">
                <span className="timeline-period">{entry.period}</span>
                <div className="timeline-heading">
                  <h2>{entry.title}</h2>
                  {entry.status && <Badge>{entry.status}</Badge>}
                </div>
                {(entry.detail || entry.source || entry.photo) && (
                  <details>
                    <summary>기록 더 보기</summary>
                    {entry.detail && <p>{entry.detail}</p>}
                    {entry.photo && (
                      <img src={entry.photo.src} alt={entry.photo.alt} loading="lazy" />
                    )}
                    {entry.source && (
                      <a href={entry.source.href}>
                        {entry.source.label} <Icon name="diagonal" size={14} />
                      </a>
                    )}
                  </details>
                )}
              </article>
            </li>
          ))}
        </ol>
        <div className="history-footer">
          <Button href="#/about" variant="ghost" icon="arrow">
            현재 활동 둘러보기
          </Button>
        </div>
      </div>
    </>
  );
}

function GameCard({ game }: { game: Game }) {
  return (
    <a href={gameHref(game)} className="card game-card">
      <Media
        key={game.cover?.src ?? game.id}
        asset={game.cover}
        colors={game.colors}
        label={mediaLabel}
        code="PLUM / GAME FILE"
      />
      <div className="game-info">
        <div className="game-badges">
          <Badge>{eventLabel(game.eventId)}</Badge>
          <AwardBadge rank={game.award} />
        </div>
        <h3>{game.title}</h3>
        {game.genre && <p>{game.genre}</p>}
        <div className="game-more">
          미디어 보기 <Icon name="arrow" size={15} />
        </div>
      </div>
    </a>
  );
}

const years = [...new Set(showcases.map((event) => event.year))].sort((a, b) => b - a);

function Archive({ empty = false, eventRoute }: { empty?: boolean; eventRoute?: string }) {
  const [filter, setFilter] = useState(eventRoute ?? "");
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => {
    if (eventRoute) {
      setFilter(eventRoute);
      setYear(null);
    }
  }, [eventRoute]);
  const events = showcases.filter((event) => year === null || event.year === year);
  const list = empty
    ? []
    : games.filter(
        (game) =>
          events.some((event) => event.id === game.eventId) && (!filter || game.eventId === filter),
      );
  const winners = ranked.filter((game) => list.includes(game));
  const others = list.filter((game) => !game.award);
  return (
    <>
      <PageHero
        label="02 / GAME SHOWCASE"
        title="게임"
        description="PLUM이 만든 게임을 영상, GIF, 스크린샷으로 만나보세요."
      />
      <section className="shell section listing" aria-label="게임 목록">
        <div className="filter-bar">
          <div className="archive-filters">
            <label className="year-filter">
              연도{" "}
              <select
                value={year ?? ""}
                onChange={(event) => {
                  setYear(event.target.value ? Number(event.target.value) : null);
                  setFilter("");
                }}
              >
                <option value="">전체 연도</option>
                {years.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
            <div role="group" aria-label="행사 필터" className="filters">
              {["", ...events.map((event) => event.id)].map((id) => (
                <button
                  type="button"
                  key={id}
                  className="filter"
                  aria-pressed={id === filter}
                  onClick={() => setFilter(id)}
                >
                  {id ? eventLabel(id) : "전체 행사"}
                </button>
              ))}
            </div>
          </div>
          <span className="result-count" aria-live="polite">
            {new Set(list.map((game) => game.eventId)).size === 1
              ? `${eventLabel(list[0].eventId)} 출품작 ${list.length}개`
              : `출품작 ${list.length}개`}
          </span>
        </div>
        {list.length ? (
          <>
            {winners.length > 0 && (
              <section className="award-row">
                <SectionHead label="SHOWCASE / AWARDS" title="수상작" />
                <div className="game-grid">
                  {winners.map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </section>
            )}
            {others.length > 0 && (
              <section className="all-games">
                <SectionHead label="GAME INDEX" title={winners.length ? "다른 출품작" : "출품작"} />
                <div className="game-grid">
                  {others.map((game) => (
                    <GameCard key={game.id} game={game} />
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <Empty title="등록된 게임이 없습니다" icon="game" />
        )}
      </section>
    </>
  );
}

function Modal({
  title,
  onClose,
  children,
  className = "",
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`dialog ${className}`}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const b = e.currentTarget.getBoundingClientRect();
        if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
          onClose();
      }}
    >
      <button
        type="button"
        className="icon-button dialog-close"
        aria-label="닫기"
        onClick={onClose}
      >
        <Icon name="close" />
      </button>
      {children}
    </dialog>
  );
}

function MediaGallery({ game }: { game: Game }) {
  const [selected, setSelected] = useState<number | null>(null);
  const shots: (MediaAsset | undefined)[] = game.screenshots?.length
    ? game.screenshots.slice(0, 5)
    : [undefined, undefined, undefined, undefined, undefined];
  const code = (i: number) => `SCREENSHOT / ${String(i + 1).padStart(2, "0")}`;
  return (
    <div className="media-gallery">
      <Media
        key={game.cover?.src ?? game.id}
        mode="detail"
        asset={game.cover}
        colors={game.colors}
        code="GAME FILE / MAIN"
        label={mediaLabel}
      />
      <div className="gallery-strip" aria-label="스크린샷 갤러리">
        {shots.map((shot, i) => (
          <button
            className="gallery-thumb"
            type="button"
            key={i}
            aria-label={`스크린샷 ${i + 1} 크게 보기`}
            onClick={() => setSelected(i)}
          >
            <Media
              mode="still"
              asset={shot}
              colors={[...game.colors].reverse()}
              label={shot ? "스크린샷" : "스크린샷 슬롯"}
              code={code(i)}
            />
          </button>
        ))}
      </div>
      {selected !== null && (
        <Modal
          title={`${game.title} 스크린샷 ${selected + 1}`}
          className="lightbox"
          onClose={() => setSelected(null)}
        >
          <Media
            key={selected}
            mode="still"
            asset={shots[selected]}
            colors={[...game.colors].reverse()}
            code={code(selected)}
            label="스크린샷 슬롯"
          />
          <div className="lightbox-caption">
            {game.title}{" "}
            <span>
              {selected + 1} / {shots.length}
            </span>
          </div>
        </Modal>
      )}
    </div>
  );
}

function GameDetail({ game, onClose }: { game: Game; onClose: () => void }) {
  return (
    <Modal className="game-dialog" title={game.title} onClose={onClose}>
      <MediaGallery game={game} />
      <div className="dialog-body">
        <SectionLabel>GAME FILE / SHOWCASE</SectionLabel>
        <h2>{game.title}</h2>
        {game.description && <p>{game.description}</p>}
        <dl className="game-meta">
          {game.genre && (
            <div>
              <dt>장르</dt>
              <dd>{game.genre}</dd>
            </div>
          )}
          <div>
            <dt>행사</dt>
            <dd>{eventLabel(game.eventId)}</dd>
          </div>
          <div>
            <dt>수상</dt>
            <dd>{game.award ? <AwardBadge rank={game.award} /> : "—"}</dd>
          </div>
        </dl>
      </div>
    </Modal>
  );
}

function currentRoute() {
  return window.location.hash.replace(/^#\/?/, "").split("/");
}
export default function App() {
  const [[route, detail], setRoute] = useState(currentRoute);
  const [backHash, setBackHash] = useState("#/archive");
  const [theme, setTheme] = useState<Theme>(() =>
    document.documentElement.dataset.theme === "light" ? "light" : "dark",
  );
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#ffffff" : "#0b0b0f");
    setTheme(next);
    try {
      localStorage.setItem("plum-theme", next);
    } catch {
      // The current theme still works when browser storage is unavailable.
    }
  };
  const introTab = introTabs.some(([id]) => id === route) ? route : undefined;
  const page = introTab ? "intro" : route === "about" || route === "archive" ? route : "home";
  const game = page === "archive" ? games.find((item) => item.id === detail) : undefined;
  useEffect(() => {
    const change = (event: HashChangeEvent) => {
      const next = currentRoute();
      if (next[0] === "archive" && games.some((item) => item.id === next[1])) {
        const previous = new URL(event.oldURL).hash;
        if (!games.some((item) => previous === gameHref(item))) setBackHash(previous || "#/");
      }
      setRoute(next);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useReveal(`${page}/${introTab}`);
  useEffect(() => {
    const titles = {
      home: "서울과학기술대학교 게임개발동아리",
      intro: "동아리 소개",
      about: "활동",
      archive: "게임",
    };
    document.title = `PLUM — ${titles[page]}`;
    window.scrollTo(0, 0);
  }, [page]);
  useEffect(() => {
    if (route === "highlights" || route === "contact") jumpToSection(route);
    if (
      (page === "about" && activityPreview.some((activity) => activity.activityId === detail)) ||
      (route === "history" && history.some((entry) => entry.id === detail))
    )
      jumpToSection(detail);
    // 2026년 플럼콘은 2026 연혁 항목에 합쳤으므로 옛 링크를 그쪽으로 보냅니다.
    if (route === "history" && detail === "2026-plumcon") jumpToSection("2026-plumjam");
  }, [page, route, detail]);
  return (
    <>
      <Header page={page} theme={theme} onThemeChange={toggleTheme} />
      <main id="main-content">
        {introTab ? (
          <Intro tab={introTab} />
        ) : page === "about" ? (
          <About current={detail} />
        ) : page === "archive" ? (
          <Archive
            empty={detail === "empty"}
            eventRoute={showcases.find((event) => event.id === detail)?.id}
          />
        ) : (
          <Home />
        )}
      </main>
      <Footer hideContact={page === "home"} />
      {game && (
        <GameDetail
          key={game.id}
          game={game}
          onClose={() => {
            window.location.hash = backHash;
          }}
        />
      )}
    </>
  );
}
