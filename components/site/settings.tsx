"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { DICTS, type Dict, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export type Theme = "light" | "dark";

type Settings = {
  locale: Locale;
  theme: Theme;
  dir: "ltr" | "rtl";
  isRTL: boolean;
  d: Dict;
  setLocale: (l: Locale) => void;
  toggleLocale: () => void;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
};

const Ctx = React.createContext<Settings | null>(null);

export const BOOT_SCRIPT = `(function(){try{
var s=localStorage;
var t=s.getItem("rivo.theme");
var l=s.getItem("rivo.locale");
var sys=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;
var theme=t||(sys?"dark":"light");
var locale=l==="ar"?"ar":"en";
var el=document.documentElement;
el.setAttribute("data-theme",theme);
el.setAttribute("lang",locale);
el.setAttribute("dir",locale==="ar"?"rtl":"ltr");
if(locale!=="en"){el.setAttribute("data-boot","1");
window.setTimeout(function(){el.removeAttribute("data-boot")},1200);}
}catch(e){}})();`;

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>("en");
  const [theme, setThemeState] = React.useState<Theme>("light");

  // Adopt whatever the pre-paint script already put on <html>.
  React.useLayoutEffect(() => {
    const root = document.documentElement;
    const storedLocale: Locale = root.getAttribute("lang") === "ar" ? "ar" : "en";
    const storedTheme: Theme = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setLocaleState(storedLocale);
    setThemeState(storedTheme);
    root.removeAttribute("data-boot");
  }, []);

  React.useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", locale);
    root.setAttribute("dir", locale === "ar" ? "rtl" : "ltr");
    try {
      localStorage.setItem("rivo.locale", locale);
    } catch {
      /* private mode */
    }
  }, [locale]);

  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("rivo.theme", theme);
    } catch {
      /* private mode */
    }
  }, [theme]);

  const value = React.useMemo<Settings>(
    () => ({
      locale,
      theme,
      dir: locale === "ar" ? "rtl" : "ltr",
      isRTL: locale === "ar",
      d: DICTS[locale],
      setLocale: setLocaleState,
      toggleLocale: () => setLocaleState((l) => (l === "ar" ? "en" : "ar")),
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
    }),
    [locale, theme],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}

const pill = "toggle-pill h-8 min-w-8 rounded-full px-2 text-[10px] font-semibold uppercase tracking-[0.12em]";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme, d } = useSettings();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === "dark" ? d.ui.themeToLight : d.ui.themeToDark}
      title={theme === "dark" ? d.ui.themeToLight : d.ui.themeToDark}
      className={cn("toggle-pill size-8 shrink-0 rounded-full", className)}
    >
      {theme === "dark" ? <Sun className="size-4" strokeWidth={1.8} /> : <Moon className="size-4" strokeWidth={1.8} />}
    </button>
  );
}

export function LocaleToggle({ className }: { className?: string }) {
  const { toggleLocale, d } = useSettings();
  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={d.ui.language}
      title={d.ui.language}
      lang={d.dir === "rtl" ? "en" : "ar"}
      className={cn(pill, className)}
    >
      {d.ui.langShort}
    </button>
  );
}

export function AppearanceToggles({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <ThemeToggle />
      <LocaleToggle />
    </div>
  );
}
