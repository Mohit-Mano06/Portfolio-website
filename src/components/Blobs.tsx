import { useEffect, useRef } from "react";

const SCALE = 0.25; // drawn small and blurred, so it stays cheap

// x, y: home position as a fraction of the screen. r: radius. color: theme variable.
const BLOBS = [
  { x: 0.15, y: 0.2, r: 0.3, color: "--mid" },
  { x: 0.85, y: 0.15, r: 0.26, color: "--rule" },
  { x: 0.7, y: 0.75, r: 0.32, color: "--mid" },
  { x: 0.2, y: 0.85, r: 0.24, color: "--surface" },
  { x: 0.5, y: 0.45, r: 0.18, color: "--accent" },
  { x: 0.95, y: 0.55, r: 0.2, color: "--surface" },
];

/** Slowly drifting blobs in the theme colours. */
export default function Blobs() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blobs = BLOBS.map((b, i) => ({ ...b, seed: i * 1.7 }));
    let width = 0;
    let height = 0;
    let colors: string[] = [];
    let alpha = 0.45;
    let frame = 0;

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      colors = blobs.map((b) => style.getPropertyValue(b.color).trim());
      alpha = Number(style.getPropertyValue("--blob-alpha")) || 0.45;
    };

    const resize = () => {
      width = canvas.width = Math.ceil(innerWidth * SCALE);
      height = canvas.height = Math.ceil(innerHeight * SCALE);
    };

    const draw = (time: number) => {
      const t = time / 1000;
      const size = Math.max(width, height);
      ctx.clearRect(0, 0, width, height);

      blobs.forEach((b, i) => {
        const x = (b.x + Math.sin(t * 0.13 + b.seed) * 0.14 + Math.sin(t * 0.07 + b.seed * 3) * 0.08) * width;
        const y = (b.y + Math.cos(t * 0.11 + b.seed * 2) * 0.14) * height;

        ctx.beginPath();
        for (let p = 0; p <= 48; p += 1) {
          const a = (p / 48) * Math.PI * 2;
          const wobble = 1 + 0.18 * Math.sin(a * 3 + t * 0.6 + b.seed) + 0.1 * Math.sin(a * 5 - t * 0.4);
          const radius = b.r * size * 0.65 * wobble;
          ctx.lineTo(x + Math.cos(a) * radius, y + Math.sin(a) * radius);
        }
        ctx.fillStyle = colors[i];
        ctx.globalAlpha = b.color === "--accent" ? alpha * 0.4 : alpha;
        ctx.fill();
      });
    };

    const loop = (time: number) => {
      draw(time);
      if (!still.matches) frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(loop);
    };

    const onResize = () => {
      resize();
      restart();
    };
    const onTheme = () => {
      readColors();
      restart();
    };

    addEventListener("resize", onResize);
    addEventListener("themechange", onTheme);
    still.addEventListener("change", restart);
    resize();
    readColors();
    restart();

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
      removeEventListener("themechange", onTheme);
      still.removeEventListener("change", restart);
    };
  }, []);

  return <canvas id="blobs" ref={ref} aria-hidden="true" />;
}
