export const locales = ["nl", "fr", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "nl";

export const localeLabels = {
    nl: "Nederlands",
    fr: "Français",
    en: "English",
} as const satisfies Record<Locale, string>;

export const localeShortLabels = {
    nl: "NL",
    fr: "FR",
    en: "EN",
} as const satisfies Record<Locale, string>;

export function isLocale(value: unknown): value is Locale {
    return locales.some((locale) => locale === value);
}