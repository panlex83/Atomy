export const locales = ["ru", "en", "kk", "uz", "ky", "fr", "nl", "tg"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ru";

export const localeNames: Record<Locale, string> = {
  ru: "Русский",
  en: "English",
  kk: "Қазақша",
  uz: "O‘zbekcha",
  ky: "Кыргызча",
  fr: "Français",
  nl: "Nederlands",
  tg: "Тоҷикӣ",
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
