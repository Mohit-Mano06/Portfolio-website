import { useEffect, useRef } from "react";

/** Figma-style cursor, only for mouse and trackpad users. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const cursor = ref.current!;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.target as Element;
      cursor.style.transform = `translate(${event.clientX - 2}px, ${event.clientY - 2}px)`;
      cursor.classList.toggle("visible", !target.closest(".theme-switch"));
      cursor.classList.toggle("over-link", !!target.closest("a"));
    };
    const down = () => cursor.classList.add("pressed");
    const up = () => cursor.classList.remove("pressed");
    const leave = () => cursor.classList.remove("visible");

    addEventListener("pointermove", move);
    addEventListener("pointerdown", down);
    addEventListener("pointerup", up);
    root.addEventListener("pointerleave", leave);
    return () => {
      root.classList.remove("has-cursor");
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      removeEventListener("pointerup", up);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="cursor" ref={ref} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 22 22">
        <path d="M2 2l6.5 18 2.6-8.9L20 8.5z" />
      </svg>
      <span>You</span>
    </div>
  );
}
