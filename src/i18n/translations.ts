import type { Locale } from "./config";

import { nl } from "./locales/nl";
import { fr } from "./locales/fr";
import { en } from "./locales/en";

export type Translations = typeof nl;

const translations = {
    nl,
    fr,
    en,
} satisfies Record<Locale, Translations>;

export function getTranslations(
    locale: Locale,
): Translations {
    return translations[locale];
}