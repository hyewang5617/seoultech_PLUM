// 예전 HTML 사이트의 모션 규칙(docs/design/legacy-html-design.md 5·7번) 이식
import { useLayoutEffect } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// 흐르는 게임 박스는 자체 애니메이션이 있고, 타임라인 카드는 항목(li)째로 등장합니다.
const revealTargets =
  "main .card:not(.marquee-card, .timeline-copy), main .section-head, main .timeline li, main .milestones li, main .year-line";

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
