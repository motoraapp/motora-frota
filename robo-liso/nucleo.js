// Núcleo do robô do LISO. As dependências entram por parâmetro para poder testar sem internet (test/liso.test.js).
import fs from 'node:fs';
import crypto from 'node:crypto';

export const URL_LISO = 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/liso-robo';
const MIN = 60000;
const PREFIXO_ROBO = '3EB04C49534F';
const novoIdRobo = () => PREFIXO_ROBO + crypto.randomBytes(10).toString('hex').toUpperCase();
export const ehDoRobo = (id) => String(id || '').startsWith(PREFIXO_ROBO);

export const numeroDoJid = (jid) => String(jid || '').split('@')[0].split(':')[0];

// tira os envelopes do WhatsApp (mensagem temporária, ver uma vez, editada)
export function abrirConteudo(c) {
  let m = c;
  for (let i = 0; m && i < 5; i++) {
    const dentro = m.ephemeralMessage || m.viewOnceMessage || m.viewOnceMessageV2 || m.documentWithCaptionMessage || m.editedMessage || m.deviceSentMessage;
    if (!dentro) break;
    m = dentro.message;
  }
  return m || {};
}
export function textoDe(c) {
  const m = abrirConteudo(c);
  return String(m.conversation || (m.extendedTextMessage && m.extendedTextMessage.text) || (m.imageMessage && m.imageMessage.caption) || '').trim();
}
// só conta mensagem com conteúdo de verdade (troca de chaves, reação etc. não)
const TECNICOS = new Set(['protocolMessage', 'senderKeyDistributionMessage', 'reactionMessage', 'messageContextInfo', 'keepInChatMessage', 'pollUpdateMessage']);
export function temConteudo(c) { const m = abrirConteudo(c); return Object.keys(m).some((k) => m[k] && !TECNICOS.has(k)); }

// a conversa "comigo mesmo": o número ou o @lid da própria conta
export function ehConversaComigo(jid, eu) {
  if (!eu) return false;
  const meu = numeroDoJid(eu.id), lid = eu.lid ? numeroDoJid(eu.lid) : null, n = numeroDoJid(jid);
  return !!meu && ((String(jid).endsWith('@s.whatsapp.net') && n === meu) || (!!lid && String(jid).endsWith('@lid') && n === lid));
}

export function criarRobo({ baileys, logger, chave, pasta, buscar = fetch, agora = () => Date.now(), log = (...a) => console.log(new Date().toLocaleString('pt-BR'), ...a) }) {
  let sock = null, conectado = false, encerrado = false, viuQr = false, primeiroQrEm = 0, tentativas = 0, timerAbrir = null;
  let pareando = false, pedidoAtendido = null, situacaoAtual = '';
  const enviadas = new Set(), vistas = new Set(); // ids das mensagens que o próprio robô mandou e das já respondidas
  let fila = Promise.resolve(), ultimaPropria = null;
  const segDe = (m) => { const ts = m && m.messageTimestamp; return Number(ts && ts.toNumber ? ts.toNumber() : ts) || 0; };

  async function liso(acao, extra = {}) {
    const r = await buscar(URL_LISO, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-chave': chave }, body: JSON.stringify({ acao, ...extra }), signal: AbortSignal.timeout(60000) });
    if (!r.ok) throw new Error('liso-robo respondeu ' + r.status);
    return r.json();
  }
  function situacao(s, extra = {}) { situacaoAtual = s; return liso('situacao', { situacao: s, ...extra }).catch((e) => log('Não consegui avisar a situação:', e.message)); }
  const pareado = () => { try { const c = JSON.parse(fs.readFileSync(pasta + '/creds.json', 'utf8')); return !!(c && c.me && c.me.id); } catch { return false; } };

  function agendarAbrir(ms) {
    if (encerrado) return;
    if (timerAbrir) clearTimeout(timerAbrir);
    timerAbrir = setTimeout(() => { timerAbrir = null; abrir().catch((e) => { log('Erro ao abrir:', e.message); agendarAbrir(backoff()); }); }, ms);
  }
  const backoff = () => Math.min(5000 * 2 ** tentativas++, 5 * MIN);
  function soltar() {
    if (!sock) return;
    const s = sock; sock = null;
    for (const n of ['connection.update', 'creds.update', 'messages.upsert']) { try { s.ev.removeAllListeners(n); } catch { /* fechado */ } }
    try { s.end && s.end(undefined); } catch { /* fechado */ }
  }

  async function abrir() {
    if (encerrado) return;
    soltar();
    viuQr = false;
    fs.mkdirSync(pasta, { recursive: true });
    const { state, saveCreds } = await baileys.useMultiFileAuthState(pasta);
    const v = await Promise.race([Promise.resolve(baileys.fetchLatestBaileysVersion()).catch(() => null), new Promise((r) => setTimeout(() => r(null), 10000))]);
    const s = baileys.makeWASocket({
      ...(v && v.version ? { version: v.version } : {}),
      auth: { creds: state.creds, keys: baileys.makeCacheableSignalKeyStore(state.keys, logger) },
      logger, markOnlineOnConnect: false, syncFullHistory: false, shouldSyncHistoryMessage: () => false,
    });
    sock = s;
    s.ev.on('creds.update', () => saveCreds().catch((e) => log('Erro ao salvar a conexão:', e.message)));
    s.ev.on('connection.update', (u) => { if (s === sock) aoMudar(u); });
    s.ev.on('messages.upsert', (u) => { if (s === sock) aoReceber(u); });
  }

  function aoMudar(u) {
    if (u.qr) {
      if (!viuQr) primeiroQrEm = agora();
      viuQr = true;
      if (!pareando && situacaoAtual !== 'esperando o código') situacao('esperando o código');
    }
    if (u.connection === 'open') {
      conectado = true; pareando = false; tentativas = 0;
      log('WhatsApp do LISO conectado.');
      situacao('funcionando', { codigo: null, numero: numeroDoJid(sock && sock.user && sock.user.id) });
    }
    if (u.connection === 'close') {
      conectado = false;
      const codigo = u.lastDisconnect && u.lastDisconnect.error && u.lastDisconnect.error.output && u.lastDisconnect.error.output.statusCode;
      log('WhatsApp desconectou, código', codigo ?? 'nenhum');
      soltar();
      if (codigo === 515) { agendarAbrir(1000); return; } // normal logo depois de conectar
      if (pareando && !pareado()) { // código expirou sem ser digitado: recomeça limpo
        pareando = false;
        fs.rmSync(pasta, { recursive: true, force: true });
        situacao('código expirou', { codigo: null });
        agendarAbrir(5000);
        return;
      }
      if (codigo === 401) { // desconectado pelo celular: apaga e espera um código novo
        fs.rmSync(pasta, { recursive: true, force: true });
        situacao('desconectado', { codigo: null, numero: null });
        agendarAbrir(30000);
        return;
      }
      if (codigo === 440) { agendarAbrir(5 * MIN); return; } // outra cópia ligada
      if (!pareado() && viuQr) { agendarAbrir(5000); return; } // ninguém pediu código: só reabre
      agendarAbrir(backoff());
    }
  }

  // o app pede o código (liso_pedir_codigo): o robô gera com o número que o Cassio cadastrou no primeiro acesso
  async function verPedido() {
    if (encerrado) return;
    let v;
    try { v = await liso('ver'); } catch (e) { log('Sem contato com o servidor:', e.message); return; }
    if (conectado || pareado()) return;
    const pedido = v.parear_em, recente = pedido && agora() - new Date(pedido).getTime() < 10 * MIN;
    if (!v.whatsapp || !recente || pedido === pedidoAtendido) return;
    if (!sock || !viuQr) return; // espera o canal ficar pronto
    if (agora() - primeiroQrEm > 20000) { primeiroQrEm = agora(); agendarAbrir(0); return; } // conexão nova para o código durar
    pedidoAtendido = pedido;
    try {
      pareando = true;
      const codigo = await sock.requestPairingCode(String(v.whatsapp));
      await situacao('esperando o código', { codigo });
      log('Código para conectar gerado.');
    } catch (e) {
      pareando = false;
      log('Não consegui gerar o código:', e.message);
      await situacao('erro ao gerar o código', { codigo: null });
    }
  }

  // guarda só a última mensagem da conversa "comigo mesmo" (chegue como notify ou append/já lida)
  // e confere a cada 10 s (pedido do dono, 11/12/2026)
  function guardarPropria(msg) {
    const k = msg && msg.key;
    if (!k || !k.id || !sock) return;
    if (!k.fromMe || !ehConversaComigo(k.remoteJid, sock.user)) return;
    if (!temConteudo(msg.message)) return;
    const texto = textoDe(msg.message);
    if (enviadas.has(k.id) || ehDoRobo(k.id) || texto.includes('🤖')) {
      if (ultimaPropria && segDe(msg) >= segDe(ultimaPropria)) ultimaPropria = null;
      return;
    }
    const seg = segDe(msg);
    if (seg && agora() / 1000 - seg > 10 * 60) return; // mensagem antiga (chegou ao reconectar)
    if (vistas.has(k.id)) return;
    if (!ultimaPropria || seg >= segDe(ultimaPropria)) ultimaPropria = msg;
  }
  function aoReceber({ messages } = {}) {
    for (const msg of messages || []) fila = fila.then(() => guardarPropria(msg)).catch((e) => log('Erro ao ver mensagem:', e.message));
    return fila;
  }
  async function conferirProprio() {
    await fila;
    const msg = ultimaPropria;
    if (!msg || !sock) return;
    ultimaPropria = null;
    try { await tratar(msg); } catch (e) { if (!ultimaPropria) ultimaPropria = msg; throw e; }
  }
  async function tratar(msg) {
    const k = msg && msg.key;
    if (!k || !k.id || !sock || enviadas.has(k.id) || ehDoRobo(k.id) || vistas.has(k.id)) return;
    if (!k.fromMe || !ehConversaComigo(k.remoteJid, sock.user)) return; // só a conversa do número conectado com ele mesmo
    if (!temConteudo(msg.message)) return;
    const seg = segDe(msg);
    if (seg && agora() / 1000 - seg > 10 * 60) return; // mensagem antiga (chegou ao reconectar)
    const texto = textoDe(msg.message);
    if (texto.includes('🤖')) return; // resposta do robô vinda de outro aparelho
    vistas.add(k.id);
    if (vistas.size > 500) vistas.delete(vistas.values().next().value);
    const c = abrirConteudo(msg.message);
    let r;
    try {
      if (c.audioMessage) { // áudio: a IA ouve e a resposta volta falando (voz Isabela)
        if (Number(c.audioMessage.seconds || 0) > 180) r = await liso('mensagem', { texto: '' });
        else {
          const buf = await baileys.downloadMediaMessage(msg, 'buffer', {}, { logger, reuploadRequest: sock.updateMediaMessage });
          r = await liso('mensagem', { audio: { mime: c.audioMessage.mimetype || 'audio/ogg', b64: Buffer.from(buf).toString('base64') } });
        }
      } else r = await liso('mensagem', { texto });
    } catch (e) { vistas.delete(k.id); throw e; }
    if (!sock || !r) return;
    const eu = numeroDoJid(sock.user.id) + '@s.whatsapp.net';
    if (r.resposta) guardarId(await sock.sendMessage(eu, { text: r.resposta }, { messageId: novoIdRobo() }));
    if (r.audio_b64 && sock) guardarId(await sock.sendMessage(eu, { audio: Buffer.from(r.audio_b64, 'base64'), mimetype: 'audio/mpeg', ptt: true }, { messageId: novoIdRobo() }));
    ultimaPropria = null;
  }
  function guardarId(r) { if (r && r.key && r.key.id) { enviadas.add(r.key.id); if (enviadas.size > 500) enviadas.delete(enviadas.values().next().value); } }

  let timerVer = null, timerConferir = null;
  return {
    aoReceber, tratar, conferirProprio, verPedido,
    _sock: (s) => { sock = s; },
    iniciar() {
      log('Robô do LISO ligando... Conferindo a própria conversa a cada 10 segundos.');
      agendarAbrir(0);
      timerVer = setInterval(() => { verPedido().catch(() => {}); }, 15000);
      timerConferir = setInterval(() => { conferirProprio().catch((e) => log('Erro ao responder:', e.message)); }, 10000);
    },
    async encerrar() {
      encerrado = true;
      if (timerVer) clearInterval(timerVer);
      if (timerConferir) clearInterval(timerConferir);
      if (timerAbrir) clearTimeout(timerAbrir);
      soltar();
    },
  };
}
