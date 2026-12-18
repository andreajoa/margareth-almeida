// O NexaCloud recusa arquivos com colchetes no caminho (ex.: chunks/app/[slug]/page-*.js) e o JS das páginas
// regionais dava 400. Depois do `next build`, renomeia essas pastas em out/ e ajusta as referências.
import { readdir, readFile, rename, writeFile, stat } from "node:fs/promises";
import { join } from "node:path";

const OUT = "out";
const pastas = [];
async function achar(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { await achar(p); if (/[[\]]/.test(e.name)) pastas.push(p); }
  }
}
await achar(OUT);
const trocas = [];
for (const p of pastas.sort((a, b) => b.length - a.length)) {
  const nome = p.split("/").pop();
  const novo = nome.replace(/\[/g, "_").replace(/\]/g, "_");
  // referências aparecem como "_next/static/chunks/app/[slug]/..." e também "static/chunks/app/%5Bslug%5D/...":
  // troca a partir de "chunks/..." (sem o prefixo), nas duas grafias
  const rel = p.slice(OUT.length + 1, -nome.length).replace(/^_next\/static\//, "");
  trocas.push([rel + nome + "/", rel + novo + "/"], [rel + encodeURIComponent(nome) + "/", rel + novo + "/"]);
  await rename(p, p.slice(0, -nome.length) + novo);
}
let arquivos = 0;
async function ajustar(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { await ajustar(p); continue; }
    if (!/\.(html|js|json|txt|css)$/.test(e.name)) continue;
    let s = await readFile(p, "utf8"); const antes = s;
    for (const [a, b] of trocas) s = s.split(a).join(b);
    if (s !== antes) { await writeFile(p, s); arquivos++; }
  }
}
if (trocas.length) await ajustar(OUT);
console.log(`sem-colchetes: ${pastas.length} pasta(s) renomeada(s), ${arquivos} arquivo(s) ajustado(s)`);
const resto = [];
async function conferir(dir) { for (const e of await readdir(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (/[[\]]/.test(e.name)) resto.push(p); if (e.isDirectory()) await conferir(p); } }
await conferir(OUT);
if (resto.length) { console.error("Ainda há caminhos com colchetes:", resto); process.exit(1); }
