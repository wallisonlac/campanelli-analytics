import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { readdirSync, readFileSync } from "node:fs";

// Municípios sem relatório fiscal publicado ficam com noindex: também saem do sitemap.
const semDados = new Set();
try {
  const dir = new URL("./src/data/municipios/", import.meta.url);
  for (const f of readdirSync(dir).filter((n) => /^[A-Z]{2}\.json$/.test(n))) {
    const lista = JSON.parse(readFileSync(new URL(f, dir), "utf8"));
    const vistos = new Set();
    for (const m of lista) {
      const slug = vistos.has(m.slug) ? `${m.slug}-${m.id}` : m.slug;
      vistos.add(slug);
      if (!m.ano) semDados.add(`https://campanellianalytics.com/pt/municipios/${m.uf.toLowerCase()}/${slug}/`);
    }
  }
} catch {}

// Campanelli Analytics — institutional site (GitHub Pages + custom domain)
export default defineConfig({
  site: "https://campanellianalytics.com",
  trailingSlash: "always",
  build: { format: "directory" },
  // Old URLs kept alive so existing links don't break.
  redirects: {
    "/pt/parcerias/": "/pt/servicos/#partners",
    "/pt/entrega-internacional/": "/pt/servicos/",
    "/pt/capacidades/": "/pt/cases/",
    "/en/partnerships/": "/en/services/#partners",
    "/en/global-delivery/": "/en/services/",
    "/en/selected-work/": "/en/case-studies/",
  },
  integrations: [
    sitemap({
      filter: (page) =>
        page !== "https://campanellianalytics.com/" &&
        !semDados.has(page) &&
        !/\/(obrigado|thank-you|parcerias|entrega-internacional|capacidades|partnerships|global-delivery|selected-work)\/$/.test(page),
      i18n: { defaultLocale: "en", locales: { en: "en", pt: "pt-BR" } },
    }),
  ],
});
