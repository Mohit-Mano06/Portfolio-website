import { useState } from "react";
import { applyTheme, initialTheme, themes } from "../themes";

export default function ThemeSwitcher() {
  const [name, setName] = useState(initialTheme?.name ?? "");

  const change = (next: string) => {
    setName(next);
    localStorage.setItem("theme", next);
    applyTheme(themes.find((t) => t.name === next));
  };

  return (
    <label className="theme-switch">
      Theme{" "}
      <select value={name} onChange={(event) => change(event.target.value)}>
        {themes.map((t) => (
          <option key={t.name}>{t.name}</option>
        ))}
      </select>
    </label>
  );
}
