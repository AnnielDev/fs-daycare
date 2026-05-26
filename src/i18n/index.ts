import { createI18n, useI18n as useVueI18n } from "vue-i18n";
import en from "@/locales/en.json";
import es from "@/locales/es.json";

export type Locale = "en" | "es";

const STORAGE_KEY = "fs-daycare-locale";

const getInitialLocale = (): Locale => {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "es" || saved === "en" ? saved : "en";
};

export const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: "en",
  messages: {
    en,
    es,
  },
});

export const useI18n = () => {
  const { locale, t, ...rest } = useVueI18n();

  const setLocale = (value: Locale): void => {
    locale.value = value;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, value);
    }
  };

  return {
    locale,
    setLocale,
    t,
    ...rest,
  };
};

export default i18n;
