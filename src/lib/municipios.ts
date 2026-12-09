// Raio-X do Município: carrega os dados de src/data/municipios/*.json e calcula indicadores derivados,
// rankings estaduais e comparação com a microrregião. Usado só no build (páginas estáticas).

export type Mun = {
  id: number; nome: string; slug: string; uf: string; regiao: string; capital: boolean; pop: number; ano: number | null;
  rec: null | { correntes: number | null; rcl: number | null; tributaria: number | null; iptu: number | null; iss: number | null; itbi: number | null; transferencias: number | null; fpm: number | null; icms: number | null; fundeb: number | null };
  desp: null | Record<string, number>;
  pessoalPct: number | null;
  microId?: number; micro?: string; ufNome?: string;
};

export type Ind = {
  recPc: number | null; saudePc: number | null; educPc: number | null; tiPc: number | null;
  autonomia: number | null; dependencia: number | null; saudePct: number | null; educPct: number | null; pessoal: number | null;
};

const files = import.meta.glob<Mun[]>("../data/municipios/[A-Z][A-Z].json", { eager: true, import: "default" });

export const UF_NOMES: Record<string, string> = {
  AC: "Acre", AL: "Alagoas", AM: "Amazonas", AP: "Amapá", BA: "Bahia", CE: "Ceará", DF: "Distrito Federal", ES: "Espírito Santo",
  GO: "Goiás", MA: "Maranhão", MG: "Minas Gerais", MS: "Mato Grosso do Sul", MT: "Mato Grosso", PA: "Pará", PB: "Paraíba",
  PE: "Pernambuco", PI: "Piauí", PR: "Paraná", RJ: "Rio de Janeiro", RN: "Rio Grande do Norte", RO: "Rondônia", RR: "Roraima",
  RS: "Rio Grande do Sul", SC: "Santa Catarina", SE: "Sergipe", SP: "São Paulo", TO: "Tocantins",
};

const div = (a: number | null | undefined, b: number | null | undefined) => (a != null && b ? a / b : null);

export function indicadores(m: Mun): Ind {
  const r = m.rec, d = m.desp;
  return {
    recPc: div(r?.correntes, m.pop),
    saudePc: div(d?.saude, m.pop),
    educPc: div(d?.educacao, m.pop),
    tiPc: div(d?.ti, m.pop),
    autonomia: r?.tributaria != null && r?.correntes ? (r.tributaria / r.correntes) * 100 : null,
    dependencia: r?.transferencias != null && r?.correntes ? (r.transferencias / r.correntes) * 100 : null,
    saudePct: d?.saude != null && d?.total ? (d.saude / d.total) * 100 : null,
    educPct: d?.educacao != null && d?.total ? (d.educacao / d.total) * 100 : null,
    pessoal: m.pessoalPct,
  };
}

export const todos: Mun[] = Object.values(files).flat()
  .filter((m) => m && m.uf)
  .sort((a, b) => a.uf.localeCompare(b.uf) || a.nome.localeCompare(b.nome, "pt-BR"));

// Garante slug único por estado.
{
  const seen = new Set<string>();
  for (const m of todos) {
    const k = `${m.uf}/${m.slug}`;
    if (seen.has(k)) m.slug = `${m.slug}-${m.id}`;
    seen.add(`${m.uf}/${m.slug}`);
  }
}

export const ind = new Map(todos.map((m) => [m.id, indicadores(m)]));
export const porUF = todos.reduce<Record<string, Mun[]>>((acc, m) => ((acc[m.uf] ??= []).push(m), acc), {});
export const ufs = Object.keys(porUF).sort();

/** Posição no estado (1 = maior valor, ou menor se `asc`). */
export function rank(m: Mun, k: keyof Ind, asc = false): { pos: number; de: number } | null {
  const v = ind.get(m.id)?.[k];
  if (v == null) return null;
  const vals = porUF[m.uf].map((x) => ind.get(x.id)?.[k]).filter((x): x is number => x != null);
  const pos = vals.filter((x) => (asc ? x < v : x > v)).length + 1;
  return { pos, de: vals.length };
}

export function mediana(k: keyof Ind, lista: Mun[]): number | null {
  const v = lista.map((x) => ind.get(x.id)?.[k]).filter((x): x is number => x != null).sort((a, b) => a - b);
  if (!v.length) return null;
  const h = Math.floor(v.length / 2);
  return v.length % 2 ? v[h] : (v[h - 1] + v[h]) / 2;
}

/** Faixa de população (para comparar com municípios de porte parecido no Brasil). */
export function faixa(pop: number): [number, number, string] {
  const f: [number, number, string][] = [[0, 5000, "até 5 mil"], [5000, 10000, "5 a 10 mil"], [10000, 20000, "10 a 20 mil"], [20000, 50000, "20 a 50 mil"],
    [50000, 100000, "50 a 100 mil"], [100000, 500000, "100 a 500 mil"], [500000, 1e12, "mais de 500 mil"]];
  return f.find(([a, b]) => pop >= a && pop < b) ?? f[f.length - 1];
}
const porFaixa = new Map<string, Mun[]>();
for (const m of todos) { const k = faixa(m.pop)[2]; (porFaixa.get(k) ?? porFaixa.set(k, []).get(k)!).push(m); }
export const mesmaFaixa = (m: Mun) => porFaixa.get(faixa(m.pop)[2]) ?? [];

export function vizinhos(m: Mun): Mun[] {
  if (!m.microId) return [];
  return porUF[m.uf].filter((x) => x.microId === m.microId).sort((a, b) => b.pop - a.pop);
}

export const brl = (v: number | null | undefined, dec = 0) => (v == null ? "–" : v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: dec, minimumFractionDigits: dec }));
export const mi = (v: number | null | undefined) => (v == null ? "–" : v >= 1e9 ? `R$ ${(v / 1e9).toLocaleString("pt-BR", { maximumFractionDigits: 2 })} bi` : `R$ ${(v / 1e6).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mi`);
export const pct = (v: number | null | undefined, dec = 1) => (v == null ? "–" : `${v.toLocaleString("pt-BR", { maximumFractionDigits: dec, minimumFractionDigits: dec })}%`);
export const num = (v: number | null | undefined) => (v == null ? "–" : v.toLocaleString("pt-BR"));
export const urlMun = (m: Mun) => `/pt/municipios/${m.uf.toLowerCase()}/${m.slug}/`;
export const urlUF = (uf: string) => `/pt/municipios/${uf.toLowerCase()}/`;
