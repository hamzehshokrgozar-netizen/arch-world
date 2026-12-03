import fa from "./messages/fa.json";
import en from "./messages/en.json";
import tr from "./messages/tr.json";
import ar from "./messages/ar.json";
import type { Locale } from "./config";

export const messages = {
  fa,
  en,
  tr,
  ar,
} as const;

export function getMessages(locale: Locale) {
  return messages[locale];
}