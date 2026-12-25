-- Rodar depois da validação. O registro do QR de teste permanece: assim um pagamento atrasado
-- continua reconhecido como teste e nunca é procurado pelo CPF entre os motoristas.
update public.motora_pix_qrs set estado='cancelar',proxima=now() where teste and estado='ativo';
create or replace function public.motora_teste_registrar(p_qr text,p_transacao text,p_valor numeric) returns jsonb
language sql security definer set search_path='' as $$ select null::jsonb $$;
drop schema motora_teste cascade;
