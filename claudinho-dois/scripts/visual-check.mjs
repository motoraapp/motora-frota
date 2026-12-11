// Teste visual no navegador (Playwright) do Claudinho Dois — roda na máquina, não no GitHub Actions.
//
// Uso:
//   node claudinho-dois/scripts/visual-check.mjs [pasta-de-saida]
// Variáveis opcionais:
//   PLAYWRIGHT_CORE = caminho do index.mjs do playwright-core (se não estiver instalado no projeto)
//   PW_CHANNEL      = msedge | chrome | (vazio = Chromium do Playwright)
//
// Gera capturas (expressões, transições, tamanhos de tela) e um relatorio.json com as medições reais.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { criarServidor } from './serve.mjs';

const OUT = resolve(process.argv[2] || 'claudinho-dois/tests/screenshots');
mkdirSync(OUT, { recursive: true });

async function loadPlaywright() {
  const alvo = process.env.PLAYWRIGHT_CORE;
  if (alvo) return import(pathToFileURL(alvo).href);
  try {
    return await import('playwright-core');
  } catch (_) {
    return import('playwright');
  }
}

const { chromium } = await loadPlaywright();
const PORT = 8790;
// claudinho.localhost se comporta como o GitHub Pages (isStaticHost): tela cheia, sem hub local.
const BASE = `http://claudinho.localhost:${PORT}/claudinho-dois/`;
const BASE_DEV = `http://localhost:${PORT}/claudinho-dois/`;
const server = criarServidor().listen(PORT);
const browser = await chromium.launch(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {});

// Mensagens que vêm do ambiente de teste e não do Claudinho:
// - /api/state 404: em localhost o app procura o hub do PC, que não existe aqui;
// - blob ERR_FILE_NOT_FOUND: áudio silencioso de destravamento revogado pelo próprio app;
// - AudioContext sem gesto: o navegador de teste não clica antes de carregar.
const ESPERADAS = [/api\/state/, /Failed to load resource: the server responded with a status of 404/, /ERR_FILE_NOT_FOUND/, /AudioContext was not allowed to start/];

const report = {
  quando: new Date().toISOString(),
  navegador: `${browser.browserType().name()} ${browser.version()} (${process.env.PW_CHANNEL || 'chromium'})`,
  viewports: [],
  expressoes: {},
  fps: {},
  transicoes: [],
  checks: {},
  consoleErros: [],
};

async function newPage(opts = {}, init = null) {
  const ctx = await browser.newContext({ deviceScaleFactor: 2, ...opts });
  if (init) await ctx.addInitScript(init);
  // Conta chamadas de requestAnimationFrame (1 loop ≈ 60/s; 2 loops ≈ 120/s).
  await ctx.addInitScript(() => {
    window.__rafCalls = 0;
    const raf = window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame = (cb) => {
      window.__rafCalls++;
      return raf(cb);
    };
  });
  const page = await ctx.newPage();
  page.on('console', (m) => {
    if (m.type() !== 'error' && m.type() !== 'warning') return;
    const t = m.text();
    if (!ESPERADAS.some((re) => re.test(t))) report.consoleErros.push(`${m.type()}: ${t}`);
  });
  page.on('pageerror', (e) => report.consoleErros.push(`pageerror: ${e.message}`));
  return { ctx, page };
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function layoutMetrics(page) {
  return page.evaluate(() => {
    const c = document.getElementById('orbCanvas');
    const r = c.getBoundingClientRect();
    return {
      overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      canvasCss: [Math.round(r.width), Math.round(r.height)],
      canvasPx: [c.width, c.height],
      quadrado: Math.abs(r.width - r.height) < 1,
      dentroDaTela: r.left >= -1 && r.top >= -1 && r.right <= window.innerWidth + 1 && r.bottom <= window.innerHeight + 1,
      bodyClass: document.body.className,
    };
  });
}

async function openSettings(page) {
  const isOpen = await page.evaluate(() => document.body.classList.contains('pwa-settings-open'));
  if (!isOpen && (await page.isVisible('#btnGearToggle'))) await page.click('#btnGearToggle');
  await page.waitForTimeout(300);
}

async function labStats(page) {
  return page.textContent('#labStats');
}

function parseFps(text) {
  const m = /FPS medido ([\d.]+) \(alvo (\d+)\)/.exec(text || '');
  return m ? { medido: Number(m[1]), alvo: Number(m[2]) } : null;
}

// ---------- 1. Tamanhos de tela (retrato e paisagem) ----------
const SIZES = [
  [360, 640], [390, 844], [412, 915], [768, 1024], [1366, 768],
  [640, 360], [844, 390], [915, 412], [1024, 768],
];
for (const [w, h] of SIZES) {
  const mobile = w <= 1024 && w !== 1366;
  const { ctx, page } = await newPage({ viewport: { width: w, height: h }, isMobile: mobile && w < 1024, hasTouch: mobile });
  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(1500);
  const olhos = await layoutMetrics(page);
  await page.screenshot({ path: join(OUT, `tela-${w}x${h}.png`) });
  await openSettings(page);
  const config = await page.evaluate(() => ({
    overflowX: document.documentElement.scrollWidth > window.innerWidth + 1,
    grupos: [...document.querySelectorAll('.settings-group h2')].filter((e) => e.offsetParent).map((e) => e.textContent),
  }));
  await page.screenshot({ path: join(OUT, `config-${w}x${h}.png`) });
  report.viewports.push({ tamanho: `${w}x${h}`, olhos, config });
  await ctx.close();
}

// Layout de computador (só em localhost, sem tela cheia automática)
{
  const { ctx, page } = await newPage({ viewport: { width: 1366, height: 768 } });
  await page.goto(BASE_DEV, { waitUntil: 'load' });
  await sleep(1500);
  report.desktopDev = await page.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > window.innerWidth + 1, grupos: [...document.querySelectorAll('.settings-group h2')].map((e) => e.textContent) }));
  await page.screenshot({ path: join(OUT, 'desktop-dev-1366x768.png'), fullPage: true });
  await ctx.close();
}

// ---------- 2. Laboratório: 18 expressões + FPS + transições ----------
{
  const { ctx, page } = await newPage({ viewport: { width: 412, height: 915 }, isMobile: true, hasTouch: true });
  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(800);
  await openSettings(page);
  await page.locator('#labStage').scrollIntoViewIfNeeded();
  const nomes = await page.$$eval('#labExpression option', (os) => os.map((o) => [o.value, o.textContent]));
  const espera = { waking: 2800, interrupted: 2600, completed: 3000 };
  for (const [nome, rotulo] of nomes) {
    await page.selectOption('#labExpression', nome);
    await sleep(espera[nome] || 1500);
    await page.locator('#labStage').screenshot({ path: join(OUT, `expr-${nome}.png`) });
    report.expressoes[nome] = { rotulo, ...parseFps(await labStats(page)) };
  }

  // FPS real medido em estados de referência (3 s de cada)
  for (const nome of ['sleeping', 'normal', 'speaking', 'working', 'listening']) {
    await page.selectOption('#labExpression', nome);
    await sleep(3500);
    report.fps[nome] = parseFps(await labStats(page));
  }

  // Transições: quadros a 0, 100, 200, 350 e 700 ms
  const PARES = [['normal', 'happy'], ['normal', 'love'], ['happy', 'normal'], ['normal', 'angry'], ['sleepy', 'sleeping'], ['thinking', 'working'], ['speaking', 'listening']];
  for (const [de, para] of PARES) {
    await page.selectOption('#labExpression', de);
    await sleep(1600);
    await page.selectOption('#labExpression', para);
    const t0 = Date.now();
    for (const ms of [0, 100, 200, 350, 700]) {
      const falta = ms - (Date.now() - t0);
      if (falta > 0) await sleep(falta);
      await page.locator('#labStage').screenshot({ path: join(OUT, `trans-${de}-${para}-${ms}ms.png`) });
    }
    report.transicoes.push(`${de} -> ${para}`);
  }

  // Um único loop de renderização
  const r0 = await page.evaluate(() => window.__rafCalls);
  await sleep(2000);
  const r1 = await page.evaluate(() => window.__rafCalls);
  report.checks.rafPorSegundo = Math.round((r1 - r0) / 2);

  // Memória durante 25 s de sequência automática
  const memAntes = await page.evaluate(() => performance.memory?.usedJSHeapSize || null);
  await page.click('#labTour');
  await sleep(25000);
  const memDepois = await page.evaluate(() => performance.memory?.usedJSHeapSize || null);
  report.checks.memoriaJS = memAntes ? { antesMB: +(memAntes / 1048576).toFixed(2), depoisMB: +(memDepois / 1048576).toFixed(2) } : 'indisponível';

  // Fechar as configurações sai do laboratório e volta ao estado real
  await page.click('#btnGearToggle');
  await sleep(400);
  report.checks.labSaiAoFecharConfig = await page.evaluate(() => !document.getElementById('labStage').classList.contains('lab-active'));

  // Segundo plano: congela e volta
  const cdp = await ctx.newCDPSession(page);
  const f0 = await page.evaluate(() => window.__rafCalls);
  await cdp.send('Page.setWebLifecycleState', { state: 'frozen' });
  await sleep(1500);
  await cdp.send('Page.setWebLifecycleState', { state: 'active' });
  await sleep(1500);
  const f1 = await page.evaluate(() => window.__rafCalls);
  report.checks.voltaDoSegundoPlano = f1 > f0;
  await page.screenshot({ path: join(OUT, 'depois-segundo-plano.png') });
  await ctx.close();
}

// ---------- 3. Sem ctx.roundRect (navegador antigo) ----------
{
  const { ctx, page } = await newPage({ viewport: { width: 412, height: 915 } }, () => {
    delete CanvasRenderingContext2D.prototype.roundRect;
  });
  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(1500);
  report.checks.semRoundRect = await page.evaluate(() => {
    const c = document.getElementById('orbCanvas');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let acesos = 0;
    for (let i = 0; i < d.length; i += 16) if (d[i] + d[i + 1] + d[i + 2] > 120) acesos++;
    return { roundRectExiste: typeof CanvasRenderingContext2D.prototype.roundRect === 'function', pixelsAcesos: acesos };
  });
  await page.screenshot({ path: join(OUT, 'sem-roundrect.png') });
  await ctx.close();
}

// ---------- 4. Redução de movimento + perfil econômico persistente + recarga ----------
{
  const { ctx, page } = await newPage({ viewport: { width: 412, height: 915 }, reducedMotion: 'reduce' });
  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(600);
  await openSettings(page);
  await page.selectOption('#labExpression', 'speaking');
  await sleep(2500);
  report.checks.reducaoDeMovimento = parseFps(await labStats(page));

  await page.selectOption('#visReducedMotion', 'off');
  await page.selectOption('#visPerfMode', 'economy');
  await page.selectOption('#labExpression', 'normal');
  await page.selectOption('#labExpression', 'happy');
  await sleep(700);
  const econ = parseFps(await labStats(page));
  await page.reload({ waitUntil: 'load' });
  await sleep(800);
  report.checks.economiaPersisteAposRecarga = await page.evaluate(() => document.getElementById('visPerfMode').value);
  report.checks.economiaFpsNaTransicao = econ;
  await page.selectOption('#visPerfMode', 'auto').catch(() => {});
  await ctx.close();
}

writeFileSync(join(OUT, 'relatorio.json'), JSON.stringify(report, null, 2));
await browser.close();
server.close();
console.log(JSON.stringify(report, null, 2));
