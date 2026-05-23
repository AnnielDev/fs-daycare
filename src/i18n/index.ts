import { ref } from "vue";
import en from "../locales/en.json";
import es from "../locales/es.json";

export type Locale = "en" | "es";

const STORAGE_KEY = "fs-daycare-locale";

const getInitialLocale = (): Locale => {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "es" || saved === "en" ? saved : "en";
};

const locale = ref<Locale>(getInitialLocale());

const messages: Record<Locale, Record<string, unknown>> = { en, es };

const getByPath = (obj: Record<string, unknown>, path: string): string => {
  const value = path
    .split(".")
    .reduce<unknown>((acc, key) =>
      typeof acc === "object" && acc !== null
        ? (acc as Record<string, unknown>)[key]
        : undefined,
    obj);

  return typeof value === "string" ? value : path;
};

const setLocale = (value: Locale): void => {
  locale.value = value;
  if (typeof window !== "undefined") {
    window.localStorage.setItem(STORAGE_KEY, value);
  }
};

export const useI18n = () => {
  const t = (path: string): string => getByPath(messages[locale.value], path);
  return { locale, setLocale, t };
};
