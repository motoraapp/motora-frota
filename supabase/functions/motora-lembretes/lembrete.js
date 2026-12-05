// Pedido do dono (05/12/2026): no dia do pagamento, o lembrete das 12h é só a notificação do app
// e o das 19h é só WhatsApp, começando com "LEMBRETE". O cron manda o canal ("app" ou "whatsapp").
// Testado em .github/scripts/teste-lembrete.mjs.
export const opcoesLembrete = (canal) =>
  canal === 'app' ? { so_app: true } : canal === 'whatsapp' ? { so_whatsapp: true, prefixo: 'LEMBRETE' } : {};
