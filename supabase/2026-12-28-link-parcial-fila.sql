-- Remove o bloqueio vencido de 04/12 que impedia o envio do link de Pix parcial.
-- Mesmo fora da data, o gatilho antigo resolve whatsapp_queue sem schema.
-- No envio do link (search_path vazio), isso causa 42P01 e desfaz a segunda mensagem.
drop trigger if exists whatsapp_segura_hoje_04_12 on public.whatsapp_queue;
drop function if exists public.whatsapp_segura_hoje_04_12();
