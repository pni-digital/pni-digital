export interface SeoAlternate {
    hreflang: string;
    href: string;
}

export interface SeoImage {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
}

export interface SeoMetadata {
    title: string;
    description?: string;
    canonical?: string;
    alternates?: readonly SeoAlternate[];
    image?: SeoImage;
    type?: "website" | "article";
    noindex?: boolean;
}