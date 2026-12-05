-- Pedido do dono (05/12/2026): no dia do pagamento, 12h = só notificação do app; 19h = só WhatsApp, começando com "LEMBRETE".
-- Substitui supabase/2026-12-05-sem-lembrete-12h.sql (o das 12h volta a funcionar, agora só no app).
select cron.alter_job(job_id := (select jobid from cron.job where jobname = 'motora-lembretes-motorista-12h'), active := true, command := $$
select net.http_post(url := 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-lembretes',
  headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-token', (select value from public.app_secrets where key = 'cron_token')),
  body := '{"acao":"lembrar","quem":"motorista","canal":"app"}'::jsonb, timeout_milliseconds := 120000)
$$);
select cron.alter_job(job_id := (select jobid from cron.job where jobname = 'motora-lembretes-motorista'), command := $$
select net.http_post(url := 'https://epswrtcwszhbapaxdpzz.supabase.co/functions/v1/motora-lembretes',
  headers := jsonb_build_object('Content-Type', 'application/json', 'x-cron-token', (select value from public.app_secrets where key = 'cron_token')),
  body := '{"acao":"lembrar","quem":"motorista","canal":"whatsapp"}'::jsonb, timeout_milliseconds := 120000)
$$);
