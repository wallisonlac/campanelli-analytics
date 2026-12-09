import { SITE } from "../i18n/routes";

/** schema.org WebApplication for a free tool page. */
export function toolSchema(name: string, description: string, path: string, lang: "pt" | "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name, description, url: `${SITE}${path}`,
    inLanguage: lang === "pt" ? "pt-BR" : "en",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: lang === "pt" ? "BRL" : "EUR" },
    provider: { "@id": `${SITE}/#organization` },
  };
}

export function breadcrumb(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${path}` })),
  };
}
