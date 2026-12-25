-- Ativar só depois de confirmar página e função. Sem disparo retroativo.
create trigger motora_link_limpar before update of status on public.whatsapp_queue
for each row when (old.title='Pagamento parcial' and new.status='enviada')
execute function public.motora_link_limpar();
create trigger motora_link_enviar after update of status on public.whatsapp_queue
for each row when (old.status is distinct from new.status and new.status='enviada' and new.title='Novo Pix disponível')
execute function public.motora_link_enviar();
