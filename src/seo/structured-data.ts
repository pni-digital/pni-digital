import type {
    Graph,
    Organization,
    WebSite,
    WebPage,
} from "schema-dts";

import { company } from "../config/company";
import { locales, type Locale } from "../i18n/config";
import type { SeoMetadata } from "./types";

interface StructuredDataOptions {
    site: URL;
    lang: Locale;
    metadata: SeoMetadata;
}

export function createStructuredData({
                                         site,
                                         lang,
                                         metadata,
                                     }: StructuredDataOptions): Graph {
    const organizationId = new URL("#organization", site).href;
    const websiteId = new URL("#website", site).href;

    const organization: Organization = {
        "@type": "Organization",
        "@id": organizationId,
        name: company.name,
        url: site.href,
        email: company.email,
        slogan: company.tagline,
    };

    const website: WebSite = {
        "@type": "WebSite",
        "@id": websiteId,
        name: company.name,
        url: site.href,
        inLanguage: [...locales],
        publisher: {
            "@id": organizationId,
        },
    };

    const canonical = metadata.canonical;

    if (!canonical) {
        throw new Error(
            "Structured data requires a canonical URL.",
        );
    }

    const webpage: WebPage = {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: metadata.title,
        description: metadata.description,
        inLanguage: lang,
        isPartOf: {
            "@id": websiteId,
        },
        publisher: {
            "@id": organizationId,
        },
    };

    return {
        "@context": "https://schema.org",
        "@graph": [
            organization,
            website,
            webpage,
        ],
    };
}