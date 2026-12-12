-- PROPOSTA DE AUDITORIA. Não executar em produção antes dos testes.
-- Não remove nem altera recibos históricos.
begin;
-- Aborta se houver duplicatas históricas; conciliar manualmente antes de repetir.
do $$
begin
  if exists (
    select 1 from public.receipts
    where ai_result->>'origem' = 'asaas'
      and nullif(ai_result->>'id_transacao','') is not null
    group by ai_result->>'id_transacao' having count(*) > 1
  ) then
    raise exception 'Recibos Asaas duplicados: conciliação necessária';
  end if;
end $$;
create unique index if not exists receipts_asaas_transacao_uidx
on public.receipts ((ai_result->>'id_transacao'))
where ai_result->>'origem' = 'asaas'
  and nullif(ai_result->>'id_transacao','') is not null;
commit;
-- IMPORTANTE: índice protege apenas recibos. Antes de publicar, implementar
-- RPC transacional com bloqueio por motorista, revalidação do saldo, encargos,
-- recibo e abatimento na mesma transação. Conferir gatilhos reais e RLS.
-- QR e avisos externos devem ser retomáveis após commit, sem duplicação.
