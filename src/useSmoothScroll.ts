import { useEffect } from "react";

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** Glides to a section when an in-page link is clicked. Scrolling yourself cancels it. */
export function useSmoothScroll() {
  useEffect(() => {
    let frame = 0;
    const stop = () => cancelAnimationFrame(frame);

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.querySelector<HTMLElement>(link.hash);
      if (!link || !target) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // plain jump

      event.preventDefault();
      stop();
      const header = document.querySelector<HTMLElement>(".site-header")!;
      const offset = getComputedStyle(header).position === "sticky" ? header.offsetHeight + 16 : 16;
      const from = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const wanted = link.hash === "#top" ? 0 : target.getBoundingClientRect().top + from - offset;
      const distance = Math.max(0, Math.min(wanted, max)) - from;
      const duration = Math.min(1200, 600 + Math.abs(distance) * 0.25);
      let start: number | undefined;

      const step = (time: number) => {
        start ??= time;
        const progress = Math.min(1, (time - start) / duration);
        window.scrollTo(0, from + distance * ease(progress));
        if (progress < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);

      history.pushState(null, "", link.hash);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    };

    const interrupts = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    interrupts.forEach((name) => addEventListener(name, stop, { passive: true }));
    document.addEventListener("click", onClick);
    return () => {
      stop();
      interrupts.forEach((name) => removeEventListener(name, stop));
      document.removeEventListener("click", onClick);
    };
  }, []);
}
