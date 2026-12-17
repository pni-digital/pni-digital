import { readdir, readFile, access } from "node:fs/promises";
import { join } from "node:path";
import { load } from "cheerio";

const dist = "dist";
const site = new URL("https://pni-digital.be");
const locales = ["nl", "fr", "en"];

const errors = [];
const pages = new Map();

function assert(condition, page, message) {
    if (!condition) {
        errors.push(`${page}: ${message}`);
    }
}

function getPageUrl(file) {
    const path = file.replace(/(^|\/)index\.html$/, "$1");

    return new URL(path, site).href;
}

const files = (await readdir(dist, { recursive: true }))
    .filter((file) => file.endsWith(".html"));

for (const file of files) {
    assert(
        !/(^|\/)design-system(\/|\.html$)/.test(file),
        file,
        "Design system included in production build",
    );

    // Root redirect and technical error page.
    if (["index.html", "404.html"].includes(file)) {
        continue;
    }

    const html = await readFile(join(dist, file), "utf8");
    const $ = load(html);

    const url = getPageUrl(file);
    const lang = $("html").attr("lang");

    const noindex = $("meta[name='robots']")
        .attr("content")
        ?.includes("noindex");

    const canonical = $("link[rel='canonical']").attr("href");

    const alternates = $("link[rel='alternate'][hreflang]")
        .map((_, element) => ({
            locale: $(element).attr("hreflang"),
            href: $(element).attr("href"),
        }))
        .get();

    pages.set(url, {
        lang,
        noindex,
        alternates,
    });

    if (noindex) {
        continue;
    }

    assert(locales.includes(lang), file, "Invalid HTML language");

    assert(
        url.startsWith(new URL(`${lang}/`, site).href),
        file,
        "Language does not match URL prefix",
    );

    assert(
        $("title").length === 1 && $("title").text().trim(),
        file,
        "Missing or invalid title",
    );

    assert(
        $("meta[name='description']").attr("content")?.trim(),
        file,
        "Missing meta description",
    );

    assert(
        $("link[rel='canonical']").length === 1 &&
        canonical === url,
        file,
        "Invalid canonical URL",
    );

    for (const property of [
        "og:title",
        "og:description",
        "og:type",
        "og:url",
        "og:image",
    ]) {
        assert(
            $(`meta[property='${property}']`).attr("content"),
            file,
            `Missing ${property}`,
        );
    }

    assert(
        $("meta[property='og:url']").attr("content") === canonical,
        file,
        "Open Graph URL differs from canonical",
    );

    const image = $("meta[property='og:image']").attr("content");

    if (image) {
        try {
            const imageUrl = new URL(image);

            if (imageUrl.origin === site.origin) {
                await access(join(dist, decodeURIComponent(imageUrl.pathname)));
            }
        } catch {
            errors.push(`${file}: Invalid or missing Open Graph image`);
        }
    }

    const jsonLd = $("script[type='application/ld+json']");

    assert(jsonLd.length > 0, file, "Missing JSON-LD");

    jsonLd.each((_, element) => {
        try {
            JSON.parse($(element).text());
        } catch {
            errors.push(`${file}: Invalid JSON-LD`);
        }
    });
}

// Validate hreflang relationships after collecting all pages.
for (const [url, page] of pages) {
    if (page.noindex) continue;

    assert(
        page.alternates.some(
            ({ locale, href }) =>
                locale === page.lang && href === url,
        ),
        url,
        "Missing self-referencing hreflang",
    );

    for (const alternate of page.alternates) {
        const target = pages.get(alternate.href);

        assert(
            target && !target.noindex,
            url,
            `Invalid hreflang target: ${alternate.href}`,
        );

        if (!target || alternate.locale === "x-default") {
            continue;
        }

        assert(
            target.lang === alternate.locale,
            url,
            "Hreflang target language mismatch",
        );

        assert(
            target.alternates.some(
                ({ locale, href }) =>
                    locale === page.lang && href === url,
            ),
            url,
            `Missing reciprocal hreflang: ${alternate.href}`,
        );
    }
}

if (errors.length > 0) {
    console.error("\nSEO validation failed:\n");

    errors.forEach((error) => console.error(`  ✗ ${error}`));

    process.exitCode = 1;
} else {
    console.log(`✓ SEO validation passed (${pages.size} pages)`);
}