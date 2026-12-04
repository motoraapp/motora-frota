// Regras puras do motora-push, testadas em .github/scripts/teste-recibo.mjs (Node) e usadas pelo index.ts (Deno).

// Recibo: pagamento completo pelo Asaas, comprovante aceito pelo dono e pagamento parcial
export const ehRecibo = (title) => /pagamento confirmado|pagamento parcial confirmado|recibo de pagamento/i.test(String(title || ''));

// Pedido do dono (04/12/2026): quando o pagamento é confirmado, o recibo vai ao motorista sempre, mesmo com a
// chave "IA do WhatsApp" desligada (aí usa o texto padrão, sem IA). O resto obedece a chave; devolução vai para aprovação.
export const preparaMensagem = ({ title, iaLigada, emDevolucao }) => !!(emDevolucao || iaLigada || ehRecibo(title));
