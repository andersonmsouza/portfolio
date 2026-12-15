// Gera as imagens de prévia de compartilhamento (Open Graph, 1200×630) de cada idioma
// em public/og/{pt,en,fr}.jpg, renderizando HTML no Chrome instalado no computador —
// assim a imagem usa as mesmas fontes (woff2) e o mesmo visual do site.
//
// Uso:  node scripts/og-image.mjs
// Rode de novo se mudar a foto, o cargo ou a frase de destaque (textos abaixo).

import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "og");
mkdirSync(outDir, { recursive: true });

const name = "Anderson Mendes de Souza";
const tags = ["Python", "SQL", "N8N", "Streamlit", "IA"];
const texts = {
  pt: { role: "Analista de Dados", line1: "Transformo dados", line2: "em", accent: "decisões", tags },
  en: { role: "Data Analyst", line1: "Turning data", line2: "into", accent: "decisions", tags: tags.map((t) => (t === "IA" ? "AI" : t)) },
  fr: { role: "Analyste de données", line1: "Je transforme les données", line2: "en", accent: "décisions", tags },
};

const chromeCandidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error("Chrome não encontrado. Defina CHROME_PATH.");

const font = (f) => pathToFileURL(join(root, "app", "fonts", f)).href;
const photo = `data:image/jpeg;base64,${readFileSync(join(root, "app", "assets", "anderson-mendes.jpg")).toString("base64")}`;

const html = (t) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${font("inter-400.woff2")});font-weight:400}
@font-face{font-family:Inter;src:url(${font("inter-500.woff2")});font-weight:500}
@font-face{font-family:Serif;src:url(${font("instrument-serif-400-italic.woff2")});font-style:italic}
*{box-sizing:border-box;margin:0}
html,body{width:1200px;height:630px;overflow:hidden;background:#050505;font-family:Inter;color:#fff;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;
  background:
    radial-gradient(700px 520px at 8% 105%, rgb(13 148 136 / .45), transparent 70%),
    radial-gradient(640px 480px at 100% -10%, rgb(20 184 166 / .32), transparent 70%),
    radial-gradient(420px 300px at 62% 110%, rgb(94 234 212 / .12), transparent 70%)}
.dots{position:absolute;inset:0;background-image:radial-gradient(rgb(255 255 255 / .05) 1px,transparent 1px);background-size:22px 22px;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 40% 40%,#000,transparent)}
.arc{position:absolute;width:1400px;height:1400px;left:-1020px;top:60px;border-radius:50%;
  border:1px solid rgb(45 212 191 / .25);box-shadow:0 0 60px rgb(20 184 166 / .12);
  -webkit-mask-image:linear-gradient(to bottom,transparent,#000 15%,#000 45%,transparent 70%)}
.wrap{position:relative;display:flex;align-items:center;gap:64px;height:100%;padding:0 80px 0 88px}
.text{flex:1;min-width:0}
.role{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;border:1px solid rgb(20 184 166 / .3);
  background:rgb(20 184 166 / .1);color:#2dd4bf;font-size:20px;font-weight:500;letter-spacing:.02em}
.role i{width:9px;height:9px;border-radius:50%;background:#2dd4bf;box-shadow:0 0 12px #2dd4bf}
h1{margin-top:28px;font-weight:500;font-size:${t.line1.length > 20 ? 64 : 76}px;line-height:1.04;letter-spacing:-.035em}
h1 .l2{display:block;background:linear-gradient(to bottom,#fff,#e5e5e5 45%,#8a8a8a);-webkit-background-clip:text;color:transparent;padding-bottom:.1em}
h1 .acc{font-family:Serif;font-style:italic;font-weight:400;background:linear-gradient(to bottom,#5eead4,#0d9488);-webkit-background-clip:text;color:transparent;padding-right:.08em}
.name{margin-top:26px;font-size:30px;font-weight:500;letter-spacing:-.01em}
.tags{display:flex;gap:10px;margin-top:22px}
.tags span{padding:7px 14px;border-radius:999px;border:1px solid rgb(255 255 255 / .08);background:rgb(255 255 255 / .03);color:#acacac;font-size:18px}
.photo{flex:none;width:330px;height:330px;border-radius:50%;padding:6px;
  background:linear-gradient(to bottom,#2dd4bf,rgb(13 148 136 / .2));box-shadow:0 0 80px -10px rgb(20 184 166 / .7)}
.photo img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:6px solid #050505;display:block}
</style></head><body>
<div class="bg"></div><div class="dots"></div><div class="arc"></div>
<div class="wrap">
  <div class="text">
    <span class="role"><i></i>${t.role}</span>
    <h1><span>${t.line1}</span><span class="l2">${t.line2} <span class="acc">${t.accent}</span></span></h1>
    <p class="name">${name}</p>
    <div class="tags">${t.tags.map((x) => `<span>${x}</span>`).join("")}</div>
  </div>
  <div class="photo"><img src="${photo}"></div>
</div></body></html>`;

// --- Chrome sem janela, controlado pelo protocolo de depuração ---
const port = 9335;
const profile = mkdtempSync(join(tmpdir(), "og-chrome-"));
const chrome = spawn(chromePath, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--allow-file-access-from-files",
  "--hide-scrollbars",
  "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

try {
  let target;
  for (let i = 0; i < 50 && !target; i++) {
    await sleep(200);
    try {
      target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page");
    } catch {}
  }
  if (!target) throw new Error("Não consegui conectar ao Chrome.");
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (e) => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) (pending.get(m.id))(m), pending.delete(m.id);
  });
  const send = (method, params = {}) =>
    new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

  await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });

  for (const [lang, t] of Object.entries(texts)) {
    const file = join(profile, `og-${lang}.html`);
    writeFileSync(file, html(t));
    await send("Page.navigate", { url: pathToFileURL(file).href });
    await sleep(600);
    await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => 1)", awaitPromise: true });
    await sleep(200);
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 90, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
    writeFileSync(join(outDir, `${lang}.jpg`), Buffer.from(shot.result.data, "base64"));
    console.log(`public/og/${lang}.jpg`);
  }
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
