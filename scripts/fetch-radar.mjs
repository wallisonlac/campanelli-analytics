// Radar de licitações de dados e TI: editais abertos no PNCP (Portal Nacional de Contratações Públicas).
// Busca por termos de dados, BI, analytics e software, mantém só os que estão recebendo propostas
// e grava src/data/radar.json. Se a API falhar, mantém o arquivo anterior (o build não quebra).
import { readFile, writeFile, mkdir } from "node:fs/promises";

const OUT = new URL("../src/data/radar.json", import.meta.url);
const TERMOS = [
  "business intelligence", "power bi", "painel de indicadores", "painéis de gestão", "dashboard",
  "ciência de dados", "análise de dados", "data lake", "lakehouse", "data warehouse", "big data",
  "inteligência artificial", "analytics", "engenharia de dados", "integração de dados",
  "transparência ativa", "gestão de indicadores", "microsoft fabric", "azure", "licenças microsoft",
];
// Precisa ter pelo menos um destes no objeto para entrar no radar (evita ruído de "painel" de carro, etc.).
const RELEVANTE = /(business intelligence|power ?bi|\bbi\b|indicadores|dashboard|pain[eé]is? (de |)(gest|indic|dados|bi|monit)|ci[eê]ncia de dados|an[aá]lise de dados|dados abertos|integra[cç][aã]o de dados|data ?(lake|warehouse)|lakehouse|big data|intelig[eê]ncia artificial|\bia\b|machine learning|analytics|anal[ií]tic|microsoft|azure|fabric)/i;
// Compras de bens físicos que só citam esses termos de passagem.
const RUIDO = /(aquisi[cç][aã]o de (equipamentos|materia|pe[cç]as|ve[ií]culos|suprimentos|mobili)|rastreamento|monitora[cç][aã]o eletr[oô]nica|obras|uniformes|medicamentos|g[eê]neros aliment)/i;
// Classifica para o filtro da página.
function categoria(t) {
  if (/microsoft|power ?bi|azure|fabric|office 365|m365/i.test(t)) return "Microsoft / Power BI";
  if (/intelig[eê]ncia artificial|\bia\b|machine learning|generativa/i.test(t)) return "Inteligência artificial";
  if (/business intelligence|\bbi\b|dashboard|pain[eé]is?|indicadores|analytics|anal[ií]tic|ci[eê]ncia de dados|an[aá]lise de dados|data ?(lake|warehouse)|lakehouse|big data|dados/i.test(t)) return "BI e dados";
  return "Sistemas e software";
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function buscar(q, pagina) {
  const u = new URL("https://pncp.gov.br/api/search/");
  u.search = new URLSearchParams({ q, tipos_documento: "edital", ordenacao: "-data", pagina: String(pagina),
    tam_pagina: "50", status: "recebendo_proposta" }).toString();
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(u, { signal: AbortSignal.timeout(45000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) { await sleep(2000 * (i + 1)); }
  }
  return null;
}

async function main() {
  const itens = new Map();
  let falhas = 0;
  for (const q of TERMOS) {
    for (let p = 1; p <= 4; p++) {
      const j = await buscar(`"${q}"`, p);
      if (!j) { falhas++; break; }
      for (const x of j.items ?? []) {
        if (x.cancelado || itens.has(x.numero_controle_pncp)) continue;
        const objeto = (x.description || "").replace(/\s+/g, " ").trim();
        if (!RELEVANTE.test(objeto) || RUIDO.test(objeto)) continue;
        const [, cnpj, ano, seq] = (x.item_url || "").split("/").slice(1);
        itens.set(x.numero_controle_pncp, {
          id: x.numero_controle_pncp,
          objeto: objeto.slice(0, 600),
          orgao: x.orgao_nome, unidade: x.unidade_nome, esfera: x.esfera_nome,
          municipio: x.municipio_nome, uf: x.uf,
          modalidade: x.modalidade_licitacao_nome,
          publicado: x.data_publicacao_pncp?.slice(0, 10),
          fimPropostas: x.data_fim_vigencia,
          valor: x.valor_global ?? null,
          url: cnpj ? `https://pncp.gov.br/app/editais/${cnpj}/${ano}/${seq}` : `https://pncp.gov.br${x.item_url}`,
          categoria: categoria(objeto),
        });
      }
      if ((j.items ?? []).length < 50) break;
      await sleep(300);
    }
  }
  const lista = [...itens.values()].sort((a, b) => (a.fimPropostas || "").localeCompare(b.fimPropostas || ""));
  if (!lista.length && falhas) {
    console.warn("PNCP indisponível; mantendo radar anterior.");
    return;
  }
  await mkdir(new URL("../src/data/", import.meta.url), { recursive: true });
  await writeFile(OUT, JSON.stringify({ atualizadoEm: new Date().toISOString(), total: lista.length, itens: lista }));
  console.log(`radar: ${lista.length} editais abertos`);
}

main().catch(async (e) => {
  console.error(e);
  try { await readFile(OUT); } catch { await writeFile(OUT, JSON.stringify({ atualizadoEm: null, total: 0, itens: [] })); }
});
