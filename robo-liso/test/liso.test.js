import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarRobo, ehConversaComigo, textoDe } from '../nucleo.js';

const eu = { id: '5562999998888:12@s.whatsapp.net', lid: '123456789:12@lid' };
function montar(respostaServidor = { resposta: 'Fala seu liso! 🤖\n\nok' }) {
  const chamadas = [], enviadas = [];
  const robo = criarRobo({
    baileys: { downloadMediaMessage: async () => Buffer.from('som') }, logger: null, chave: 'a'.repeat(32), pasta: '/tmp/liso-teste-' + Math.random(), log: () => {},
    agora: () => 1_800_000_000_000,
    buscar: async (_u, o) => { const b = JSON.parse(o.body); chamadas.push(b); return { ok: true, json: async () => respostaServidor }; },
  });
  robo._sock({ user: eu, sendMessage: async (jid, m) => { enviadas.push({ jid, m }); return { key: { id: 'ROBO' + enviadas.length } }; } });
  return { robo, chamadas, enviadas };
}
const msg = (o = {}) => ({ key: { id: 'X' + Math.random(), fromMe: true, remoteJid: '5562999998888@s.whatsapp.net', ...o.key }, messageTimestamp: 1_800_000_000 - 5, message: o.message || { conversation: 'uber 250' } });

test('conversa comigo: número e @lid', () => {
  assert.equal(ehConversaComigo('5562999998888@s.whatsapp.net', eu), true);
  assert.equal(ehConversaComigo('123456789@lid', eu), true);
  assert.equal(ehConversaComigo('5562911112222@s.whatsapp.net', eu), false);
});
test('responde a mensagem do Cassio para ele mesmo (inclusive já lida / append) ao conferir', async () => {
  const { robo, chamadas, enviadas } = montar();
  await robo.aoReceber({ type: 'append', messages: [msg()] });
  await robo.conferirProprio();
  assert.deepEqual(chamadas[0], { acao: 'mensagem', texto: 'uber 250' });
  assert.equal(enviadas.length, 1);
  assert.equal(enviadas[0].jid, '5562999998888@s.whatsapp.net');
});
test('não lê conversa com outras pessoas nem mensagem recebida', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg({ key: { remoteJid: '5562911112222@s.whatsapp.net' } }), msg({ key: { fromMe: false } })] });
  await robo.conferirProprio();
  assert.equal(chamadas.length, 0);
});
test('não responde a si mesmo, nem mensagem antiga, nem técnica', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg({ message: { conversation: 'Quebrado! 🤖\n\nGuardado' } })] });
  const velha = msg(); velha.messageTimestamp = 1_800_000_000 - 3600;
  await robo.aoReceber({ type: 'notify', messages: [velha, msg({ message: { protocolMessage: { type: 3 } } })] });
  await robo.conferirProprio();
  assert.equal(chamadas.length, 0);
});
test('resposta enviada pelo robô não volta para ele', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg()] });
  await robo.conferirProprio();
  await robo.aoReceber({ type: 'notify', messages: [msg({ key: { id: 'ROBO1' }, message: { conversation: 'qualquer' } })] });
  await robo.conferirProprio();
  assert.equal(chamadas.length, 1);
});
test('texto de mensagem temporária', () => {
  assert.equal(textoDe({ ephemeralMessage: { message: { extendedTextMessage: { text: ' gasolina 80 ' } } } }), 'gasolina 80');
});
test('áudio do Cassio vai para a função e a resposta volta falando', async () => {
  const { robo, chamadas, enviadas } = montar({ resposta: null, audio_b64: Buffer.from('mp3').toString('base64') });
  await robo.aoReceber({ type: 'notify', messages: [msg({ message: { audioMessage: { mimetype: 'audio/ogg; codecs=opus', seconds: 5 } } })] });
  await robo.conferirProprio();
  assert.equal(chamadas[0].audio.mime, 'audio/ogg; codecs=opus');
  assert.equal(Buffer.from(chamadas[0].audio.b64, 'base64').toString(), 'som');
  assert.equal(enviadas.length, 1);
  assert.equal(enviadas[0].m.mimetype, 'audio/mpeg');
  assert.equal(enviadas[0].m.ptt, true);
});
test('áudio com SIM: vai escrito e falado', async () => {
  const { robo, enviadas } = montar({ resposta: 'Quebrado! 🤖\n\nResponda SIM', audio_b64: 'AA==' });
  await robo.aoReceber({ type: 'notify', messages: [msg({ message: { audioMessage: { seconds: 3 } } })] });
  await robo.conferirProprio();
  assert.deepEqual(enviadas.map((e) => e.m.text ? 'texto' : 'audio'), ['texto', 'audio']);
});
