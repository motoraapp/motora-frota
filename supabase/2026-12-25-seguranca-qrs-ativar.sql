-- Ligar só depois de publicar motora-asaas e motora-link novas.
select cron.schedule('motora-conferir-qrs','*/5 * * * *','select public.motora_qr_rotina()');
