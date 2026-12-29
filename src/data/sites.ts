/**
 * HelmHub site list. Adding a site is one edit in this file.
 * JSON-LD sameAs, the home cards, and the about list all read from here.
 *
 * Descriptions and stats were copied from each live homepage after an HTTP 200
 * response (2026-12-05, StatusHelm on 2026-12-06, DataHelm on 2026-12-07,
 * DevToolsHelm on 2026-12-29).
 * PrivateAsync and the DataHelm product count were checked again on 2026-12-19.
 * Do not invent figures.
 */
export type SiteStat = {
  value: string;
  label: string;
};

export type HubSite = {
  name: string;
  url: string;
  description: string;
  stats: SiteStat[];
};

export const sites: HubSite[] = [
  {
    name: "UtilityHelm",
    url: "https://utility.helmhubtools.com/",
    description: "Free browser tools for DNS, SEO, AI costs, and everyday developer work.",
    stats: [
      { value: "32", label: "tools" },
      { value: "6", label: "groups" },
      { value: "11", label: "priced models" },
      { value: "2026-12-05", label: "prices checked" },
    ],
  },
  {
    name: "IndexHelm",
    url: "https://index.helmhubtools.com/",
    description:
      "137 AI tools, from local models and search engines to hosted APIs, coding assistants, and meeting tools.",
    stats: [
      { value: "137", label: "tools" },
      { value: "14", label: "categories" },
      { value: "89", label: "self-host / local" },
      { value: "49", label: "commercial" },
      { value: "0", label: "paid placements" },
    ],
  },
  {
    name: "PrivateAsync",
    url: "https://async.helmhubtools.com/",
    description: "A privacy-first directory of software for teams and small businesses.",
    stats: [
      { value: "82", label: "tools" },
      { value: "15", label: "categories" },
      { value: "2026-11-26 to 2026-12-12", label: "verified dates" },
    ],
  },
  {
    name: "AI Model & Tool Review Hub",
    url: "https://ai.helmhubtools.com/",
    description:
      "Practical AI model comparisons, free-tier limits, and transparent API cost math for freelancers and small teams.",
    stats: [
      { value: "4", label: "comparisons" },
      { value: "November 25, 2026", label: "API prices checked" },
      { value: "$2.99 USD", label: "Starter Pack on Gumroad" },
    ],
  },
  {
    name: "RecordHelm",
    url: "https://record.helmhubtools.com/",
    description: "60 email deliverability, DMARC, DNS hosting, registrar and email hosting tools.",
    stats: [
      { value: "60", label: "tools" },
      { value: "10", label: "categories" },
      { value: "37", label: "with a free plan" },
      { value: "8", label: "open source" },
      { value: "0", label: "paid placements" },
    ],
  },
  {
    name: "Hollyberry Letters",
    url: "https://hollyberryletters.com/",
    description: "Personalized letters from Santa as a PDF, emailed to parents within 24 hours.",
    stats: [
      { value: "24 hours", label: "personalized letters emailed" },
      { value: "December 23, 2026", label: "order by for delivery before Christmas" },
      { value: "English, French, German, and Spanish", label: "languages" },
      { value: "US$0", label: "free printable" },
      { value: "Gatineau, Québec", label: "studio" },
    ],
  },
  {
    name: "StatusHelm",
    url: "https://status.helmhubtools.com/",
    description: "Free website checks plus honest hosting and monitoring guides.",
    stats: [
      { value: "9", label: "browser checks" },
      { value: "43", label: "services listed" },
      { value: "23", label: "with a free plan" },
      { value: "0", label: "paid placements" },
    ],
  },
  {
    name: "DataHelm",
    url: "https://data.helmhubtools.com/",
    description:
      "Free in-browser data tools (CSV, JSON, robots.txt, sitemaps) plus honest comparisons of scraping, proxy and data pipeline services.",
    stats: [
      { value: "17", label: "browser tools" },
      { value: "25", label: "products listed" },
      { value: "18", label: "with a free plan" },
      { value: "0", label: "paid placements" },
    ],
  },
  {
    name: "DevToolsHelm",
    url: "https://devtools.helmhubtools.com/",
    description:
      "Free open-source developer tools that run in your browser, from JSON and JWT to hashes, regex, and text conversion.",
    stats: [
      { value: "14", label: "tools" },
      { value: "5", label: "groups" },
      { value: "100%", label: "client-side" },
      { value: "MIT", label: "license" },
    ],
  },
];
