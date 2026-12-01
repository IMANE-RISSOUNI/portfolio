export type Theme = "light" | "dark";
export const themeQuery = "(prefers-color-scheme: dark)";

export function nextTheme(theme: Theme): Theme {
  return theme === "light" ? "dark" : "light";
}

export function resolveTheme(
  saved: string | null,
  prefersDark: boolean,
): Theme {
  if (saved === "dark" || saved === "light") return saved;
  return prefersDark ? "dark" : "light";
}

export const themeScript = `(()=>{let mode;try{mode=localStorage.getItem("theme")}catch{}document.documentElement.dataset.theme=mode==="light"||mode==="dark"?mode:matchMedia("${themeQuery}").matches?"dark":"light"})()`;
