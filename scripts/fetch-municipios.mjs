// Raio-X do Município: baixa indicadores fiscais públicos dos 5.570 municípios.
// Fontes: Tesouro Nacional (SICONFI, RREO Anexos 02 e 03, RGF Anexo 01) e IBGE (localidades).
// Saída: src/data/municipios/<UF>.json (um arquivo por estado) + src/data/municipios/_meta.json.
// Uso: node scripts/fetch-municipios.mjs [ANO] [UF,UF,...]
// Retoma de onde parou: municípios já presentes no arquivo do estado com o mesmo ano não são baixados de novo
// (passe FORCE=1 para baixar tudo).
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const SICONFI = "https://apidatalake.tesouro.gov.br/ords/siconfi/tt";
const OUT = new URL("../src/data/municipios/", import.meta.url);
const YEAR = Number(process.argv[2]) || new Date().getFullYear() - 1;
const ONLY = (process.argv[3] || "").split(",").filter(Boolean);
const FORCE = process.env.FORCE === "1";
const CONCURRENCY = Number(process.env.CONCURRENCY || 4);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJSON(url, tries = 6) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (r.status === 429) { await sleep(15000 * (i + 1)); throw new Error("HTTP 429"); }
      if (r.status >= 500) throw new Error(`HTTP ${r.status}`);
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      if (i === tries - 1) { console.warn("falhou:", url, e.message); return null; }
      await sleep(1500 * (i + 1));
    }
  }
}

const slugify = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const FUNCOES = {
  "Saúde": "saude", "Educação": "educacao", "Assistência Social": "assistencia",
  "Urbanismo": "urbanismo", "Saneamento": "saneamento", "Administração": "administracao",
  "Segurança Pública": "seguranca", "Cultura": "cultura", "Desporto e Lazer": "desporto",
  "Agricultura": "agricultura", "Transporte": "transporte", "Legislativa": "legislativa",
  "Gestão Ambiental": "ambiental", "Habitação": "habitacao", "Encargos Especiais": "encargos",
  "Previdência Social": "previdencia",
};

const round = (v) => (v == null ? null : Math.round(v));

// Municípios com menos de 50 mil habitantes podem publicar a versão "Simplificado" dos relatórios.
const tipoPorEnte = new Map();
async function rreo(ibge, ano, anexo) {
  const tipos = tipoPorEnte.has(ibge) ? [tipoPorEnte.get(ibge)] : ["RREO", "RREO Simplificado"];
  for (const tipo of tipos) {
    const u = `${SICONFI}/rreo?an_exercicio=${ano}&nr_periodo=6&co_tipo_demonstrativo=${encodeURIComponent(tipo)}&no_anexo=${encodeURIComponent(anexo)}&id_ente=${ibge}`;
    const j = await getJSON(u);
    if (j?.items?.length) { tipoPorEnte.set(ibge, tipo); return j.items; }
  }
  return [];
}

async function rgf(ibge, ano) {
  for (const [per, n, tipo] of [["Q", 3, "RGF"], ["S", 2, "RGF"], ["S", 2, "RGF Simplificado"], ["Q", 3, "RGF Simplificado"]]) {
    const u = `${SICONFI}/rgf?an_exercicio=${ano}&in_periodicidade=${per}&nr_periodo=${n}&co_tipo_demonstrativo=${encodeURIComponent(tipo)}&no_anexo=${encodeURIComponent("RGF-Anexo 01")}&co_esfera=M&co_poder=E&id_ente=${ibge}`;
    const j = await getJSON(u);
    if (j?.items?.length) return j.items;
  }
  return [];
}

async function municipio(ente) {
  const ibge = ente.cod_ibge;
  for (const ano of [YEAR, YEAR - 1]) {
    tipoPorEnte.delete(ibge);
    const a3 = await rreo(ibge, ano, "RREO-Anexo 03");
    if (!a3.length) continue;
    const tot = (cod) => a3.find((x) => x.cod_conta === cod && x.coluna.startsWith("TOTAL"))?.valor ?? null;
    const a2 = await rreo(ibge, ano, "RREO-Anexo 02");
    const desp = {};
    for (const x of a2) {
      if (x.cod_conta !== "RREO2TotalDespesas" || !x.coluna.startsWith("DESPESAS LIQUIDADAS ATÉ")) continue;
      if (x.conta.startsWith("DESPESAS (EXCETO")) desp.total ??= round(x.valor);
      const k = FUNCOES[x.conta.trim()];
      if (k) desp[k] ??= round(x.valor);
      if (x.conta.trim() === "Tecnologia da Informação") desp.ti ??= round(x.valor);
    }
    const g = await rgf(ibge, ano);
    const pct = g.find((x) => x.cod_conta === "DespesaComPessoalTotal" && x.coluna.startsWith("%"))?.valor ?? null;
    const pop = a3[0]?.populacao ?? ente.populacao;
    return {
      id: ibge, nome: ente.ente, slug: slugify(ente.ente), uf: ente.uf, regiao: ente.regiao,
      capital: String(ente.capital).trim() === "1", pop, ano,
      rec: {
        correntes: round(tot("ReceitasCorrentesLiquidasExcetoTransferenciasEFUNDEB")),
        rcl: round(tot("RREO3ReceitaCorrenteLiquida")),
        tributaria: round(tot("ReceitaTributariaLiquidaExcetoTransferenciasEFUNDEB")),
        iptu: round(tot("IPTULiquidoExcetoTransferenciasEFUNDEB")),
        iss: round(tot("ISSLiquidoExcetoTransferenciasEFUNDEB")),
        itbi: round(tot("ITBILiquidoExcetoTransferenciasEFUNDEB")),
        transferencias: round(tot("RREO3TransferenciasCorrentes")),
        fpm: round(tot("RREO3CotaParteDoFPM")),
        icms: round(tot("RREO3CotaParteDoICMS")),
        fundeb: round(tot("RREO3TransferenciasDoFUNDEB")),
      },
      desp,
      pessoalPct: pct,
    };
  }
  // Sem RREO publicado nos dois últimos anos: mantém só o cadastro.
  return { id: ibge, nome: ente.ente, slug: slugify(ente.ente), uf: ente.uf, regiao: ente.regiao,
    capital: String(ente.capital).trim() === "1", pop: ente.populacao, ano: null, rec: null, desp: null, pessoalPct: null };
}

async function main() {
  await mkdir(OUT, { recursive: true });
  const entes = (await getJSON(`${SICONFI}/entes`))?.items?.filter((e) => e.esfera === "M");
  if (!entes?.length) throw new Error("Não foi possível obter a lista de entes do SICONFI");

  // Microrregião (IBGE) para comparar com vizinhos.
  const ibge = await getJSON("https://servicodados.ibge.gov.br/api/v1/localidades/municipios?view=nivelado");
  const micro = new Map((ibge ?? []).map((m) => [Number(m["municipio-id"]), {
    microId: m["microrregiao-id"], micro: m["microrregiao-nome"],
    rgiId: m["regiao-imediata-id"], rgi: m["regiao-imediata-nome"], ufNome: m["UF-nome"],
  }]));

  const byUF = Object.groupBy(entes, (e) => e.uf);
  const ufs = Object.keys(byUF).sort().filter((u) => !ONLY.length || ONLY.includes(u));
  for (const uf of ufs) {
    const file = new URL(`${uf}.json`, OUT);
    const prev = existsSync(file) ? JSON.parse(await readFile(file, "utf8")) : [];
    const prevById = new Map(prev.map((m) => [m.id, m]));
    const completo = (m) => m.ano && m.ano >= YEAR - 1 && m.rec?.correntes != null && m.desp?.total != null;
    const done = new Map(FORCE ? [] : prev.filter(completo).map((m) => [m.id, m]));
    const todo = byUF[uf].filter((e) => !done.has(e.cod_ibge));
    console.log(`${uf}: ${byUF[uf].length} municípios, ${todo.length} a baixar`);
    let i = 0;
    const results = [...done.values()];
    async function worker() {
      while (i < todo.length) {
        const e = todo[i++];
        let m = await municipio(e);
        Object.assign(m, micro.get(e.cod_ibge) ?? {});
        // Se a API falhou agora mas já tínhamos dados completos, mantém os anteriores.
        const antigo = prevById.get(e.cod_ibge);
        if (!completo(m) && antigo && completo(antigo)) m = antigo;
        results.push(m);
        if (results.length % 50 === 0) {
          await writeFile(file, JSON.stringify(results));
          console.log(`  ${uf}: ${results.length}/${byUF[uf].length}`);
        }
      }
    }
    await Promise.all(Array.from({ length: CONCURRENCY }, worker));
    results.sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
    await writeFile(file, JSON.stringify(results));
  }
  await writeFile(new URL("_meta.json", OUT), JSON.stringify({ anoBase: YEAR, atualizadoEm: new Date().toISOString() }, null, 1));
  console.log("ok");
}

main().catch((e) => { console.error(e); process.exit(1); });
