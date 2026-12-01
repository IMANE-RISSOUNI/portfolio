"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import {
  nextTheme,
  resolveTheme,
  themeQuery,
  type Theme,
} from "../../lib/theme";

let selectedMode: Theme | undefined;
const eventName = "portfolio:theme";

function getTheme(): Theme {
  const dark = window.matchMedia(themeQuery).matches;
  try {
    return resolveTheme(selectedMode ?? localStorage.getItem("theme"), dark);
  } catch {
    return resolveTheme(selectedMode ?? null, dark);
  }
}

function subscribe(callback: () => void) {
  const media = window.matchMedia(themeQuery);
  function update() {
    document.documentElement.dataset.theme = getTheme();
    callback();
  }
  media.addEventListener("change", update);
  window.addEventListener(eventName, update);
  window.addEventListener("storage", update);
  update();
  return () => {
    media.removeEventListener("change", update);
    window.removeEventListener(eventName, update);
    window.removeEventListener("storage", update);
  };
}

function ThemeIcon({ mode }: { mode: Theme }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {mode === "light" && (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </>
      )}
      {mode === "dark" && (
        <path d="M20.8 14.5A9 9 0 0 1 9.5 3.2 9 9 0 1 0 20.8 14.5Z" />
      )}
    </svg>
  );
}

export function ThemeToggle({ text }: { text: Dictionary["theme"] }) {
  const mode = useSyncExternalStore(
    subscribe,
    getTheme,
    () => "light" as const,
  );
  const next = nextTheme(mode);

  return (
    <button
      type="button"
      className="nav-icon"
      aria-label={`${text.label}: ${text[mode]}. ${text.next} ${text[next]}.`}
      onClick={() => {
        const choice = nextTheme(getTheme());
        try {
          localStorage.setItem("theme", choice);
          selectedMode = undefined;
        } catch {
          selectedMode = choice;
        }
        window.dispatchEvent(new Event(eventName));
      }}
    >
      <ThemeIcon mode={mode} />
    </button>
  );
}
