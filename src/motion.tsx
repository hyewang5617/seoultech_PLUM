// 예전 HTML 사이트의 모션 규칙(docs/design/legacy-html-design.md 5·7번) 이식
import { useLayoutEffect } from "react";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// 타임라인 카드는 항목(li)째로 등장합니다.
const revealTargets =
  "main .card:not(.timeline-copy), main .section-head, main .timeline li, main .milestones li, main .year-line";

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
    // Play·Learn·Unite·Make는 화면 안쪽까지 올라왔을 때 나오고, 벗어나면 다시 숨었다가 또 나옵니다.
    const zig = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) target.classList.toggle("in", isIntersecting);
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.3 },
    );
    document.querySelectorAll("main .zig").forEach((element) => {
      element.classList.add("reveal");
      zig.observe(element);
    });
    return () => {
      observer.disconnect();
      zig.disconnect();
    };
  }, [page]);
}
