import {
    defaultLocale,
    locales,
    type Locale,
} from "../i18n/config";

import {
    getRouteUrl,
    type RouteId,
} from "../i18n/routes";

import { seoConfig } from "./config";
import type { SeoMetadata } from "./types";

interface MetadataOptions {
    title: string;
    description?: string;
    lang: Locale;
    route: RouteId;
    site: URL;
    image?: SeoMetadata["image"];
    type?: SeoMetadata["type"];
    noindex?: boolean;
    availableLocales?: readonly Locale[];
}

export function createPageMetadata({
                                       title,
                                       description,
                                       lang,
                                       route,
                                       site,
                                       image = seoConfig.defaultImage,
                                       type = "website",
                                       noindex = false,
                                       availableLocales = locales,
                                   }: MetadataOptions): SeoMetadata {
    const canonical = new URL(
        getRouteUrl(route, lang),
        site,
    ).href;

    const alternates = availableLocales.map((locale) => ({
        hreflang: locale,
        href: new URL(
            getRouteUrl(route, locale),
            site,
        ).href,
    }));

    if (availableLocales.includes(defaultLocale)) {

        alternates.push({
            // @ts-ignore
            hreflang: "x-default",
            href: new URL(
                getRouteUrl(route, defaultLocale),
                site,
            ).href,
        });
    }

    return {
        title: title === seoConfig.siteName
            ? title
            : `${title}${seoConfig.titleSeparator}${seoConfig.siteName}`,
        description,
        canonical,
        alternates,
        image: image
            ? {
                ...image,
                url: new URL(image.url, site).href,
            }
            : undefined,
        type,
        noindex,
    };
}