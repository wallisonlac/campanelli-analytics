// Central route map. Each page key has one URL per language,
// so the language switcher, hreflang tags and nav stay in sync.
export type Lang = "pt" | "en";

export const routes = {
  home:         { pt: "/pt/",               en: "/en/" },
  services:     { pt: "/pt/servicos/",      en: "/en/services/" },
  publicSector: { pt: "/pt/setor-publico/", en: "/en/public-sector/" },
  cases:        { pt: "/pt/cases/",         en: "/en/case-studies/" },
  about:        { pt: "/pt/sobre/",         en: "/en/about/" },
  contact:      { pt: "/pt/contato/",       en: "/en/contact/" },
  privacy:      { pt: "/pt/privacidade/",   en: "/en/privacy/" },
  terms:        { pt: "/pt/termos/",        en: "/en/terms/" },
  thanks:       { pt: "/pt/obrigado/",      en: "/en/thank-you/" },
  svcPowerBI:   { pt: "/pt/servicos/excel-para-power-bi/",        en: "/en/services/excel-to-power-bi/" },
  svcAutomation:{ pt: "/pt/servicos/automacao-de-relatorios/",    en: "/en/services/report-automation/" },
  offer:      { pt: "/pt/mapa-de-oportunidades/", en: "/en/opportunity-map/" },
  svcFabric:    { pt: "/pt/servicos/engenharia-de-dados-fabric/", en: "/en/services/data-engineering-fabric/" },
  svcPremiumFabric: { pt: "/pt/migracao-power-bi-premium-fabric/", en: "/en/power-bi-premium-to-fabric/" },
  tools:        { pt: "/pt/ferramentas/", en: "/en/tools/" },
  toolLicenses: { pt: "/pt/ferramentas/calculadora-licencas-power-bi-fabric/", en: "/en/tools/power-bi-fabric-license-calculator/" },
  toolRoi:      { pt: "/pt/ferramentas/calculadora-roi-automacao/", en: "/en/tools/automation-roi-calculator/" },
  toolMaturity: { pt: "/pt/ferramentas/diagnostico-maturidade-dados/", en: "/en/tools/data-maturity-assessment/" },
  toolExcel:    { pt: "/pt/ferramentas/excel-para-dashboard/", en: "/en/tools/excel-to-dashboard/" },
  // Só em português (público brasileiro): o botão EN leva para /en/tools/.
  toolRadar:    { pt: "/pt/ferramentas/radar-licitacoes-dados-ti/", en: "/en/tools/" },
  municipios:   { pt: "/pt/municipios/", en: "/en/tools/" },
} as const;

/** Pages that exist only in Portuguese: no EN hreflang, EN switch goes to the tools hub. */
export const ptOnlyPages = ["toolRadar", "municipios"] as const;

export type PageKey = keyof typeof routes;

export const navKeys: PageKey[] = ["services", "publicSector", "tools", "cases", "about", "contact"];

export const SITE = "https://campanellianalytics.com";
// Booking page for the 30-minute discovery call. Change it here and every
// "Book a call" button on the site follows. (Google Calendar booking page:
// paste its public calendar.app.google/... link here.)
export const BOOKING = "https://calendar.app.google/qunDn3n85kwfbXDZA";
/** @deprecated use BOOKING */
export const CALENDLY = BOOKING;

// Company WhatsApp (Brazil). Digits only for wa.me, display format for text.
export const WHATSAPP_NUMBER = "5535910208598";
export const WHATSAPP_DISPLAY = "+55 35 91020-8598";
export const WHATSAPP_TEL = `+${WHATSAPP_NUMBER}`;

const WHATSAPP_GREETING: Record<Lang, string> = {
  pt: "Olá! Vim pelo site da Campanelli Analytics e gostaria de conversar sobre um projeto de dados.",
  en: "Hi! I found Campanelli Analytics through your website and would like to talk about a data project.",
};

/** wa.me link with a pre-filled first message in the visitor's language. */
export function whatsappHref(lang: Lang): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING[lang])}`;
}
export const WHATSAPP = `https://wa.me/${WHATSAPP_NUMBER}`;

export const EMAIL = "contato@campanellianalytics.com";
export const LINKEDIN = "https://www.linkedin.com/in/wallison-campanelli-eng/";
export const INSTAGRAM = "https://www.instagram.com/campanellianalytics/";
export const FACEBOOK = "https://www.facebook.com/profile.php?id=61597218455059";
export const GITHUB = "https://github.com/wallisonlac";
