-- Remoção exclusiva de Claudinho, sem remover integração do ar ou seus dados.
BEGIN;
CREATE OR REPLACE FUNCTION public.ar_status() RETURNS jsonb LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT coalesce(jsonb_agg(jsonb_build_object('id',id,'name',name,'state',state,'rx',rx,'last_seen',last_seen,'online',last_seen>now()-interval '20 seconds','claudinho_ok',false,'claudinho_online',false,'claudinho_seen',null) ORDER BY created_at),'[]'::jsonb)
 FROM ar.device WHERE owner=auth.uid() AND ar.is_master()
$$;
DO $$BEGIN IF to_regclass('ar.claudinho_msg') IS NOT NULL THEN EXECUTE 'DROP TRIGGER IF EXISTS ar_claudinho_acorda ON ar.claudinho_msg'; END IF; END;$$;
DROP FUNCTION IF EXISTS ar.acorda_claudinho();
DROP FUNCTION IF EXISTS public.ar_claudinho_iniciar(text,text),public.ar_claudinho_parear(text,text),public.ar_claudinho_enviar(text,text,text,text,text),public.ar_claudinho_mensagens(text,integer),public.ar_claudinho_sync(text),public.ar_claudinho_responder(text,bigint,text,text,boolean),public.claudinho_ler(text),public.claudinho_salvar(text,jsonb,text),public.claudinho_sincronizar(text,jsonb,text,bigint,boolean);
DROP TABLE IF EXISTS ar.claudinho_msg,ar.claudinho_pair,public.claudinho_memoria;
ALTER TABLE ar.device DROP COLUMN IF EXISTS claudinho_hash,DROP COLUMN IF EXISTS claudinho_seen;
COMMIT;
