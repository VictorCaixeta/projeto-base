// Teste de regressão de tamanho: quanto JavaScript (gzip) cada tela baixa no primeiro acesso.
// Rode depois de `next build`. Falha se alguma tela crescer mais que a tolerância do orçamento.
//   node scripts/check-bundle.mjs           → compara com scripts/bundle-budget.json
//   node scripts/check-bundle.mjs --update  → grava os tamanhos atuais como novo orçamento
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const NEXT = ".next";
const BUDGET = "scripts/bundle-budget.json";
const TOLERANCIA = 0.1; // 10%

if (!existsSync(join(NEXT, "build-manifest.json"))) {
  console.error("Rode `next build` antes.");
  process.exit(1);
}

const root = JSON.parse(readFileSync(join(NEXT, "build-manifest.json"), "utf8")).rootMainFiles ?? [];
const gz = new Map();
const size = (f) => {
  if (!gz.has(f)) {
    const p = join(NEXT, f.replace(/^\/?_next\//, ""));
    gz.set(f, existsSync(p) ? gzipSync(readFileSync(p)).length : 0);
  }
  return gz.get(f);
};

function* manifests(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* manifests(p);
    else if (n === "page_client-reference-manifest.js") yield p;
  }
}

const atual = {};
for (const m of manifests(join(NEXT, "server", "app"))) {
  const rota = "/" + relative(join(NEXT, "server", "app"), m).replace(/\/?page_client-reference-manifest\.js$/, "");
  const url = rota.replace(/\/\([^)]+\)/g, "") || "/";
  if (url.startsWith("/_")) continue;
  const chunks = new Set(root.map((f) => f.replace(/^static/, "/_next/static")));
  for (const c of readFileSync(m, "utf8").matchAll(/\/_next\/static\/chunks\/[^"]+\.js/g)) chunks.add(c[0]);
  atual[url] = [...chunks].reduce((s, f) => s + size(f.replace("/_next/", "")), 0);
}

const kb = (b) => (b / 1024).toFixed(1).padStart(7) + " kB";

if (process.argv.includes("--update")) {
  const ordenado = Object.fromEntries(Object.entries(atual).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(BUDGET, JSON.stringify(ordenado, null, 2) + "\n");
  console.log(`Orçamento gravado em ${BUDGET} (${Object.keys(atual).length} telas).`);
  process.exit(0);
}

const orcamento = existsSync(BUDGET) ? JSON.parse(readFileSync(BUDGET, "utf8")) : {};
let falhas = 0;
console.log("Tela".padEnd(22) + "Atual".padStart(10) + "Orçamento".padStart(12) + "  Situação");
for (const [url, b] of Object.entries(atual).sort(([a], [b]) => a.localeCompare(b))) {
  const lim = orcamento[url];
  let sit = "nova (sem orçamento)";
  if (lim) {
    const d = (b - lim) / lim;
    sit = d > TOLERANCIA ? `ESTOUROU +${(d * 100).toFixed(0)}%` : d < -TOLERANCIA ? `menor ${(d * 100).toFixed(0)}% (atualize)` : "ok";
    if (d > TOLERANCIA) falhas++;
  }
  console.log(url.padEnd(22) + kb(b) + (lim ? kb(lim) : "—".padStart(10)).padStart(12) + "  " + sit);
}
if (falhas) {
  console.error(`\n${falhas} tela(s) acima do orçamento. Se o aumento for intencional, rode com --update e explique no PR.`);
  process.exit(1);
}
