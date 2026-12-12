# Auditoria Motora Frota — continuidade Codex
## Regras obrigatórias
Somente branch auditoria/limpeza-robo-2026-12-12. Não publicar, não executar SQL em produção, não alterar registros reais. Preservar regras de cobrança e integrações. Remover capacidade de IA editar/publicar aplicativo, preservando demais funções e autenticação.
## Estado
Commits 16cda1b, ccae8ee, 18c2263: tratamento de erros Asaas, recibos, encargos, revalidação de Pix parcial e token. b79a860: proposta SQL de índice único de recibos; não aplicada. Nenhum teste confirmado.
## Próxima implementação crítica
Em supabase/functions/motora-asaas/index.ts, pagamentoRecebido consulta duplicidade antes de inserir encargos e recibo; isso não é atômico. Inspecionar schema e gatilhos reais em ambiente isolado. Implementar RPC transacional com bloqueio por motorista e chave global do pagamento Asaas, recalcular saldo sob bloqueio, inserir encargos e recibo e executar abatimento na mesma transação. Não confiar em dados do webhook sem consulta Asaas. Validar identificador, valor finito, data e vínculo do motorista. Preservar gatilhos existentes sem disparar abatimento duas vezes. QR, armazenamento e notificações externas devem ser recuperáveis após falha, com estado persistente e retentativas idempotentes. Não considerar índice único sozinho suficiente.
## Testes obrigatórios
- Mesmo evento duas vezes, inclusive simultaneamente: um recibo, um abatimento, sem encargos duplicados.
- Dois pagamentos distintos simultâneos do mesmo motorista: saldo correto.
- Falha após cada etapa: retentativa sem perda ou duplicação.
- Pix parcial antes/depois do vencimento, autorização desatualizada, quitação e excedente.
- Caução parcelada, última parcela, devolução, troca de veículo, contrato encerrado.
- Multa e juros conforme configuração e vigência existentes; arredondamento em centavos.
- Conferir receitas, despesas, lucro e relatórios com dados sintéticos.
- Robô WhatsApp: sessão, reconexão, fila, cobrança, Pix, voz Isabela e fallback; testar sem enviar mensagens reais.
- Revisar motora-dono e motora-codigo: retirar caminhos de escrita/publicação e testar bloqueio no servidor, não apenas interface.
- Liso: auditoria separada após Motora e robô.
## Entrega
Relatar arquivos, commits, testes efetivamente executados, falhas e plano de reversão. Não fazer merge ou deploy. Ao interromper, informar explicitamente onde parou.
