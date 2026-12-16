// Confere se o app não tem erro de sintaxe antes de ir para o ar.
// Roda no GitHub Actions (verificar.yml) e também na máquina: node .github/scripts/verificar.mjs
import { readFileSync, readdirSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';

const raiz = process.cwd();
const temp = mkdtempSync(join(tmpdir(), 'verificar-'));
let erros = 0;

function checarJs(rotulo, arquivo) {
  try {
    execFileSync(process.execPath, ['--check', arquivo], { stdio: 'pipe' });
    console.log(`ok   ${rotulo}`);
  } catch (e) {
    erros++;
    console.log(`ERRO ${rotulo}\n${String(e.stderr || e.message).trim()}\n`);
  }
}

// 1. Scripts dentro do index.html
const html = readFileSync(join(raiz, 'index.html'), 'utf8');
const blocos = [...html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi)];
blocos.forEach((m, i) => {
  const ehModulo = /type\s*=\s*["']?module/i.test(m[1]);
  const linha = html.slice(0, m.index).split('\n').length;
  const arq = join(temp, `index-script-${i + 1}.${ehModulo ? 'mjs' : 'js'}`);
  // linhas em branco antes do código para o erro apontar a linha certa do index.html
  writeFileSync(arq, '\n'.repeat(linha - 1) + m[2]);
  checarJs(`index.html (script ${i + 1}, linha ${linha})`, arq);
});

// 2. Arquivos .js soltos
for (const f of ['sw.js', 'ar/sw.js']) if (existsSync(join(raiz, f))) checarJs(f, join(raiz, f));
const robo = join(raiz, 'robo-whatsapp');
if (existsSync(robo)) {
  for (const f of readdirSync(robo).filter(n => n.endsWith('.js'))) checarJs(`robo-whatsapp/${f}`, join(robo, f));
}

// 3. Arquivos JSON
for (const f of ['manifest.json', 'liso/manifest.json', 'apk-version.json', 'ar/firmware/versao.json', 'ar/firmware/diagram.json']) {
  if (!existsSync(join(raiz, f))) continue;
  try {
    JSON.parse(readFileSync(join(raiz, f), 'utf8').replace(/^﻿/, ''));
    console.log(`ok   ${f}`);
  } catch (e) {
    erros++;
    console.log(`ERRO ${f}: ${e.message}`);
  }
}

// 4. Regra do "Cobrar a partir de" (desconto/valor extra): o app e as duas funções do servidor têm que decidir igual.
{
  const fontes = {
    'index.html': [readFileSync(join(raiz, 'index.html'), 'utf8'), /function ajusteVale\(a, vencIso\) \{ return ([^;]+); \}/],
    'motora-lembretes': [readFileSync(join(raiz, 'supabase/functions/motora-lembretes/index.ts'), 'utf8'), /const ajusteVale = \(a: Extra, vencIso\?: string\) => ([^;]+);/],
    'motora-asaas': [readFileSync(join(raiz, 'supabase/functions/motora-asaas/index.ts'), 'utf8'), /const ajusteVale = \(a: Extra, vencIso\?: string\) => ([^;]+);/],
  };
  const casos = [
    [{}, '2026-11-16', true], [{ a_partir: '2026-11-16' }, '2026-11-16', true], [{ a_partir: '2026-11-17' }, '2026-11-16', false],
    [{ a_partir: '2026-11-01' }, '2026-11-16', true], [{ a_partir: '2026-12-07' }, undefined, true], [null, '2026-11-16', true],
  ];
  for (const [nome, [texto, re]] of Object.entries(fontes)) {
    const m = texto.match(re);
    if (!m) { erros++; console.log(`ERRO ${nome}: função ajusteVale não encontrada`); continue; }
    const f = new Function('a', 'vencIso', `return ${m[1].replace(/a\?\./g, '(a || {}).')};`); // a?.x -> (a || {}).x (JS puro)
    const falhou = casos.find(([a, v, esperado]) => Boolean(f(a, v)) !== esperado);
    if (falhou) { erros++; console.log(`ERRO ${nome}: ajusteVale(${JSON.stringify(falhou[0])}, ${falhou[1]}) deveria ser ${falhou[2]}`); }
    else console.log(`ok   ${nome}: regra "cobrar a partir de"`);
  }
}

// 5. Regra da caução: parcela mínima de R$ 100, o resto vai para a última; app e funções do servidor calculam igual.
{
  const pegar = (texto, inicio) => { // corpo entre chaves a partir do primeiro "{" depois de "inicio"
    const i = texto.indexOf(inicio); if (i < 0) return null;
    let j = texto.indexOf('{', i + inicio.length), n = 0;
    for (let k = j; k < texto.length; k++) { if (texto[k] === '{') n++; else if (texto[k] === '}' && --n === 0) return texto.slice(j, k + 1); }
    return null;
  };
  const html = readFileSync(join(raiz, 'index.html'), 'utf8');
  const fn = (corpo, ...args) => corpo && new Function(...args, corpo.replace(/^\{|\}$/g, ''));
  const plano = fn(pegar(html, 'function cauPlano(total, entrada, n)'), 'total', 'entrada', 'n');
  const CAU_MIN = 100;
  const exemplos = [ // [total, entrada, vezes pedidas] -> parcelas esperadas
    [[775, 0, 8], [100, 100, 100, 100, 100, 100, 100, 75]],
    [[750, 0, 8], [100, 100, 100, 100, 100, 100, 100, 50]],
    [[2000, 0, 20], Array(20).fill(100)],
    [[1000, 0, 3], [333.33, 333.33, 333.34]],
    [[500, 0, 8], [100, 100, 100, 100, 100]],
    [[2200, 200, 20], Array(20).fill(100)],
    [[60, 0, 3], [60]],
  ];
  const implementacoes = {
    'index.html': fn(pegar(html, 'function cauParcela(c, k)'), 'c', 'k'),
    'motora-lembretes': fn(pegar(readFileSync(join(raiz, 'supabase/functions/motora-lembretes/index.ts'), 'utf8'), 'const cauParcela = (c: Extra, k: number) =>'), 'c', 'k'),
    'motora-asaas': fn(pegar(readFileSync(join(raiz, 'supabase/functions/motora-asaas/index.ts'), 'utf8'), 'const cauParcela = (c: Extra, k: number) =>'), 'c', 'k'),
  };
  if (!plano) { erros++; console.log('ERRO index.html: cauPlano não encontrada'); }
  for (const [nome, parcela] of Object.entries(implementacoes)) {
    if (!parcela || !plano) { erros++; console.log(`ERRO ${nome}: cauParcela não encontrada`); continue; }
    const falha = exemplos.find(([[total, entrada, n], esperado]) => {
      const p = new Function('CAU_MIN', `return (${plano.toString()})`)(CAU_MIN)(total, entrada, n);
      const c = { forma: 'parcelada', total, entrada, parcelas: p.parcelas, valor_parcela: p.valor_parcela };
      const obtido = Array.from({ length: p.parcelas }, (_, i) => parcela(c, i + 1));
      return JSON.stringify(obtido) !== JSON.stringify(esperado);
    });
    if (falha) { erros++; console.log(`ERRO ${nome}: caução ${falha[0].join('/')} deveria virar ${falha[1].join(' + ')}`); }
    else console.log(`ok   ${nome}: regra da caução (775 em 8x = 7x de 100 + 1x de 75)`);
  }
}

// 6. Regra de multa (10%) e juros (2% ao mês pro rata die, mês 30d, prorrogação fim de semana): app e servidor calculam igual.
{
  const pegar = (texto, inicio) => {
    const i = texto.indexOf(inicio); if (i < 0) return null;
    let j = texto.indexOf('{', i + inicio.length), n = 0;
    for (let k = j; k < texto.length; k++) { if (texto[k] === '{') n++; else if (texto[k] === '}' && --n === 0) return texto.slice(j, k + 1); }
    return null;
  };
  const htmlTxt = readFileSync(join(raiz, 'index.html'), 'utf8');
  const lemTxt = readFileSync(join(raiz, 'supabase/functions/motora-lembretes/index.ts'), 'utf8');
  const asaasTxt = readFileSync(join(raiz, 'supabase/functions/_shared/saldo.ts'), 'utf8');
  const buildFn = (src, sigData, sigPrazo, sigCalc) => {
    const c1 = pegar(src, sigData), c2 = pegar(src, sigPrazo), c3 = pegar(src, sigCalc);
    if (!c1 || !c2 || !c3) return null;
    return new Function('principal', 'dueAtIso', 'nowMs', 'cfg', `
      const r2 = n => Math.round(n * 100) / 100;
      function atrasoDataBR(v) ${c1}
      function atrasoPrazoUtil(dueDateStr) ${c2}
      function calcEncargosAtraso(principal, dueAtIso, nowMs, cfg) ${c3}
      return calcEncargosAtraso(principal, dueAtIso, nowMs, cfg);
    `);
  };
  const cfg = { ativo: true, multa_pct: 10, juros_mes_pct: 2, vigencia_desde: '2026-11-12' };
  const casosAtr = [
    // Segunda 16/11 23:59 -> antes do prazo: 0
    [500, '2026-11-16T23:59:59-03:00', Date.parse('2026-11-16T23:50:00-03:00'), cfg, { dias: 0, multa: 0, juros: 0, encargos: 0, total: 500 }],
    // Terça 17/11 08:00 (1 dia): 10% multa (50) + 1 dia de 2%/30 (0.33) = 550.33
    [500, '2026-11-16T23:59:59-03:00', Date.parse('2026-11-17T08:00:00-03:00'), cfg, { dias: 1, multa: 50, juros: 0.33, encargos: 50.33, total: 550.33 }],
    // 30 dias exatos: 10% multa (50) + 2% juros (10) = 560.00
    [500, '2026-11-16T23:59:59-03:00', Date.parse('2026-12-16T10:00:00-03:00'), cfg, { dias: 30, multa: 50, juros: 10, encargos: 60, total: 560 }],
    // Sábado 14/11 -> domingo 15 e segunda 16 são isentos (prorrogação dia útil); terça 17 cobra 3 dias retroativos
    [500, '2026-11-14T23:59:59-03:00', Date.parse('2026-11-16T20:00:00-03:00'), cfg, { dias: 0, multa: 0, juros: 0, encargos: 0, total: 500 }],
    [500, '2026-11-14T23:59:59-03:00', Date.parse('2026-11-17T08:00:00-03:00'), cfg, { dias: 3, multa: 50, juros: 1, encargos: 51, total: 551 }],
  ];
  const imps = {
    'index.html': buildFn(htmlTxt, 'function atrasoDataBR(v)', 'function atrasoPrazoUtil(dueDateStr)', 'function calcEncargosAtraso(principal, dueAtIso, nowMs, cfg)'),
    'motora-lembretes': buildFn(lemTxt.includes('await consultarSaldo(admin, d, cfg)') ? asaasTxt : lemTxt, 'function atrasoDataBR(v: unknown): string', 'function atrasoPrazoUtil(dueDateStr: string): string', 'function calcEncargosAtraso(principal: number, dueAtIso: unknown, nowMs?: number, cfg?: Extra)'),
    'motora-asaas': buildFn(asaasTxt, 'function atrasoDataBR(v: unknown): string', 'function atrasoPrazoUtil(dueDateStr: string): string', 'function calcEncargosAtraso(principal: number, dueAtIso: unknown, nowMs?: number, cfg?: Extra)'),
  };
  for (const [nome, fnAtr] of Object.entries(imps)) {
    if (!fnAtr) { erros++; console.log(`ERRO ${nome}: calcEncargosAtraso não encontrada`); continue; }
    const f = casosAtr.find(([p, due, now, c, esp]) => JSON.stringify(fnAtr(p, due, now, c)) !== JSON.stringify(esp));
    if (f) { erros++; console.log(`ERRO ${nome}: calcEncargosAtraso(${f[0]}, ${f[1]}) -> ${JSON.stringify(fnAtr(f[0], f[1], f[2], f[3]))}, esperado ${JSON.stringify(f[4])}`); }
    else console.log(`ok   ${nome}: regra de multa 10% + juros 2% ao mês`);
  }
}

// 7. Ar-condicionado: o app de casa (dentro da placa, web.h) e o de fora (ar/index.html) têm os mesmos blocos.
{
  if (existsSync(join(raiz, 'ar/index.html'))) {
    const h = readFileSync(join(raiz, 'ar/index.html'), 'utf8');
    [...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].forEach((m, i) => {
      const arq = join(temp, `ar-script-${i + 1}.js`);
      writeFileSync(arq, '\n'.repeat(h.slice(0, m.index).split('\n').length - 1) + m[1]);
      checarJs(`ar/index.html (script ${i + 1})`, arq);
    });
  }
  // Lá fora = temperatura MEDIDA (aeroporto de Goiânia, banco ar.fora), nunca previsão: os gráficos mostravam a previsão
  // do Open-Meteo como se fosse real (erro de 15/11/2026). O app não pode voltar a buscar previsão.
  {
    const app = existsSync(join(raiz, 'ar/index.html')) ? readFileSync(join(raiz, 'ar/index.html'), 'utf8') : '';
    const fn = existsSync(join(raiz, 'supabase/functions/ar-aviso/index.ts')) ? readFileSync(join(raiz, 'supabase/functions/ar-aviso/index.ts'), 'utf8') : '';
    const ruim = [app && /open-meteo|forecast/i.test(app) && 'ar/index.html usa previsão', app && !app.includes("sb.rpc('ar_fora'") && 'ar/index.html não lê ar_fora',
      fn && /open-meteo/i.test(fn) && 'ar-aviso usa previsão', fn && !fn.includes('metar') && 'ar-aviso não busca o METAR'].filter(Boolean);
    if (!ruim.length) console.log('ok   ar: lá fora é temperatura medida (não previsão)');
    else { erros++; console.log(`ERRO ar: ${ruim.join('; ')}`); }
  }
  // Cachorros do Nossa casinha (15/11/2026): módulos em ar/caes (ES module), regras dos avisos iguais na página e na função.
  {
    const dir = join(raiz, 'ar/caes');
    if (existsSync(dir)) {
      for (const f of readdirSync(dir).filter((n) => n.endsWith('.js'))) {
        const arq = join(temp, 'caes-' + f.replace(/\.js$/, '.mjs'));
        writeFileSync(arq, readFileSync(join(dir, f), 'utf8'));
        checarJs('ar/caes/' + f, arq);
      }
      const a = readFileSync(join(dir, 'logica.js'), 'utf8').replace(/\r\n/g, '\n'), fn = join(raiz, 'supabase/functions/ar-caes/logica.js');
      const b = existsSync(fn) ? readFileSync(fn, 'utf8').replace(/\r\n/g, '\n') : null;
      const app = readFileSync(join(raiz, 'ar/index.html'), 'utf8');
      const ruim = [a !== b && 'logica.js diferente entre ar/caes e supabase/functions/ar-caes',
        !app.includes('caes/iniciar.js') && 'ar/index.html não carrega caes/iniciar.js', !app.includes('id="bCaesAv"') && 'ar/index.html sem os botões dos cachorros em Ajustes'].filter(Boolean);
      if (!ruim.length) console.log('ok   ar: cachorros ligados no app e regras dos avisos iguais na função');
      else { erros++; console.log('ERRO ar: ' + ruim.join('; ')); }
    }
  }
  if (existsSync(join(raiz, 'ar/manifest.json'))) {
    try { JSON.parse(readFileSync(join(raiz, 'ar/manifest.json'), 'utf8')); console.log('ok   ar/manifest.json'); }
    catch (e) { erros++; console.log(`ERRO ar/manifest.json: ${e.message}`); }
  }
  // Bug de 23/11/2026: sem 'box'/'boxIp' em MOMENTO, toda tecla da TV Box deixava o app 60 s esperando um estado
  // que nunca vem e depois dizia "A placa não respondeu" (mesmo funcionando). E o dono pediu para esconder
  // "Horários programados" e "Ajustes do controle".
  {
    const app = existsSync(join(raiz, 'ar/index.html')) ? readFileSync(join(raiz, 'ar/index.html'), 'utf8') : '';
    const mom = (app.match(/const MOMENTO=\[([^\]]*)\]/) || [])[1] || '';
    const ruim = [!/'box'/.test(mom) && "MOMENTO sem 'box'", !/'boxIp'/.test(mom) && "MOMENTO sem 'boxIp'",
      !/<details id="hor" hidden>/.test(app) && 'Horários programados visível', /<details id="aj" hidden>/.test(app) && 'Ajustes do controle escondido (o dono pediu de volta em 23/11/2026)'].filter(Boolean);
    if (!ruim.length) console.log('ok   ar: comandos da TV Box não travam o app; Horários escondido e Ajustes visível');
    else { erros++; console.log('ERRO ar: ' + ruim.join('; ')); }
  }
  const casa = join(raiz, 'ar/firmware/gree-esp32/web.h'), fora = join(raiz, 'ar/index.html');
  if (existsSync(casa) && existsSync(fora)) {
    const a = readFileSync(casa, 'utf8').replace(/\r\n/g, '\n'), b = readFileSync(fora, 'utf8').replace(/\r\n/g, '\n');
    const bloco = (t, m) => { const i = t.indexOf(m); return i < 0 ? null : t.slice(i, t.indexOf('})();', i)); };
    for (const m of ['// Horários programados', '// Sensor do quarto', '// Aparelho (controle universal)', '// Atualização sem fio', '// TV AOC', '// TV Box']) {
      const x = bloco(a, m), y = bloco(b, m);
      if (x && x === y) console.log(`ok   ar: bloco "${m.slice(3)}" igual no app de casa e no de fora`);
      else { erros++; console.log(`ERRO ar: bloco "${m.slice(3)}" diferente entre ar/firmware/gree-esp32/web.h e ar/index.html`); }
    }
    // Botões da TV: os da tela (const N, mais n0..n9) têm que ser exatamente os da tabela TECLAS_TV da placa.
    const ino = readFileSync(join(raiz, 'ar/firmware/gree-esp32/gree-esp32.ino'), 'utf8');
    const tab = ino.slice(ino.indexOf('TECLAS_TV[] = {'), ino.indexOf('};', ino.indexOf('TECLAS_TV[] = {')));
    const naPlaca = [...tab.matchAll(/\{"(\w+)", \d+\}/g)].map(m => m[1]).sort();
    const nObj = (bloco(b, '// TV AOC') || '').match(/const N=\{([^}]*)\}/);
    const naTela = [...(nObj ? nObj[1] : '').matchAll(/(\w+):'/g)].map(m => m[1]).concat([...Array(10)].map((_, i) => 'n' + i)).sort();
    if (naPlaca.length && JSON.stringify(naPlaca) === JSON.stringify(naTela)) console.log(`ok   ar: ${naPlaca.length} botões da TV iguais na tela e na placa`);
    else { erros++; console.log(`ERRO ar: botões da TV diferentes. Placa: ${naPlaca.join(',')} | Tela: ${naTela.join(',')}`); }
    // TV Sony (versão 18): todo botão da tabela TECLAS_SONY tem que existir em TECLAS_TV (senão a placa nunca manda).
    const tsy = ino.indexOf('TECLAS_SONY[] = {'), sony = tsy < 0 ? [] : [...ino.slice(tsy, ino.indexOf('};', tsy)).matchAll(/\{"(\w+)", \d+, \d+, \d+\}/g)].map(m => m[1]);
    const semPar = sony.filter(k => !naPlaca.includes(k));
    if (sony.length >= 20 && !semPar.length) console.log(`ok   ar: ${sony.length} botões Sony com par na placa`);
    else { erros++; console.log(`ERRO ar: tabela TECLAS_SONY com problema (${sony.length} botões; sem par: ${semPar.join(',')})`); }
    // Controle universal de TV: tabela gerada do Flipper; cada família tem protocolo conhecido e código de ligar.
    const tvu = join(raiz, 'ar/firmware/gree-esp32/tv_universal.h');
    if (existsSync(tvu)) {
      const fam = [...readFileSync(tvu, 'utf8').matchAll(/^ {2}\{(\d+), 0x([0-9a-f]{4}), \{(-?\d+), /gm)];
      const ruins = fam.filter(m => +m[1] < 1 || +m[1] > 9 || +m[3] < 0);
      if (fam.length >= 50 && !ruins.length && fam[fam.length - 1][2] === 'bd00') console.log(`ok   ar: ${fam.length} famílias de TV no controle universal`);
      else { erros++; console.log(`ERRO ar: tabela tv_universal.h com problema (${fam.length} famílias, ${ruins.length} ruins, AOC no fim: ${fam.length && fam[fam.length - 1][2] === 'bd00'})`); }
    }
  }
}

console.log(erros ? `\n${erros} problema(s) encontrado(s).` : '\nTudo certo.');
process.exit(erros ? 1 : 0);
