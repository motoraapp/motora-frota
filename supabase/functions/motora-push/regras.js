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

// Bug de 05/12/2026: o recibo saía com "Quem recebeu: Thiago" (nome curto do Novo Pix). No recibo vai o nome completo
// do cadastro do dono; sem ele, o nome do Pix; sem nenhum, MOTORA. Testado em .github/scripts/teste-recibo-recebedor.mjs.
export const nomeRecebedor = (nomeDono, nomePix) => String(nomeDono || '').trim() || String(nomePix || '').trim() || 'MOTORA';

// Bug de 05/12/2026: o Asaas manda só a data ("2026-12-05"); lida como meia-noite UTC, o recibo saía com 04/12 às 21:00.
// Só vale a data do comprovante se ela tiver hora; senão, a hora em que o pagamento foi confirmado (ou registrado).
// Hora sem fuso (a IA lê "2026-12-05T14:50" do comprovante) é hora de Brasília: ganha -03:00 para não virar UTC.
export const quandoPagou = (dataHora, confirmado, criado) => {
  const d = String(dataHora || '').trim();
  const m = d.match(/^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(:\d{2})?(\.\d+)?$/);
  const iso = m ? `${m[1]}T${m[2]}${m[3] || ':00'}-03:00` : d;
  return /\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(iso) && !isNaN(Date.parse(iso)) ? iso : (confirmado || criado);
};
