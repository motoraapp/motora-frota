// Integração com concorrência real: funções motora-asaas e motora-link verdadeiras, SQL verdadeiro num PostgreSQL
// local descartável (várias conexões) e um Asaas simulado. Sem internet, produção, dados ou chaves reais.
import { createRequire, stripTypeScriptTypes } from 'node:module';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
process.removeAllListeners('warning');
const pg = createRequire(import.meta.url)('pg');

// ---------- PostgreSQL descartável ----------
const raizPg = '/usr/lib/postgresql/' + fs.readdirSync('/usr/lib/postgresql').sort((a, b) => b - a)[0] + '/bin/';
const pasta = fs.mkdtempSync(path.join(os.tmpdir(), 'pixpg-'));
const comoPg = (cmd, args) => process.getuid() === 0
  ? execFileSync('runuser', ['-u', 'postgres', '--', raizPg + cmd, ...args], { stdio: 'pipe' })
  : execFileSync(raizPg + cmd, args, { stdio: 'pipe' });
if (process.getuid() === 0) execFileSync('chown', ['postgres', pasta]);
const porta = 20000 + process.pid % 20000;
comoPg('initdb', ['-D', pasta + '/d', '-U', 'postgres', '-A', 'trust', '--encoding=UTF8', '--locale=C.UTF-8']);
execFileSync('sh', ['-c', `${process.getuid() === 0 ? 'runuser -u postgres -- ' : ''}${raizPg}pg_ctl -D ${pasta}/d -o "-p ${porta} -k ${pasta} -c listen_addresses=''" -w start >/dev/null 2>&1`]);
const banco = new pg.Pool({ host: pasta, port: porta, user: 'postgres', max: 30 });
const parar = async () => { await banco.end(); comoPg('pg_ctl', ['-D', pasta + '/d', '-m', 'immediate', 'stop']); fs.rmSync(pasta, { recursive: true, force: true }); };
const sql = n => fs.readFileSync('supabase/' + n + '.sql', 'utf8');
const exec = s => banco.query(s);
const um = async (s, a = []) => Object.values((await banco.query(s, a)).rows[0] ?? { x: null })[0];
const parte = (t, a, b) => t.slice(t.indexOf(a), t.indexOf(b, t.indexOf(a)));

const A = '00000000-0000-0000-0000-00000000000a', B = '00000000-0000-0000-0000-00000000000b', M = '00000000-0000-0000-0000-0000000000ff';
try {
await exec(`create role anon;create role authenticated;create role service_role;create schema net;create schema cron;create table cron.job(jobname text);create function cron.unschedule(text) returns boolean language sql as $$select true$$;
create table vehicles(id uuid primary key,model text,plate text,rent_amount numeric);
create table profiles(id uuid primary key,role text default 'driver',name text,cpf text,phone text,phone2 text,vehicle_id uuid,deleted_at timestamptz,created_at timestamptz default now(),
 asaas_auto_charge_enabled boolean default false,payment_status text default 'Em dia',payment_day_of_week int2,pix_extra jsonb,pix_next jsonb,pix_sent_at timestamptz,pix_due_at timestamptz,
 pix_period_start date,pix_period_end date,late_checked_due timestamptz,pix_code text,pix_amount numeric,pix_qr_path text,pix_link text,pix_description text);
create table pix_history(id uuid primary key default gen_random_uuid(),driver_id uuid,vehicle_id uuid,amount numeric,description text,sent_at timestamptz,due_at timestamptz,
 paid_at timestamptz,created_at timestamptz default now(),receipt_id uuid);
create table receipts(id uuid primary key default gen_random_uuid(),driver_id uuid,file_name text,file_path text,ai_status text,ai_checked_at timestamptz,confirmed_at timestamptz,
 created_at timestamptz default clock_timestamp(),rejected_at timestamptz,reject_reason text,ai_result jsonb);
create table app_settings(key text primary key,value jsonb);create table app_secrets(key text primary key,value text);
create table whatsapp_queue(id uuid default gen_random_uuid(),driver_id uuid,title text,body text,message text,created_at timestamptz default now(),status text default 'pendente');
create table eventos(id bigserial,url text,payload jsonb);create table net._http_response(id bigint,status_code int);
create function net.http_post(url text,headers jsonb,body jsonb,timeout_milliseconds int) returns bigint language sql as $$insert into public.eventos(url,payload) values($1,$3) returning id$$;
create function call_edge(f text,b jsonb) returns void language sql as $$insert into public.eventos(url,payload) values($1,$2)$$;
create function cron.schedule(text,text,text) returns int language sql as $$select 1$$;
create function is_master() returns boolean language sql as $$select true$$;
create function next_due(timestamptz,int) returns timestamptz language sql stable as $$select now()+interval '2 days'$$;
create function trg_reallocate_receipt() returns trigger language plpgsql as $$begin perform public.reallocate_driver_payments(new.driver_id);return new;end $$;
insert into app_secrets values('asaas_key','chave-secreta-falsa'),('asaas_chave_pix','11111111-1111-4111-8111-111111111111'),('asaas_webhook_token','webhook-falso'),('cron_token','cron-falso');
insert into app_settings values('atraso_config','{"vigencia_desde":"2000-01-01"}');`);
const datas = `create function profiles_pix_dates() returns trigger language plpgsql as $$begin
 if current_setting('motora.keep_pix_dates',true)='1' then return new; end if;
 if new.pix_code is not null and (tg_op='INSERT' or new.pix_code is distinct from old.pix_code) then
  new.pix_sent_at:=clock_timestamp(); new.pix_due_at:=case when new.pix_next->>'due' is not null then ((new.pix_next->>'due')::date+time '23:59:59') at time zone 'America/Sao_Paulo' else new.pix_due_at end;
 elsif tg_op='UPDATE' then new.pix_sent_at:=old.pix_sent_at; new.pix_due_at:=old.pix_due_at; end if; new.pix_next:=null; return new; end $$;
create trigger trg_profiles_pix_dates before insert or update on profiles for each row execute function profiles_pix_dates();
create function profiles_after_change() returns trigger language plpgsql as $$begin
 if new.role='driver' and new.pix_sent_at is not null and (tg_op='INSERT' or new.pix_sent_at is distinct from old.pix_sent_at) then
  insert into pix_history(driver_id,vehicle_id,sent_at,due_at,amount,description) values(new.id,new.vehicle_id,new.pix_sent_at,new.pix_due_at,new.pix_amount,new.pix_description); end if; return new; end $$;
create trigger trg_profiles_after_change after insert or update on profiles for each row execute function profiles_after_change();
create trigger trg_receipt_reallocate after update of confirmed_at,rejected_at,ai_status,ai_result on receipts for each row execute function trg_reallocate_receipt();
create trigger trg_pix_reallocate after insert on pix_history for each row execute function trg_reallocate_receipt();`;
const dia = sql('2026-11-25-mudar-dia-pagamento'), enc = sql('2026-11-25-tirar-encargos');
await exec(parte(dia, 'create or replace function public.asaas_set_partial_qr', 'create or replace function public.master_mudar_dia'));
await exec('create function public.pix_volta_qr_semana(p_driver uuid) returns jsonb language sql as $$select null::jsonb$$');
await exec(sql('2026-12-16-auditoria-financeiro'));
await exec(datas + parte(sql('2026-12-16-pix-restante'), 'create table if not exists public.pix_restante_em_andamento', '-- pg_net só envia')
  + parte(sql('2026-12-16-pix-restante'), 'create or replace function public.validar_transacao_confirmada', 'create or replace function public.pix_ao_confirmar_recibo')
  + 'create trigger pix_ao_confirmar_recibo after insert or update on receipts for each row execute function pix_ao_confirmar_recibo();');
await exec(sql('2026-12-25-link-parcial') + sql('2026-12-25-link-parcial-ativar'));
await exec(sql('2026-12-25-seguranca-qrs') + sql('2026-12-25-seguranca-qrs-ativar'));
await exec(sql('2026-12-25-teste-pix-isolado'));
await exec(sql('2026-12-30-atraso-na-emissao'));

// ---------- cliente do banco com o mesmo formato do supabase-js ----------
function cliente() {
  const id = s => { assert.match(s, /^[a-z_]+$/); return '"' + s + '"'; };
  class Consulta {
    constructor(t) { this.t = t; this.w = []; this.a = []; this.modo = 'select'; this.fim = ''; }
    p(v) { this.a.push(v); return '$' + this.a.length; }
    f(c, op, v) { this.w.push(`${id(c)} ${op} ${this.p(v)}`); return this; }
    select(c = '*', o = {}) { this.cols = c; this.o = o; if (this.modo !== 'select') this.volta = true; return this; }
    eq(c, v) { return this.f(c, '=', v); } gte(c, v) { return this.f(c, '>=', v); } lt(c, v) { return this.f(c, '<', v); }
    contains(c, v) { return this.f(c, '@>', JSON.stringify(v)); }
    not(c) { this.w.push(id(c) + ' is not null'); return this; } is(c) { this.w.push(id(c) + ' is null'); return this; }
    in(c, v) { this.w.push(`${id(c)}::text=any(${this.p(v.map(String))})`); return this; }
    order(c) { this.fim += ' order by ' + id(c); return this; } limit(n) { this.fim += ' limit ' + Number(n); return this; }
    insert(v) { this.modo = 'insert'; this.v = v; return this; } update(v) { this.modo = 'update'; this.v = v; return this; }
    delete() { this.modo = 'delete'; return this; } single() { this.s = 1; return this; } maybeSingle() { this.s = 2; return this; }
    async roda() {
      if (falhaBanco && this.t === falhaBanco) return { data: null, error: { code: 'XX000', message: 'segredo-interno' } };
      const w = () => this.w.length ? ' where ' + this.w.join(' and ') : '';
      try {
        let q;
        const val = v => this.p(v !== null && typeof v === 'object' ? JSON.stringify(v) : v);
        if (this.modo === 'insert') { const k = Object.keys(this.v); q = `insert into ${id(this.t)}(${k.map(id)}) values(${k.map(x => val(this.v[x]))})`; }
        else if (this.modo === 'update') q = `update ${id(this.t)} set ${Object.keys(this.v).map(k => id(k) + '=' + val(this.v[k])).join(',')}` + w();
        else if (this.modo === 'delete') q = `delete from ${id(this.t)}` + w();
        else q = this.o.count ? `select count(*)::int n from ${id(this.t)}` + w() : `select to_jsonb(x) j from (select ${this.cols} from ${id(this.t)}${w()}${this.fim}) x`;
        const r = await banco.query(q, this.a);
        if (this.o?.count) return { count: r.rows[0].n, error: null };
        const linhas = r.rows.map(x => x.j);
        if (this.s === 1 && linhas.length !== 1) return { data: null, error: { code: 'PGRST116' } };
        return { data: this.s ? linhas[0] ?? null : linhas, error: null };
      } catch (e) { return { data: null, error: { code: e.code, message: e.message } }; }
    }
    then(a, b) { return this.roda().then(a, b); }
  }
  return {
    from: t => new Consulta(t),
    rpc: async (n, p) => {
      if (falhaBanco === n) return { data: null, error: { message: 'segredo-interno' } };
      const c = await banco.connect();
      try {
        const k = Object.keys(p), def = (await c.query('select proretset s,prorettype::regtype::text t from pg_proc where proname=$1', [n])).rows[0];
        const arg = v => v !== null && typeof v === 'object' && !Array.isArray(v) || n === 'registrar_pix_asaas' && Array.isArray(v) ? JSON.stringify(v) : v;
        const r = await c.query(`select to_jsonb(x) j from public.${id(n)}(${k.map((x, i) => `${id(x)}=>$${i + 1}`)}) x`, k.map(x => arg(p[x])));
        return { data: def.s ? r.rows.map(x => x.j) : r.rows[0]?.j ?? null, error: null };
      } catch (e) { return { data: null, error: { message: e.message } }; } finally { c.release(); }
    },
    storage: { from: () => ({ upload: async () => ({ error: null }) }) },
    auth: { getUser: async t => ({ data: { user: { a: { id: A }, b: { id: B }, m: { id: M } }[t] } }) },
  };
}

// ---------- Asaas simulado ----------
const asaas = { qrs: new Map(), pagos: new Map(), chamadas: [], falhar: null, demora: 5, aoApagar: null };
let falhaBanco = null, nQr = 0, nPg = 0;
const crc = s => { let c = 0xffff; for (const b of Buffer.from(s)) { c ^= b << 8; for (let j = 0; j < 8; j++) c = c & 0x8000 ? (c << 1 ^ 0x1021) & 0xffff : c << 1 & 0xffff; } return c.toString(16).toUpperCase().padStart(4, '0'); };
const tag = (t, v) => t + String(v.length).padStart(2, '0') + v;
const brcode = (valor, id) => { const s = tag('00', '01') + tag('26', tag('00', 'br.gov.bcb.pix') + tag('01', '11111111-1111-4111-8111-111111111111')) + tag('53', '986') + tag('54', valor.toFixed(2)) + tag('62', tag('05', id)) + '6304'; return s + crc(s); };
const pagar = (qr, status = 'RECEIVED', extra = {}) => { const p = { id: 'pay_' + ++nPg, status, billingType: 'PIX', value: asaas.qrs.get(qr).value, pixQrCodeId: qr, paymentDate: '2026-12-25', customer: 'cus_1', ...extra }; asaas.pagos.set(p.id, p); return p; };
const avisos = [];
async function rede(url, op = {}) {
  url = new URL(url);
  const corpo = op.body ? JSON.parse(op.body) : null, h = op.headers || {};
  if (url.host === 'base.local') {
    if (url.pathname.endsWith('/motora-push')) {
      avisos.push(corpo);
      if (corpo.receipt_id && /Recibo|confirmado/i.test(corpo.title)) await banco.query('insert into whatsapp_queue(driver_id,title,recibo_id) values($1,$2,$3) on conflict do nothing', [corpo.driver_id, corpo.title, corpo.receipt_id]);
      return Response.json({});
    }
    if (url.pathname.endsWith('/motora-asaas')) return servidorAsaas(new Request(url, op));
  }
  assert.equal(url.host, 'api.asaas.com'); assert.equal(h.access_token, 'chave-secreta-falsa');
  const m = op.method, c = url.pathname.replace('/v3', '') + url.search;
  asaas.chamadas.push(m + ' ' + c);
  await new Promise(r => setTimeout(r, asaas.demora));
  if (asaas.falhar?.(m, c)) throw new TypeError('rede caiu chave-secreta-falsa');
  if (m === 'POST' && c === '/pix/qrCodes/static') {
    assert.equal(corpo.allowsMultiplePayments, false);
    const id = 'qr' + ++nQr; asaas.qrs.set(id, { ...corpo, id, vivo: true });
    return Response.json({ id, payload: brcode(corpo.value, id), encodedImage: 'AAAA' });
  }
  if (m === 'DELETE') { const q = asaas.qrs.get(c.split('/').at(-1)); asaas.aoApagar?.(q); if (!q?.vivo) return Response.json({}, { status: 404 }); q.vivo = false; return Response.json({ deleted: true }); }
  if (c.startsWith('/payments?')) return Response.json({ data: asaas.ignoraFiltro ? [...asaas.pagos.values()] : [...asaas.pagos.values()].filter(p => p.pixQrCodeId === url.searchParams.get('pixQrCodeId')) });
  if (c.startsWith('/payments/')) { const p = asaas.pagos.get(c.split('/').at(-1)); return p ? Response.json(p) : Response.json({}, { status: 404 }); }
  if (c.startsWith('/customers/')) return Response.json({ cpfCnpj: '11122233344', name: 'Pagador' });
  throw Error('rota ' + m + c);
}
const logs = [], registro = { log: (...a) => logs.push(a), warn: (...a) => logs.push(a), error: (...a) => logs.push(a) };
function carregar(nome, comuns) {
  let atender;
  const fonte = [...comuns.map(n => `supabase/functions/_shared/${n}.ts`), `supabase/functions/${nome}/index.ts`].map(f => fs.readFileSync(f, 'utf8')).join('\n')
    .replace(/^import .*$/gm, '').replace(/^export /gm, '').replaceAll('type Extra = Record<string, any>;', '');
  const Deno = { env: { get: k => ({ SUPABASE_URL: 'https://base.local', SUPABASE_SERVICE_ROLE_KEY: 'x' })[k] }, serve: f => { atender = f; } };
  // uma função por arquivo: r2 e Extra se repetem entre os módulos compartilhados
  Function('Deno', 'createClient', 'fetch', 'console', 'decodeBase64', stripTypeScriptTypes(fonte.replace('const r2 = (v: number) => Math.round(v * 100) / 100;', '')))(Deno, cliente, rede, registro, () => new Uint8Array());
  return req => atender(req);
}
const servidorAsaas = carregar('motora-asaas', ['origens', 'saldo', 'pix', 'qr']);
const servidorLink = carregar('motora-link', ['origens', 'pix']);
const post = (serv, corpo, headers = {}) => serv(new Request('https://x.local', { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(corpo) }));
const acao = async (corpo, headers = { 'x-cron-token': 'cron-falso' }) => (await post(servidorAsaas, corpo, headers)).json();
const app = (valor, quem = 'a') => acao({ acao: 'pix_parcial', valor }, { authorization: 'Bearer ' + quem });
const webhook = p => post(servidorAsaas, { event: 'PAYMENT_RECEIVED', payment: p }, { 'asaas-access-token': 'webhook-falso' });
let chaveLink = '';
const link = async (centavos = null, chave = chaveLink) => { const r = await post(servidorLink, { link: chave, centavos }, { origin: 'https://motoraapp.github.io' }); const t = await r.text(); return { status: r.status, texto: t, ...JSON.parse(t) }; };
const perfil = async (id = A) => (await banco.query('select to_jsonb(p) j from profiles p where id=$1', [id])).rows[0].j;
const saldo = async (id = A) => Number(await um('select coalesce(sum(restante),0) from motora_rateio($1)', [id]));
const vivos = () => [...asaas.qrs.values()].filter(q => q.vivo && ![...asaas.pagos.values()].some(p => p.pixQrCodeId === q.id)).map(q => q.id);
const livreParaGerar = () => exec("update motora_links_parciais set reservado_em=now()-interval '31 seconds',falhou_em=now()-interval '11 seconds'");
const eventosAsaas = async () => { for (const e of (await banco.query("delete from eventos where url like '%motora-asaas%' returning payload")).rows) await acao(e.payload); };

async function cenario(venc = "now()+interval '1 day'", extra = '{}') {
  await exec('truncate profiles,pix_history,receipts,whatsapp_queue,motora_links_parciais,motora_pix_qrs,pix_restante_em_andamento,eventos,pix_envios,vehicles cascade');
  asaas.qrs.clear(); asaas.pagos.clear(); asaas.chamadas.length = 0; avisos.length = 0; asaas.falhar = asaas.aoApagar = falhaBanco = null; asaas.ignoraFiltro = false; asaas.demora = 5;
  const q = 'qr' + ++nQr, codigo = brcode(1500, q); asaas.qrs.set(q, { id: q, value: 1500, vivo: true });
  await exec(`insert into vehicles values('${A}','Modelo','ABC1D23',1500);
    insert into profiles(id,role,name) values('${M}','master','Dono');
    insert into profiles(id,name,cpf,phone,vehicle_id,asaas_auto_charge_enabled,pix_extra,pix_amount,pix_due_at,pix_code,payment_day_of_week,pix_description)
      values('${A}','Ana Exemplo Sobrenome','99988877766','62900000000','${A}',true,'{"asaas":{"qr":"${q}","qrs":["${q}"]},"caucao":{"forma":"paga","valor":10}}'::jsonb||'${extra}'::jsonb,1500,${venc},'${codigo}',extract(dow from now())::int,'Aluguel');
    insert into profiles(id,name,cpf) values('${B}','Bruno','11122233344');`);
  await um("select motora_qr_registrar($1,$2,1500,'semana',$3)", [q, A, codigo]); await exec('update motora_pix_qrs set estado=\'ativo\'');
  await banco.query("insert into whatsapp_queue(driver_id,title,message) values($1,'Novo Pix disponível',$2)", [A, 'Pix ' + codigo]);
  await exec("update whatsapp_queue set status='enviada'");
  chaveLink = (await um("select message from whatsapp_queue where title='Pagamento parcial'"))?.match(/pagar\/#([0-9a-f]{64})/)[1] ?? '';
  return q;
}
let n = 0, ruins = 0;
async function teste(nome, f) { try { await f(); n++; console.log('ok', nome); } catch (e) { ruins++; console.error('FALHOU', nome, process.env.DETALHE ? e : e.message + '\n' + e.stack.split('\n').find(l => /at .*teste-seguranca/.test(l))); } }
const conta = t => um(`select count(*)::int from ${t} where driver_id='${A}'`);

await teste('link: parcial cancela o Pix da semana e não cria dívida', async () => {
  const semana = await cenario(); assert(chaveLink);
  const r = await link(50000);
  assert.equal(r.status, 200, r.texto); assert.equal(r.centavos, 50000); assert.equal(asaas.qrs.get(semana).vivo, false);
  assert.equal(vivos().length, 1); assert.equal(await saldo(), 1500); assert.equal(await conta('pix_history'), 1); assert.equal(await conta('receipts'), 0);
  const p = await perfil(); assert.equal(p.pix_code, r.codigo); assert.deepEqual(p.pix_extra.caucao, { forma: 'paga', valor: 10 });
});
await teste('seis canais ao mesmo tempo: um único código pagável, o que está na tela', async () => {
  for (let i = 0; i < 4; i++) {
    await cenario(); asaas.demora = 15;
    await Promise.all([link(50000), app(300), app(700), app(1500), link(60000), acao({ acao: 'pix_restante', driver_id: A, recibo: 'reaberto' })]);
    await exec('update motora_pix_qrs set proxima=now()'); await acao({ acao: 'conferir_qrs' });
    const p = await perfil(); assert.deepEqual(vivos(), [p.pix_extra.asaas.qr]); assert.equal(await saldo(), 1500); assert.equal(await conta('pix_history'), 1);
    assert.equal(await um('select count(*)::int from pix_restante_em_andamento'), 0);
  }
});
await teste('toque duplo devolve o mesmo código', async () => {
  await cenario(); const [a, b] = await Promise.all([app(400), app(400)]);
  assert(a.ok && b.ok); assert.equal(a.payload, b.payload); assert.equal(asaas.chamadas.filter(c => c.startsWith('POST')).length, 1);
});
await teste('oito webhooks iguais e simultâneos: um lançamento e um recibo', async () => {
  await cenario(); await link(50000); const p = pagar((await perfil()).pix_extra.asaas.qr);
  const rs = await Promise.all(Array.from({ length: 8 }, () => webhook(p))); assert(rs.every(r => r.status === 200));
  assert.equal(await conta('receipts'), 1); assert.equal(await saldo(), 1000);
  assert.equal(avisos.filter(a => a.type === 'driver_alert').length, 1);
  const d = await perfil(); assert.equal(d.pix_amount, 1000); assert.deepEqual(vivos(), [d.pix_extra.asaas.qr]); assert.equal(await conta('pix_history'), 1);
});
await teste('parcial, restante pelo link e quitação encerram o link e os códigos', async () => {
  await cenario(); await link(50000); await webhook(pagar((await perfil()).pix_extra.asaas.qr));
  const r = await link(); assert.equal(r.saldo, 100000); assert.equal(r.centavos, 100000); assert(r.codigo);
  await livreParaGerar(); assert.equal((await link(20000)).erro, 'autorizacao');
  await webhook(pagar((await perfil()).pix_extra.asaas.qr));
  assert.equal(await saldo(), 0); assert.equal((await perfil()).payment_status, 'Em dia');
  assert.equal((await link()).status, 410); assert.equal((await link(10000)).status, 410); assert.deepEqual(vivos(), []);
  assert.equal(await conta('pix_history'), 1);
});
await teste('código antigo pago antes do aviso chegar: não gera outro e registra', async () => {
  const semana = await cenario(); pagar(semana);
  const r = await link(50000); assert.notEqual(r.status, 200); assert.equal(await saldo(), 0); assert.equal(asaas.chamadas.filter(c => c.startsWith('POST')).length, 0);
  assert.equal(await conta('receipts'), 1);
});
await teste('pagamento em processamento bloqueia a troca e não perde tentativa', async () => {
  const semana = await cenario(); const p = pagar(semana, 'AWAITING_RISK_ANALYSIS');
  assert.equal((await link(50000)).erro, 'processando'); assert.match((await app(300)).error, /processamento/);
  assert.equal(await um('select tentativas from motora_links_parciais'), 0); assert.equal(await conta('receipts'), 0); assert.equal(await saldo(), 1500);
  p.status = 'RECEIVED'; await webhook(p); assert.equal(await saldo(), 0);
});
await teste('Pix cai entre a conferência e o cancelamento: registrado, com alerta', async () => {
  const semana = await cenario(); asaas.aoApagar = q => { if (q.id === semana) { asaas.aoApagar = null; pagar(semana); } };
  await link(50000); assert.equal(await conta('receipts'), 1); assert.equal(await saldo(), 0); assert.deepEqual(vivos(), []);
  await webhook([...asaas.pagos.values()][0]); assert.equal(await conta('receipts'), 1);
  assert(avisos.some(a => a.type === 'master_alert' && /pagou/.test(a.title)));
});
await teste('pagou dois códigos: nenhum centavo some, sobra vira crédito e o dono é avisado', async () => {
  const semana = await cenario(); await link(50000); const novo = (await perfil()).pix_extra.asaas.qr;
  await Promise.all([webhook(pagar(novo)), webhook(pagar(semana))]);
  assert.equal(await conta('receipts'), 2); assert.equal(Number(await um("select sum((ai_result->>'valor')::numeric) from receipts")), 2000); assert.equal(await saldo(), 0);
  assert(avisos.some(a => /substituído/.test(a.body))); assert.equal(await conta('pix_history'), 1);
});
await teste('pagamento de código com mais de 12 trocas ainda acha o motorista', async () => {
  const semana = await cenario(); for (let i = 0; i < 14; i++) assert((await app(100 + i)).ok);
  assert(!(await perfil()).pix_extra.asaas.qrs.includes(semana)); await webhook(pagar(semana));
  assert.equal(await conta('receipts'), 1); assert.equal(await um(`select count(*)::int from receipts where driver_id='${B}'`), 0);
});
await teste('falha do Asaas não gasta as 6 tentativas; sucesso gasta; limite permanece', async () => {
  await cenario(); asaas.falhar = m => m === 'POST';
  for (let i = 0; i < 8; i++) { assert.equal((await link(50000)).status, 503); assert.equal((await link(50000)).erro, 'aguarde'); await livreParaGerar(); }
  assert.equal(await um('select tentativas from motora_links_parciais'), 0); asaas.falhar = null;
  for (let i = 0; i < 6; i++) { assert.equal((await link(50000 + i * 100)).status, 200); assert.equal((await link(90000)).erro, i < 5 ? 'aguarde' : 'limite'); await livreParaGerar(); }
  const r = await link(90000); assert.equal(r.erro, 'limite'); assert.equal(r.status, 429); assert.equal(vivos().length, 1);
  await cenario(); asaas.falhar = m => m === 'POST';
  for (let i = 0; i < 10; i++) { await livreParaGerar(); assert.equal((await link(50000)).status, 503); }
  await livreParaGerar(); assert((await link(50000)).segundos > 3000);
  await exec("update motora_links_parciais set falhou_em=now()-interval '61 minutes'"); asaas.falhar = null; assert.equal((await link(50000)).status, 200);
});
await teste('reserva abandonada é devolvida', async () => {
  await cenario(); const hash = await um("select encode(hash,'hex') from motora_links_parciais");
  assert((await um('select motora_link_operar($1,50000)', [hash])).reserva); assert.equal((await link(50000)).erro, 'aguarde');
  await exec("update motora_links_parciais set reservado_em=now()-interval '91 seconds'"); await link(50000); await livreParaGerar();
  assert.equal((await link(50000)).status, 200); assert.equal(await um('select tentativas from motora_links_parciais'), 1);
});
await teste('cancelamento que falha fica na fila e é refeito', async () => {
  const semana = await cenario(); asaas.falhar = m => m === 'DELETE'; assert.equal((await link(50000)).status, 200);
  assert.equal(await um('select estado from motora_pix_qrs where qr=$1', [semana]), 'cancelar'); asaas.falhar = null;
  await exec('update motora_pix_qrs set proxima=now();delete from eventos;select motora_qr_rotina()'); await eventosAsaas();
  assert.equal(await um('select estado from motora_pix_qrs where qr=$1', [semana]), 'cancelado'); assert.equal(asaas.qrs.get(semana).vivo, false);
  await exec('delete from eventos;select motora_qr_rotina()'); assert.equal(await um('select count(*)::int from eventos'), 0);
});
await teste('pagamento achado no cancelamento sobrevive a falha do banco', async () => {
  const semana = await cenario(); asaas.falhar = m => m === 'DELETE'; await link(50000); asaas.falhar = null; pagar(semana);
  await exec('update motora_pix_qrs set proxima=now()'); falhaBanco = 'registrar_pix_asaas'; await acao({ acao: 'conferir_qrs' }); falhaBanco = null;
  assert.equal(await conta('receipts'), 0); assert.equal(await um('select estado from motora_pix_qrs where qr=$1', [semana]), 'cancelar');
  await exec('update motora_pix_qrs set proxima=now()'); await acao({ acao: 'conferir_qrs' });
  assert.equal(await conta('receipts'), 1); assert.equal(await saldo(), 0); assert.deepEqual(vivos(), []);
});
await teste('webhook com falha de rede ou de banco devolve erro para o Asaas reenviar', async () => {
  await cenario(); await link(50000); const p = pagar((await perfil()).pix_extra.asaas.qr);
  asaas.falhar = (m, c) => c.startsWith('/payments/'); assert.equal((await webhook(p)).status, 500); asaas.falhar = null;
  for (const f of ['motora_pix_qrs', 'registrar_pix_asaas']) { falhaBanco = f; const r = await webhook(p); assert.equal(r.status, 500); assert(!(await r.text()).includes('segredo')); }
  falhaBanco = null; assert.equal(await conta('receipts'), 0); assert.equal((await webhook(p)).status, 200); assert.equal(await saldo(), 1000);
  const x = pagar((await perfil()).pix_extra.asaas.qr, 'RECEIVED', { pixQrCodeId: 'desconhecido' }); asaas.falhar = (m, c) => c.startsWith('/customers');
  assert.equal((await webhook(x)).status, 500);
});
await teste('pagamento registrado mas sem Pix novo: o reenvio completa sem duplicar', async () => {
  await cenario(); await link(50000); const p = pagar((await perfil()).pix_extra.asaas.qr);
  asaas.falhar = m => m === 'POST'; assert.equal((await webhook(p)).status, 200); assert.equal(await saldo(), 1000); assert.deepEqual(vivos(), []); asaas.falhar = null;
  await webhook(p); assert.equal(await conta('receipts'), 1); assert.equal((await perfil()).pix_amount, 1000); assert.equal(vivos().length, 1);
});
await teste('status não confirmado, estorno e aviso forjado não abatem', async () => {
  await cenario(); const q = (await perfil()).pix_extra.asaas.qr;
  for (const s of ['PENDING', 'REFUNDED', 'OVERDUE']) await webhook({ ...pagar(q, s), status: 'RECEIVED' });
  await webhook({ id: 'pay_inexistente', value: 1500, status: 'RECEIVED', pixQrCodeId: q }); await webhook({ id: '../x' });
  assert.equal(await conta('receipts'), 0);
  assert.equal((await post(servidorAsaas, { event: 'PAYMENT_RECEIVED', payment: {} }, { 'asaas-access-token': 'errado' })).status, 403);
  for (const a of ['pix_link', 'conferir_qrs', 'teste_pix', 'cobrar', 'pix_restante']) assert.equal((await post(servidorAsaas, { acao: a }, { authorization: 'Bearer a' })).status, 403);
});
await teste('filtro do Asaas ignorado: pagamento de outra pessoa não entra', async () => {
  await cenario(); asaas.qrs.set('alheio', { id: 'alheio', value: 1500, vivo: true }); pagar('alheio'); asaas.ignoraFiltro = true;
  assert.equal((await link(50000)).status, 200); assert.equal(await conta('receipts'), 0); assert.equal(await saldo(), 1500);
});
await teste('comprovante manual do mesmo Pix não é abatido duas vezes na recuperação', async () => {
  const semana = await cenario(); await exec("update motora_pix_qrs set criado_em=now()-interval '1 hour'"); await app(500); const q = (await perfil()).pix_extra.asaas.qr; pagar(q);
  await banco.query(`insert into receipts(driver_id,confirmed_at,ai_result) values($1,now(),'{"valor":500}')`, [A]); await eventosAsaas();
  assert.equal(await conta('receipts'), 1); assert.equal(await saldo(), 1000); assert(avisos.some(a => /Confira um Pix/.test(a.title))); assert.equal(asaas.qrs.get(semana).vivo, false);
});
await teste('comprovante manual que quita cancela o código do Asaas', async () => {
  await cenario(); await banco.query(`insert into receipts(driver_id,confirmed_at,ai_result) values($1,now(),'{"valor":1500}')`, [A]); await eventosAsaas();
  assert.equal(await saldo(), 0); assert.deepEqual(vivos(), []); assert.equal((await link()).status, 410);
});
await teste('recusar o recibo reabre o saldo com código novo, nunca com o cancelado', async () => {
  await cenario(); await banco.query(`insert into receipts(driver_id,confirmed_at,ai_result) values($1,now(),'{"valor":1500}')`, [A]); await eventosAsaas();
  await exec('update receipts set rejected_at=now()'); await eventosAsaas();
  assert.equal(await saldo(), 1500); assert.deepEqual(vivos(), [(await perfil()).pix_extra.asaas.qr]); assert.equal((await link()).status, 410);
});
await teste('mudança durante a geração descarta o código novo', async () => {
  await cenario(); const chama = app(500); await new Promise(r => setTimeout(r, 1));
  asaas.falhar = (m) => { if (m === 'POST') { asaas.falhar = null; asaas.espera = banco.query("update pix_history set amount=1400"); } return false; };
  const r = await chama; await asaas.espera; assert.equal(r.ok, false); assert.match(r.error, /mudou/); assert.equal((await perfil()).pix_amount, 1500); assert.equal(vivos().length, 1);
});
await teste('link vencido, revogado, malformado ou enorme não opera', async () => {
  for (const s of ["update motora_links_parciais set validade=now()", 'update motora_links_parciais set revogado=true', `update profiles set deleted_at=now() where id='${A}'`]) {
    await cenario(); await exec(s); for (const v of [null, 50000]) assert.equal((await link(v)).status, 410); assert.equal(asaas.chamadas.length, 0);
  }
  assert.equal((await link(100, 'x')).status, 410); assert.equal((await link(100, 'a'.repeat(9000))).status, 410);
  const fora = await post(servidorLink, { link: chaveLink }, { origin: 'https://outro.site' }); assert.equal(fora.status, 403);
});
await teste('prazo vence enquanto o Pix é criado: nada é entregue e o código é cancelado', async () => {
  await cenario(); asaas.falhar = m => { if (m === 'POST') { asaas.falhar = null; asaas.espera = exec('update motora_links_parciais set validade=now()'); } return false; };
  const r = await link(50000); await asaas.espera; assert.equal(r.status, 410); assert.equal((await perfil()).pix_amount, 1500); assert.equal(vivos().length, 1);
});
await teste('primeiro Pix de atraso às 4h de Brasília, inclusive após prorrogação de fim de semana', async () => {
  for (const [venc,dia] of [['2026-12-28','2026-12-29'],['2026-12-26','2026-12-29'],['2026-12-27','2026-12-29']]) {
    assert(await um('select motora_inicio_pix_atraso($1) = $2::timestamptz', [venc+'T23:59:59-03:00',dia+'T04:00:00-03:00']));
  }
});
await teste('sem atraso e sem encargos antes do novo Pix, mesmo com falha do Asaas. Multa única no saldo', async () => {
  await cenario("now()-interval '10 days'");
  const baixa = async valor => banco.query("insert into receipts(driver_id,confirmed_at,ai_result) values($1,now(),$2)", [A,{valor}]);
  const emitir = () => acao({acao:'atualizar_atraso',driver_id:A,automatico:true});
  await exec("select reallocate_driver_payments('"+A+"')");
  assert.equal((await perfil()).payment_status,'Em dia');
  asaas.falhar = m => m === 'POST';
  assert.equal((await emitir()).ok,false);
  assert.equal((await perfil()).payment_status,'Em dia');
  assert.equal(await um("select aguarda_pix_atraso from pix_history"),true);
  asaas.falhar = null;
  await baixa(1000);
  assert.equal(await saldo(),500);
  assert.equal((await perfil()).payment_status,'Em dia');
  assert.equal((await emitir()).ok,true);
  const p = await perfil();
  assert.equal(p.payment_status,'Em atraso');
  assert.equal(p.pix_amount,550.33);
  assert.equal(p.pix_extra.atraso_qr.multa,50);
  assert.equal(p.pix_extra.atraso_qr.juros,0.33);
  assert.equal(await um("select aguarda_pix_atraso from pix_history"),false);
  await emitir();
  assert.equal((await perfil()).pix_extra.asaas.qr,p.pix_extra.asaas.qr);
  await baixa(250);
  assert.equal(await saldo(),300.33);
  await baixa(300.33);
  assert.equal(await saldo(),0);
  assert.equal((await perfil()).payment_status,'Em dia');
  assert.equal(await um('select count(*)::int from pix_history where encargo_de is not null'),1);
});
await teste('quitação antes da emissão não gera multa, juros nem Pix de atraso', async () => {
  await cenario("now()-interval '10 days'");
  await banco.query('insert into receipts(driver_id,confirmed_at,ai_result) values($1,now(),$2)', [A,{valor:1500}]);
  await acao({acao:'atualizar_atraso',driver_id:A,automatico:true});
  assert.equal((await perfil()).payment_status,'Em dia');
  assert.equal(await saldo(),0);
  assert.equal(await conta('pix_history'),1);
  assert.equal(asaas.qrs.size,1);
});
await teste('código do link venceu com saldo aberto: a rotina repõe com multa única e juros simples', async () => {
  await cenario(); await link(50000);
  await exec(`begin;select set_config('motora.keep_pix_dates','1',true);update pix_history set due_at=now()-interval '10 days';update profiles set pix_due_at=now()-interval '10 days' where id='${A}';commit;
    update motora_pix_qrs set expira_em=now()-interval '10 minutes',atualizado_em=now()-interval '10 minutes' where estado='ativo';delete from eventos;select motora_qr_rotina()`); await eventosAsaas();
  const p = await perfil(); assert.equal(p.pix_amount, 1651); assert.equal(p.pix_extra.atraso_qr.multa, 150); assert.equal(p.pix_extra.atraso_qr.juros, 1); assert.equal(p.pix_extra.parcial, undefined);
  assert.deepEqual(vivos(), [p.pix_extra.asaas.qr]); assert.equal(await conta('pix_history'), 1);
  assert((await app(1000)).ok); await webhook(pagar((await perfil()).pix_extra.asaas.qr));
  assert.equal(await um("select count(*)::int from pix_history where encargo_de is not null"), 1); assert.equal(Number(await um('select multa_fixa from pix_history where encargo_de is not null')), 150);
  assert.equal(await saldo(), 651); assert.equal((await perfil()).pix_amount, 651);
});
await teste('tirar encargos não devolve à tela um código já cancelado', async () => {
  await cenario("now()-interval '10 days'"); assert.equal((await acao({ acao: 'atualizar_atraso', driver_id: A })).ok, true); assert.equal((await perfil()).pix_amount, 1651);
  await exec(`delete from eventos;select master_tirar_encargos('${A}')`); assert.equal((await perfil()).pix_code, null); await eventosAsaas();
  const p = await perfil(); assert.equal(p.pix_amount, 1500); assert.deepEqual(vivos(), [p.pix_extra.asaas.qr]); assert.equal(await saldo(), 1500);
});
await teste('cobrança da semana nova preserva o código da dívida anterior e troca o quitado', async () => {
  for (const devendo of [true, false]) {
    const velho = await cenario("now()-interval '7 days'"); if (!devendo) await banco.query(`insert into receipts(driver_id,confirmed_at,created_at,ai_result) values($1,now(),now()-interval '8 days','{"valor":1500}')`, [A]);
    await exec("delete from eventos;update app_settings set value='{\"ativo\":false}'"); await acao({ acao: 'cobrar' }); await exec("update app_settings set value='{\"vigencia_desde\":\"2000-01-01\"}'");
    assert.equal(await conta('pix_history'), 2); assert.equal(asaas.qrs.get(velho).vivo, devendo); assert(vivos().includes((await perfil()).pix_extra.asaas.qr));
    await acao({ acao: 'cobrar' }); assert.equal(await conta('pix_history'), 2);
  }
});
await teste('dono troca ou exclui o Pix: o QR que saiu da tela é cancelado', async () => {
  const q = await cenario(); await exec(`select master_delete_pix('${A}')`); await acao({ acao: 'conferir_qrs' }); assert.equal(asaas.qrs.get(q).vivo, false);
});
await teste('autorização do dono: uma vez, com o saldo do pedido', async () => {
  await cenario(); await app(500); await webhook(pagar((await perfil()).pix_extra.asaas.qr)); assert.equal((await app(200)).pendente, true);
  const m = { authorization: 'Bearer m' }; const rs = await Promise.all([1, 2].map(() => acao({ acao: 'autorizar_parcial', driver_id: A, aprovar: true }, m)));
  assert.equal(rs.filter(r => r.ok).length, 1); assert.equal((await perfil()).pix_amount, 200); assert.equal(vivos().length, 1); assert.equal(await saldo(), 1000);
  assert.equal((await post(servidorAsaas, { acao: 'autorizar_parcial', driver_id: A }, { authorization: 'Bearer a' })).status, 403);
});
await teste('Pix de R$ 1,00 isolado: abate só no esquema de teste, mesmo com CPF de motorista', async () => {
  await cenario(); const t = await acao({ acao: 'teste_pix' }); assert(t.ok && t.confere); assert.equal(asaas.qrs.get(t.qr).value, 1);
  const p = pagar(t.qr); await Promise.all([webhook(p), webhook(p), webhook(p)]);
  assert.equal(await um('select count(*)::int from motora_teste.receipts'), 1); assert.equal(Number(await um(`select sum(restante) from motora_teste.motora_rateio('00000000-0000-4000-8000-000000000001')`)), 1);
  assert.equal(await um('select count(*)::int from receipts'), 0); assert.equal(await saldo(), 1500); assert.equal(avisos.length, 0); assert.equal(await um('select count(*)::int from motora_teste.pix_history'), 1);
  await exec(sql('2026-12-25-teste-pix-isolado-remover')); assert.equal((await webhook(p)).status, 200); assert.equal(await um('select count(*)::int from receipts'), 0);
});
await teste('nada sensível em respostas, logs ou permissões; chave do link some da fila', async () => {
  await cenario(); const r = await link(50000); assert(!/Sobrenome|62900|99988877766|ABC1|0000000000/.test(r.texto.replace(r.codigo, '')), r.texto);
  assert(!/chave-secreta|cron-falso|webhook-falso|segredo|pay_|Ana|[0-9a-f]{64}/.test(JSON.stringify(logs)));
  await exec("update whatsapp_queue set created_at=now()-interval '7 hours';select motora_qr_rotina()"); assert.equal(await um("select count(*)::int from whatsapp_queue where message like '%/pagar/#%'"), 0);
  assert.equal(await um(`select count(*)::int from pg_proc p where pronamespace='public'::regnamespace and proname ~ '^motora_(qr|link|teste)' and prorettype<>'trigger'::regtype and (has_function_privilege('anon',p.oid,'execute') or has_function_privilege('authenticated',p.oid,'execute'))`), 0);
  assert.equal(await um("select has_table_privilege('authenticated','motora_pix_qrs','select') or has_table_privilege('anon','motora_pix_qrs','select')"), false);
});
await teste('volta atrás: SQL anterior reaplicado sem tocar nos dados', async () => {
  await cenario(); const antes = await um('select md5(string_agg(to_jsonb(h)::text,$1)) from pix_history h', ['']);
  await exec(sql('2026-12-25-seguranca-qrs-voltar'));
  assert.equal(await um('select md5(string_agg(to_jsonb(h)::text,$1)) from pix_history h', ['']), antes);
  assert.equal((await um("select motora_link_operar(encode(hash,'hex')) from motora_links_parciais")).saldo, 150000);
  assert.equal(await um("select count(*)::int from pg_trigger where tgname='motora_qr_fora_da_tela'"), 0);
});
assert.equal(ruins, 0, 'cenários com falha');
console.log(`ok: ${n} cenários de segurança do Pix`);
} finally { await parar(); }
