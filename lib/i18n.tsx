"use client";

/* i18n portfolio (31 Des 2026, permintaan user): full bahasa Inggris
   dengan toggle EN/ID di navbar. Default Inggris untuk pengunjung
   baru; pilihan tersimpan di localStorage. */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "id";

const STORAGE_KEY = "dareean-lang";

interface LangContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** pick(en, id) — teks Inggris dulu, Indonesia kedua. */
  pick: (en: string, id: string) => string;
}

const LangContext = createContext<LangContextValue>({
  lang: "en",
  setLang: () => {},
  pick: (en) => en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Default Inggris; pilihan tersimpan dibaca sesudah mount supaya
  // render server dan klien pertama sama (tanpa hydration mismatch).
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") setLangState(saved);
    } catch {
      /* localStorage tidak tersedia — tetap Inggris */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* abaikan */
    }
  }, []);

  const pick = useCallback(
    (en: string, id: string) => (lang === "en" ? en : id),
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, setLang, pick }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}

/** Toggle EN | ID untuk navbar — target sentuh 44px, state jelas. */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useLang();
  const base =
    "inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
  return (
    <span
      role="group"
      aria-label={lang === "en" ? "Language" : "Bahasa"}
      className={`inline-flex items-center rounded-full border border-neutral-300 ${className}`}
    >
      <button
        type="button"
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
        className={`${base} rounded-l-full ${
          lang === "en" ? "bg-black text-white" : "text-neutral-500 hover:text-black"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={lang === "id"}
        onClick={() => setLang("id")}
        className={`${base} rounded-r-full ${
          lang === "id" ? "bg-black text-white" : "text-neutral-500 hover:text-black"
        }`}
      >
        ID
      </button>
    </span>
  );
}
