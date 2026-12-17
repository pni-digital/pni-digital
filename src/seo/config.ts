import { company } from "../config/company";
import type { Locale } from "../i18n/config";

export const seoConfig = {
    siteName: company.name,
    titleSeparator: " | ",
    twitterCard: "summary_large_image",
    defaultImage: {
        url: "/images/social/default-og.png",
        alt: "PNI-Digital — Architecting Digital Solutions",
        width: 1200,
        height: 630,
    },
} as const;

export const openGraphLocales = {
    nl: "nl_BE",
    fr: "fr_BE",
    en: "en_GB",
} as const satisfies Record<Locale, string>;

