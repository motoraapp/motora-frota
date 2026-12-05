// Regras puras do motora-push, testadas em .github/scripts/teste-recibo.mjs (Node) e usadas pelo index.ts (Deno).

// Recibo: pagamento completo pelo Asaas, comprovante aceito pelo dono e pagamento parcial
export const ehRecibo = (title) => /pagamento confirmado|pagamento parcial confirmado|recibo de pagamento/i.test(String(title || ''));

// Pedido do dono (04/12/2026): quando o pagamento é confirmado, o recibo vai ao motorista sempre, mesmo com a
// chave "IA do WhatsApp" desligada (aí usa o texto padrão, sem IA). O resto obedece a chave; devolução vai para aprovação.
export const preparaMensagem = ({ title, iaLigada, emDevolucao }) => !!(emDevolucao || iaLigada || ehRecibo(title));

// Pedido do dono (05/12/2026): lembrete das 12h só no app (so_app) e das 19h só no WhatsApp (so_whatsapp).
// Os outros avisos ao motorista continuam indo pelos dois. Testado em .github/scripts/teste-lembrete.mjs.
export const canaisDoAviso = (b = {}) => ({ app: !b.so_whatsapp, whatsapp: !b.so_app });

// O WhatsApp do lembrete das 19h começa com "LEMBRETE", escrito pela IA ou pelo texto padrão.
export const comPrefixo = (msg, prefixo) => {
  const m = String(msg || '');
  if (!prefixo || m.trimStart().toUpperCase().startsWith(String(prefixo).toUpperCase())) return m;
  return `${prefixo}\n\n${m}`;
};
