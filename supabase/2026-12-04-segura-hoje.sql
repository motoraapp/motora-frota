-- Pedido do dono (04/12/2026), JÁ APLICADO: hoje, motorista que já recebeu mensagem não recebe outra.
-- A mensagem nova fica como 'aprovar' (aparece no app para o dono aprovar). Recibo passa sempre.
-- Só vale em 04/12/2026 (horário de Goiânia); depois disso não faz nada e pode ser apagado:
--   drop trigger whatsapp_segura_hoje_04_12 on public.whatsapp_queue; drop function public.whatsapp_segura_hoje_04_12();
create or replace function public.whatsapp_segura_hoje_04_12() returns trigger language plpgsql as $$
begin
  if new.status = 'pendente'
     and (now() at time zone 'America/Sao_Paulo')::date = date '2026-12-04'
     and coalesce(new.title, '') !~* 'pagamento confirmado|pagamento parcial confirmado|recibo de pagamento'
     and exists (select 1 from whatsapp_queue q where q.driver_id = new.driver_id and q.status = 'enviada'
                 and (q.sent_at at time zone 'America/Sao_Paulo')::date = date '2026-12-04') then
    new.status := 'aprovar';
  end if;
  return new;
end $$;
drop trigger if exists whatsapp_segura_hoje_04_12 on public.whatsapp_queue;
create trigger whatsapp_segura_hoje_04_12 before insert on public.whatsapp_queue for each row execute function public.whatsapp_segura_hoje_04_12();
