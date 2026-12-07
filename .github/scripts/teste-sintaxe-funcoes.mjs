// Confere a sintaxe de todas as funções do Supabase (supabase/functions/*/*.ts e .js) antes de publicar.
// Motivo (07/12/2026): o motora-dono guardado no GitHub tinha 4 parênteses a mais e não carregaria se fosse publicado.
// Node puro: tira os tipos do TypeScript e pede ao Node para conferir o resultado.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { stripTypeScriptTypes } from 'node:module';

process.removeAllListeners('warning'); // stripTypeScriptTypes ainda é "experimental" no Node
const raiz = path.join(import.meta.dirname, '..', '..', 'supabase', 'functions');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sintaxe-'));
const erros = [];
let n = 0;
for (const pasta of fs.readdirSync(raiz)) {
  const dir = path.join(raiz, pasta);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const arq of fs.readdirSync(dir).filter((a) => /\.(ts|js)$/.test(a))) {
    const nome = `${pasta}/${arq}`;
    let codigo = fs.readFileSync(path.join(dir, arq), 'utf8');
    // acento corrompido (UTF-8 lido como Windows-1252): o liso-robo foi publicado assim em 07/12/2026
    const torto = codigo.split('\n').findIndex((l) => /Ã[ -¿]|â€|ðŸ/.test(l));
    if (torto >= 0) { erros.push(`${nome}: acento corrompido na linha ${torto + 1}`); continue; }
    try {
      if (arq.endsWith('.ts')) codigo = stripTypeScriptTypes(codigo);
      const f = path.join(tmp, `${pasta}-${arq}`.replace(/\.ts$/, '.mjs').replace(/\.js$/, '.mjs'));
      fs.writeFileSync(f, codigo);
      execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
      n++;
    } catch (e) {
      erros.push(`${nome}: ${String(e.stderr || e.message).split('\n').find((l) => /Error|esperado|Expected/.test(l)) || String(e.message).slice(0, 200)}`);
    }
  }
}
fs.rmSync(tmp, { recursive: true, force: true });
if (erros.length) { console.error('Funções com erro de sintaxe:\n' + erros.join('\n')); process.exit(1); }
console.log(`teste-sintaxe-funcoes: ok (${n} arquivos)`);
