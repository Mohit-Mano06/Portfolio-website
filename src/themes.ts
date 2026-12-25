// themes.md is bundled at build time, so editing it updates the page straight away.
import source from "../themes.md?raw";

export type Theme = { name: string; colors: string[]; style: string };

const variables = ["--paper", "--surface", "--rule", "--mid", "--accent", "--ink"];

export const themes: Theme[] = source
  .split(/^##[ \t]+/m)
  .slice(1)
  .map((part) => ({
    name: part.split("\n")[0].trim(),
    colors: part.match(/#[0-9a-f]{6}\b/gi) ?? [],
    style: part.match(/^Style:\s*(\w+)/im)?.[1].toLowerCase() ?? "",
  }))
  .filter((theme) => theme.colors.length >= variables.length);

// The saved choice only counts while developing; the built site uses the first theme.
const saved = import.meta.env.DEV ? localStorage.getItem("theme") : null;
export const initialTheme: Theme | undefined = themes.find((t) => t.name === saved) ?? themes[0];

export function applyTheme(theme: Theme | undefined) {
  if (!theme) return;
  document.documentElement.dataset.style = theme.style;
  variables.forEach((name, i) => document.documentElement.style.setProperty(name, theme.colors[i]));
  window.dispatchEvent(new Event("themechange"));
}
