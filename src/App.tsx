import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { activities, channels, eventLabel, games, history, historyIntro, shortIntro, showcases } from "./content";
import type { Game, MediaAsset } from "./content";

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
  ["archive", "게임"],
  ["about", "활동"],
  ["history", "PLUM의 역사"],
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
            <a
              className="button button-primary nav-join"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                setOpen(false);
                document.getElementById("contact")?.focus();
              }}
            >
              문의하기 <Icon name="diagonal" size={15} />
            </a>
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

// plum-pixel.png(1024x1024) 안에서 각 조각이 놓이는 자리: [파일, x, y, 너비, 높이]
const cubePieces = [
  ["center", 381, 395, 238, 224],
  ["left", 145, 321, 342, 560],
  ["top", 234, 114, 589, 282],
  ["right", 529, 321, 350, 555],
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
          <p className="hero-description">{shortIntro}</p>
          <div className="hero-actions">
            <Button href="#/archive" icon="arrow">
              만든 게임 보기
            </Button>
            <Button href="#/about" variant="ghost" icon="diagonal">
              활동 보기
            </Button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-cross cross-one" />
          <div className="art-cross cross-two" />
          <div className="art-cross cross-three" />
          <span className="art-tag art-top">
            FIG 01<span> / </span>PLUM CUBE
          </span>
          <span className="art-tag art-bottom">
            P<span> / </span>L<span> / </span>U<span> / </span>M
          </span>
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
          <div className="cube">
            {cubePieces.map(([name, x, y, w, h], index) => (
              <img
                key={name}
                src={`${import.meta.env.BASE_URL}cube-${name}.png`}
                alt=""
                style={{
                  left: `${x / 10.24}%`,
                  top: `${y / 10.24}%`,
                  width: `${w / 10.24}%`,
                  height: `${h / 10.24}%`,
                  animationDelay: `${index * -1.5}s`,
                }}
              />
            ))}
          </div>
        </div>
        <a className="hero-scroll" href="#/highlights" aria-label="아래로 스크롤">
          <Icon name="down" size={14} /> SCROLL TO EXPLORE
        </a>
        <span className="hero-index" aria-hidden="true">
          SINCE 2002 <b>／</b> SEOUL, KR
        </span>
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

function Footer() {
  return (
    <>
      <aside className="contact-band" id="contact" aria-label="문의하기" tabIndex={-1}>
        <div className="shell">
          <strong>문의</strong>
          <ChannelLinks contactOnly />
        </div>
      </aside>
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

type MediaMode = "cover" | "feature" | "detail" | "still";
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
  const animated = mode === "feature" || mode === "detail" || (mode === "cover" && hovered);
  const video = asset?.kind === "video" && (mode === "detail" || (mode === "feature" && motion));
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
          autoPlay={mode === "feature" || motion}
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

function FeatureSlider({ entries }: { entries: Game[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const swipe = useRef<[number, number] | null>(null);
  const count = entries.length;
  const move = (direction: number) => setIndex((current) => (current + direction + count) % count);
  useEffect(() => {
    if (
      paused ||
      interacting ||
      count < 2 ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % count), 6500);
    return () => window.clearInterval(timer);
  }, [count, paused, interacting, index]);
  const game = entries[index];
  if (!game) return null;
  return (
    <div
      className="feature"
      aria-roledescription="캐러셀"
      aria-label="대표 게임"
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setInteracting(false);
      }}
    >
      <div
        className="feature-screen card"
        onTouchStart={(e) => {
          swipe.current = [e.touches[0].clientX, e.touches[0].clientY];
        }}
        onTouchEnd={(e) => {
          if (!swipe.current) return;
          const dx = e.changedTouches[0].clientX - swipe.current[0];
          const dy = e.changedTouches[0].clientY - swipe.current[1];
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
          swipe.current = null;
        }}
      >
        <Media
          key={game.id}
          mode={paused ? "still" : "feature"}
          asset={game.cover}
          colors={game.colors}
          label={mediaLabel}
          code={`FEATURE / 0${index + 1}`}
        />
        <div className="feature-caption">
          <div>
            <div className="game-badges">
              <Badge>{eventLabel(game.eventId)}</Badge>
              <AwardBadge rank={game.award} />
            </div>
            <h3>
              <a href={gameHref(game)} aria-label={`${game.title} 상세 보기`}>
                {game.title}
              </a>
            </h3>
          </div>
        </div>
        <div className="feature-arrows">
          <button
            type="button"
            className="icon-button"
            aria-label="이전 대표 게임"
            onClick={() => move(-1)}
          >
            <Icon name="left" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="다음 대표 게임"
            onClick={() => move(1)}
          >
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div className="feature-controls">
        <span className="index-label">
          0{index + 1} / 0{count}
        </span>
        <div className="feature-dots">
          {entries.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.title}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <button type="button" className="feature-pause" onClick={() => setPaused(!paused)}>
          {paused ? "자동 전환 켜기" : "일시정지"}
        </button>
      </div>
    </div>
  );
}

const activityPreview = [
  {
    title: "Play",
    label: "즐기기",
    description: "게임을 즐기고, 어떤 경험이 재미를 만드는지 함께 이야기합니다.",
    activityId: "share",
  },
  {
    title: "Learn",
    label: "배우기",
    description: "프로그래밍과 게임 엔진을 함께 공부하고, 선배들의 제작 경험에서 배웁니다.",
    activityId: "learn",
  },
  {
    title: "Unite",
    label: "함께하기",
    description: "모임과 교류를 통해 서로를 알아가고, 함께 게임을 만들 동료를 만납니다.",
    activityId: "connect",
  },
  {
    title: "Make",
    label: "만들기",
    description: "팀 프로젝트와 PLUMJAM에서 아이디어를 실제 게임으로 만듭니다.",
    activityId: "make",
  },
] as const;

function jumpToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

function Home() {
  return (
    <>
      <Hero />
      <section id="highlights" className="shell section">
        <SectionHead label="01 / FEATURED GAMES" title="대표 게임" />
        <FeatureSlider entries={ranked} />
      </section>
      <section className="shell section">
        <SectionHead label="02 / ACTIVITIES" title="PLUM에서 하는 일">
          <Button href="#/about" variant="ghost" icon="arrow">
            활동 전체 보기
          </Button>
        </SectionHead>
        <div className="four-grid activity-preview">
          {activityPreview.map(({ title, label, description, activityId }, i) => (
            <a className="card detail-card" key={title} href={`#/about/${activityId}`}>
              <span className="face-letter" aria-hidden="true">
                {title[0]}
              </span>
              <span className="index-label">
                0{i + 1} / {label}
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="preview-arrow">
                <Icon name="diagonal" size={16} />
              </span>
            </a>
          ))}
        </div>
      </section>
      <section className="shell section home-history">
        <SectionHead label="03 / SINCE 2002" title="2002년부터 이어온 PLUM">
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

function HistoryPage() {
  return (
    <>
      <PageHero quiet label="03 / SINCE 2002" title="PLUM의 역사" description={historyIntro[0]}>
        <p style={{ marginTop: 12 }}>{historyIntro[1]}</p>
      </PageHero>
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
  const page = route === "about" || route === "archive" || route === "history" ? route : "home";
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
  useEffect(() => {
    const titles = {
      home: "서울과학기술대학교 게임개발동아리",
      about: "활동",
      archive: "게임",
      history: "PLUM의 역사",
    };
    document.title = `PLUM — ${titles[page]}`;
    window.scrollTo(0, 0);
  }, [page]);
  useEffect(() => {
    if (route === "highlights" || route === "contact") jumpToSection(route);
    if (
      (page === "about" && activityPreview.some((activity) => activity.activityId === detail)) ||
      (page === "history" && history.some((entry) => entry.id === detail))
    )
      jumpToSection(detail);
    // 2026년 플럼콘은 2026 연혁 항목에 합쳤으므로 옛 링크를 그쪽으로 보냅니다.
    if (page === "history" && detail === "2026-plumcon") jumpToSection("2026-plumjam");
  }, [page, route, detail]);
  return (
    <>
      <Header page={page} theme={theme} onThemeChange={toggleTheme} />
      <main id="main-content">
        {page === "about" ? (
          <About current={detail} />
        ) : page === "archive" ? (
          <Archive
            empty={detail === "empty"}
            eventRoute={showcases.find((event) => event.id === detail)?.id}
          />
        ) : page === "history" ? (
          <HistoryPage />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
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
