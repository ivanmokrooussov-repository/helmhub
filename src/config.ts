import { sites } from "./data/sites";

export const siteName = "HelmHub";
export const ownerName = "Ivan Mokrooussov";

/** Visible hero, and the home page title. */
export const hero = "HelmHub: free tools, directories and guides, all in one place";

/** Keep this in sync with `site` in astro.config.mjs. No trailing slash. */
export const siteUrl = "https://helmhub.pages.dev";

export const xProfileUrl = "https://x.com/Mokroousso49370";
export const xHandle = "@Mokroousso49370";

export const ogImageUrl = "https://helmhub.pages.dev/og-star-v2.png";
export const ogImageAlt =
  "HelmHub on a black card: a giant orange star with looping flares, a few planets, and a field of small stars, beside the words free tools, directories and guides, all in one place.";

const siteHost = new URL(siteUrl).host;

/**
 * Plain identity sentence for the home page, the about page, and JSON-LD.
 * The maker is named because the site already says who makes it.
 */
export const brandSummary = `HelmHub is a free website that links a family of free tool and directory websites. ${ownerName} makes it. This site is ${siteHost}. It is not Kubernetes Helm, the package manager for Kubernetes.`;

/** Hostname, plus "Helm Hub" as the sister sites already write this hub's name. */
export const alternateName = [siteHost, "Helm Hub"];

/** Eight project sites, then the owner's X profile. Built from src/data/sites.ts. */
export const sameAs = [...sites.map((site) => site.url), xProfileUrl];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About" },
  { href: "/privacy/", label: "Privacy" },
] as const;

export function jsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    alternateName,
    url: `${siteUrl}/`,
    description: brandSummary,
    image: ogImageUrl,
    founder: {
      "@type": "Person",
      name: ownerName,
      sameAs: xProfileUrl,
    },
    sameAs,
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteName,
    alternateName,
    url: `${siteUrl}/`,
    description: brandSummary,
    publisher: {
      "@type": "Organization",
      name: siteName,
      url: `${siteUrl}/`,
    },
    sameAs,
  };
  return [organization, website];
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
