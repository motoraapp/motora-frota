// Teste de regressão do recibo (04/12/2026): com a chave "IA do WhatsApp" desligada, o recibo do pagamento
// confirmado (Asaas ou comprovante aceito) sumia: motora-push descartava a mensagem antes de chegar à fila.
// Pedido do dono: quando o app receber a confirmação de pagamento, o recibo vai ao motorista, sempre.
// Uso: node .github/scripts/teste-recibo.mjs
import assert from 'node:assert/strict';
import { ehRecibo, preparaMensagem } from '../../supabase/functions/motora-push/regras.js';

// recibos: pagamento completo (Asaas), comprovante aceito pelo dono e pagamento parcial
for (const t of ['Recibo de pagamento', 'Pagamento confirmado', 'Pagamento parcial confirmado']) {
  assert.equal(ehRecibo(t), true, `${t} é recibo`);
  assert.equal(preparaMensagem({ title: t, iaLigada: false, emDevolucao: false }), true, `${t} sai mesmo com a IA desligada`);
}
assert.equal(ehRecibo('Novo Pix disponível'), false);
// o resto continua obedecendo a chave da IA
assert.equal(preparaMensagem({ title: 'Seu Pix vence hoje', iaLigada: false, emDevolucao: false }), false);
assert.equal(preparaMensagem({ title: 'Seu Pix vence hoje', iaLigada: true, emDevolucao: false }), true);
assert.equal(preparaMensagem({ title: 'Seu Pix vence hoje', iaLigada: false, emDevolucao: true }), true); // vai para aprovação do dono
console.log('ok: recibo sai sempre que o pagamento é confirmado');
