import { test } from 'node:test';
import assert from 'node:assert/strict';
import { criarRobo, ehConversaComigo, textoDe } from '../nucleo.js';

const eu = { id: '5562999998888:12@s.whatsapp.net', lid: '123456789:12@lid' };
function montar() {
  const chamadas = [], enviadas = [];
  const robo = criarRobo({
    baileys: {}, logger: null, chave: 'a'.repeat(32), pasta: '/tmp/liso-teste-' + Math.random(), log: () => {},
    agora: () => 1_800_000_000_000,
    buscar: async (_u, o) => { const b = JSON.parse(o.body); chamadas.push(b); return { ok: true, json: async () => ({ resposta: 'Fala seu liso! 🤖\n\nok' }) }; },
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
test('responde a mensagem do Cassio para ele mesmo', async () => {
  const { robo, chamadas, enviadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg()] });
  assert.deepEqual(chamadas[0], { acao: 'mensagem', texto: 'uber 250' });
  assert.equal(enviadas.length, 1);
  assert.equal(enviadas[0].jid, '5562999998888@s.whatsapp.net');
});
test('não lê conversa com outras pessoas nem mensagem recebida', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg({ key: { remoteJid: '5562911112222@s.whatsapp.net' } }), msg({ key: { fromMe: false } })] });
  assert.equal(chamadas.length, 0);
});
test('não responde a si mesmo, nem mensagem antiga, nem técnica', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg({ message: { conversation: 'Quebrado! 🤖\n\nGuardado' } })] });
  const velha = msg(); velha.messageTimestamp = 1_800_000_000 - 3600;
  await robo.aoReceber({ type: 'notify', messages: [velha, msg({ message: { protocolMessage: { type: 3 } } })] });
  await robo.aoReceber({ type: 'append', messages: [msg()] });
  assert.equal(chamadas.length, 0);
});
test('resposta enviada pelo robô não volta para ele', async () => {
  const { robo, chamadas } = montar();
  await robo.aoReceber({ type: 'notify', messages: [msg()] });
  await robo.aoReceber({ type: 'notify', messages: [msg({ key: { id: 'ROBO1' }, message: { conversation: 'qualquer' } })] });
  assert.equal(chamadas.length, 1);
});
test('texto de mensagem temporária', () => {
  assert.equal(textoDe({ ephemeralMessage: { message: { extendedTextMessage: { text: ' gasolina 80 ' } } } }), 'gasolina 80');
});
