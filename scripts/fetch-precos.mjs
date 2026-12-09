// Preços de lista da Microsoft para a calculadora de licenças.
// Fabric: API pública de preços do Azure (prices.azure.com), por região e moeda, atualizada a cada build.
// Power BI Pro e PPU não estão nessa API: valores de lista em USD da página oficial
// (microsoft.com/power-platform/products/power-bi/pricing, conferidos em 09/12/2026), convertidos
// pela mesma taxa de câmbio que a Microsoft usa no preço do Fabric de cada moeda.
import { readFile, writeFile, mkdir } from "node:fs/promises";

const OUT = new URL("../src/data/precos-microsoft.json", import.meta.url);
const POWER_BI_USD = { pro: 14, ppu: 24 };
const REGIOES = { brazilsouth: "Brasil (Sul)", westeurope: "Europa Ocidental", northeurope: "Europa do Norte", eastus: "EUA (Leste)" };
const MOEDAS = ["USD", "BRL", "EUR"];

async function precos(moeda) {
  const filtro = `serviceName eq 'Microsoft Fabric' and (productName eq 'Fabric Capacity' or productName eq 'Fabric Capacity Reservation') and (${Object.keys(REGIOES).map((r) => `armRegionName eq '${r}'`).join(" or ")})`;
  const u = `https://prices.azure.com/api/retail/prices?currencyCode='${moeda}'&$filter=${encodeURIComponent(filtro)}`;
  const r = await fetch(u, { signal: AbortSignal.timeout(45000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const j = await r.json();
  let itens = j.Items ?? [];
  let next = j.NextPageLink;
  while (next) { const k = await (await fetch(next)).json(); itens = itens.concat(k.Items ?? []); next = k.NextPageLink; }
  const out = {};
  for (const reg of Object.keys(REGIOES)) {
    const payg = itens.find((x) => x.armRegionName === reg && x.type === "Consumption" && x.meterName === "Compute Pool Capacity Usage CU");
    const res1 = itens.find((x) => x.armRegionName === reg && x.type === "Reservation" && x.reservationTerm === "1 Year");
    if (payg && res1) out[reg] = { cuHora: payg.retailPrice, cuAnoReserva: res1.retailPrice };
  }
  return out;
}

async function main() {
  const fabric = {};
  for (const m of MOEDAS) fabric[m] = await precos(m);
  const cambio = {};
  for (const m of MOEDAS) cambio[m] = fabric[m].eastus && fabric.USD.eastus ? fabric[m].eastus.cuHora / fabric.USD.eastus.cuHora : null;
  if (!fabric.USD.brazilsouth) throw new Error("resposta sem preços");
  await mkdir(new URL("../src/data/", import.meta.url), { recursive: true });
  await writeFile(OUT, JSON.stringify({ atualizadoEm: new Date().toISOString(), regioes: REGIOES, powerBiUSD: POWER_BI_USD, cambio, fabric }, null, 1));
  console.log("preços ok", JSON.stringify(fabric.USD));
}

main().catch(async (e) => {
  console.warn("Preços indisponíveis, mantendo arquivo anterior:", e.message);
  try { await readFile(OUT); } catch { process.exit(1); }
});
