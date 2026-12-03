import { ru } from "./ru";
import { en } from "./en";
import { kk } from "./kk";
import { uz } from "./uz";
import { ky } from "./ky";
import { fr } from "./fr";
import { nl } from "./nl";
import { tg } from "./tg";
import { Locale } from "@/lib/i18n";

export const messages = {
  ru,
  en,
  kk,
  uz,
  ky,
  fr,
  nl,
  tg,
};

export function getMessages(locale: Locale) {
  return messages[locale] ?? messages.ru;
}
