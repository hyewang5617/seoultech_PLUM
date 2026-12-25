// 예전 HTML 사이트의 모션 규칙(docs/design/legacy-html-design.md 5·7번) 이식
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// 흐르는 게임 박스는 자체 애니메이션이 있고, 타임라인 카드는 항목(li)째로 등장합니다.
const revealTargets =
  "main .card:not(.marquee-card, .timeline-copy), main .section-head, main .timeline li, main .milestones li";

export function useReveal(page: string) {
  useLayoutEffect(() => {
    if (reducedMotion()) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          target.classList.add("in");
          observer.unobserve(target);
        }
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(revealTargets).forEach((element) => {
      // 페이지 첫 화면에 있는 요소는 숨기지 않아야 깜빡이지 않습니다.
      if (element.getBoundingClientRect().top + window.scrollY < window.innerHeight) return;
      element.classList.add("reveal");
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, [page]);
}

export function CountUp({ to, from = 0 }: { to: number; from?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(() => (reducedMotion() ? to : from));
  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(Math.max(now - start, 0) / 1200, 1);
          setValue(Math.round(from + (to - from) * (1 - (1 - progress) ** 3)));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from]);
  // 보이지 않는 최종 숫자가 자리를 잡아 주어 바뀌는 동안 너비가 흔들리지 않습니다.
  return (
    <span ref={ref} className="count-up">
      <span>{to}</span>
      <span aria-hidden="true">{value}</span>
    </span>
  );
}
