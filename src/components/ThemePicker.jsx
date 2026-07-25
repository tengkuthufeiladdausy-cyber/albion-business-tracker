import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const themes = [
  { id: "purple", label: "Purple", swatch: "#8b5cf6" },
  { id: "ocean", label: "Ocean", swatch: "#3b82f6" },
  { id: "emerald", label: "Emerald", swatch: "#10b981" },
  { id: "amber", label: "Amber", swatch: "#f59e0b" },
  { id: "crimson", label: "Crimson", swatch: "#ef4444" }
];

export function applySavedTheme() {
  const saved = localStorage.getItem("abt-theme") || "purple";
  document.documentElement.dataset.theme = saved;
  return saved;
}

export default function ThemePicker() {
  const [theme, setTheme] = useState(() => applySavedTheme());

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("abt-theme", theme);
  }, [theme]);

  return (
    <div className="theme-picker">
      {themes.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`theme-option ${theme === item.id ? "selected" : ""}`}
          onClick={() => setTheme(item.id)}
        >
          <span
            className="theme-swatch"
            style={{ background: item.swatch }}
          />
          <span>{item.label}</span>
          {theme === item.id && <Check size={16} />}
        </button>
      ))}
    </div>
  );
}
