// Ponte da aba "Música" do Nossa casinha (01/12/2026): o celular não consegue falar direto com o catálogo
// de músicas (JioSaavn API) nem sempre com o Radio Browser (o navegador bloqueia ou o servidor recusa).
// Esta função busca no servidor e devolve ao app. Só aceita os caminhos que a aba usa (não é uma ponte aberta).
// Sem login (verify_jwt: false); só responde ao endereço do app.
const SAAVN = ['https://melotune.harshbits.com/api', 'https://jio-saavn-api-sigma.vercel.app/api', 'https://saavn.sumit.co/api', 'https://saavn.dev/api'];
const RADIO = ['https://de1.api.radio-browser.info/json', 'https://de2.api.radio-browser.info/json', 'https://fi1.api.radio-browser.info/json'];
const ORIGENS = ['https://motoraapp.github.io', 'http://localhost', 'http://127.0.0.1'];
// Servidor próprio do dono (cópia do jiosaavn-api na Vercel ou Cloudflare): só esses endereços são aceitos.
function basePropria(v: string | null): string | null {
  try { const u = new URL(v || ''); if (u.protocol === 'https:' && /\.(vercel\.app|workers\.dev)$/.test(u.hostname)) return u.origin + '/api'; } catch { /* */ }
  return null;
}
const RB_PARAMS = ['name', 'tag', 'countrycode'];

function cab(req: Request) {
  const o = req.headers.get('Origin') || '';
  const ok = ORIGENS.some(x => o === x || o.startsWith(x + ':'));
  return {
    'Access-Control-Allow-Origin': ok ? o : ORIGENS[0],
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Vary': 'Origin',
    'Content-Type': 'application/json; charset=utf-8',
  };
}

async function tentar(urls: string[], seg = 6): Promise<Response> {
  let ult = 'sem resposta';
  for (const u of urls) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'nossa-casinha/1 (motoraapp)', 'Accept': 'application/json' }, signal: AbortSignal.timeout(seg * 1000) });
      if (r.ok) return r;
      ult = 'status ' + r.status;
    } catch (e) { ult = String((e as Error)?.message || e); }
    console.error('ar-musica falhou', u.split('?')[0], ult);
  }
  throw new Error(ult);
}

Deno.serve(async (req: Request) => {
  const h = cab(req);
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
  if (req.method !== 'GET') return new Response('{"erro":"use GET"}', { status: 405, headers: h });
  const p = new URL(req.url).searchParams;
  const s = p.get('s');
  if (s === 'diag') { // conferência rápida: responde se cada servidor está no ar
    const out: Record<string, string> = {};
    for (const b of [...SAAVN.map(x => x + '/search/songs?query=hits&limit=1'), ...RADIO.map(x => x + '/stations/search?limit=1')]) {
      try { const r = await fetch(b, { signal: AbortSignal.timeout(8000) }); out[b.split('?')[0]] = 'status ' + r.status; }
      catch (e) { out[b.split('?')[0]] = 'erro: ' + String((e as Error)?.message || e).slice(0, 160); }
    }
    return new Response(JSON.stringify(out), { status: 200, headers: h });
  }
  try {
    let urls: string[] = [];
    if (s === 'sv') {
      const q = (p.get('q') || '').slice(0, 100).trim();
      const id = (p.get('id') || '').slice(0, 40);
      const prop = basePropria(p.get('b'));
      const bases = prop ? [prop, ...SAAVN] : SAAVN;
      if (q) urls = bases.map(b => b + '/search/songs?' + new URLSearchParams({ query: q, page: '0', limit: '30' }));
      else if (/^[A-Za-z0-9_-]+$/.test(id)) urls = bases.map(b => b + '/songs/' + id);
      else return new Response('{"erro":"pedido inválido"}', { status: 400, headers: h });
    } else if (s === 'rb') {
      const par = new URLSearchParams({ hidebroken: 'true', order: 'clickcount', reverse: 'true', limit: '60' });
      for (const k of RB_PARAMS) { const v = (p.get(k) || '').slice(0, 60).trim(); if (v) par.set(k, v); }
      urls = RADIO.map(b => b + '/stations/search?' + par);
    } else return new Response('{"erro":"pedido inválido"}', { status: 400, headers: h });
    const r = await tentar(urls);
    return new Response(await r.text(), { status: 200, headers: { ...h, 'Cache-Control': 'public, max-age=600' } });
  } catch (e) {
    return new Response(JSON.stringify({ erro: 'fora do ar: ' + (e as Error).message }), { status: 502, headers: h });
  }
});
