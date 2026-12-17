import { getRelativeLocaleUrl } from "astro:i18n";
import type { Locale } from "./config";

export const routes = {
    home: {
        nl: "",
        fr: "",
        en: "",
    },
    consultancy: {
        nl: "consultancy",
        fr: "consultance",
        en: "consultancy",
    },
    solutions: {
        nl: "digitale-oplossingen",
        fr: "solutions-digitales",
        en: "digital-solutions",
    },
    cases: {
        nl: "realisaties",
        fr: "realisations",
        en: "case-studies",
    },
    about: {
        nl: "over-ons",
        fr: "a-propos",
        en: "about",
    },
    contact: {
        nl: "contact",
        fr: "contact",
        en: "contact",
    },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteId = keyof typeof routes;

export function getRouteUrl(
    route: RouteId,
    locale: Locale,
): string {
    return getRelativeLocaleUrl(locale, routes[route][locale]);
}