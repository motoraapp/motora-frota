-- Muse próprio do motorista, restrito ao piloto e à senha pessoal.
BEGIN;
CREATE OR REPLACE FUNCTION public.muse_motorista_proprio() RETURNS uuid LANGUAGE sql STABLE SECURITY DEFINER SET search_path='' AS $$
 SELECT p.id FROM public.profiles p WHERE p.id=auth.uid() AND p.role='driver' AND p.deleted_at IS NULL
 AND (auth.jwt()->'amr') @> '[{"method":"password"}]'::jsonb
 AND NOT (coalesce(p.pix_extra->'contrato_encerrado','null'::jsonb) NOT IN ('null'::jsonb,'false'::jsonb))
 AND NOT (coalesce(p.pix_extra->'arquivado','null'::jsonb) NOT IN ('null'::jsonb,'false'::jsonb))
 AND NOT (coalesce(p.pix_extra->'sem_cobranca','null'::jsonb) NOT IN ('null'::jsonb,'false'::jsonb))
 AND public.muse_piloto_disponivel(p.id) IS TRUE
 AND public.motora_primeiro_pendente(p.id) IS FALSE;
$$;
REVOKE ALL ON FUNCTION public.muse_motorista_proprio() FROM public,anon,authenticated;
CREATE OR REPLACE FUNCTION public.motorista_status_chave_api() RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE d uuid; r jsonb;
BEGIN
 d:=public.muse_motorista_proprio(); IF d IS NULL THEN RETURN jsonb_build_object('disponivel',false,'ativa',false); END IF;
 SELECT jsonb_build_object('disponivel',true,'ativa',expira_em>now(),'expira_em',expira_em,'criada_em',criada_em,'ultimo_uso_em',ultimo_uso_em) INTO r FROM public.driver_api_keys WHERE driver_id=d AND revogada_em IS NULL;
 RETURN coalesce(r,jsonb_build_object('disponivel',true,'ativa',false));
END $$;
CREATE OR REPLACE FUNCTION public.motorista_gerar_chave_api() RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE d uuid; chave text;
BEGIN
 d:=public.muse_motorista_proprio(); IF d IS NULL THEN RAISE EXCEPTION 'Muse indisponível'; END IF;
 PERFORM 1 FROM public.profiles WHERE id=d FOR UPDATE; IF NOT FOUND OR public.muse_motorista_proprio() IS DISTINCT FROM d THEN RAISE EXCEPTION 'Muse indisponível'; END IF;
 chave:='mtr_live_'||encode(extensions.gen_random_bytes(32),'hex');
 UPDATE public.driver_api_keys SET revogada_em=now() WHERE driver_id=d AND revogada_em IS NULL;
 INSERT INTO public.driver_api_keys(driver_id,key_hash) VALUES(d,encode(sha256(convert_to(chave,'UTF8')),'hex'));
 RETURN chave;
END $$;
CREATE OR REPLACE FUNCTION public.motorista_revogar_chave_api() RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path='' AS $$
DECLARE d uuid;
BEGIN
 d:=public.muse_motorista_proprio(); IF d IS NULL THEN RAISE EXCEPTION 'Muse indisponível'; END IF;
 PERFORM 1 FROM public.profiles WHERE id=d FOR UPDATE; IF NOT FOUND OR public.muse_motorista_proprio() IS DISTINCT FROM d THEN RAISE EXCEPTION 'Muse indisponível'; END IF;
 UPDATE public.driver_api_keys SET revogada_em=now() WHERE driver_id=d AND revogada_em IS NULL;
END $$;
REVOKE ALL ON FUNCTION public.motorista_status_chave_api(),public.motorista_gerar_chave_api(),public.motorista_revogar_chave_api() FROM public,anon,authenticated;
GRANT EXECUTE ON FUNCTION public.motorista_status_chave_api(),public.motorista_gerar_chave_api(),public.motorista_revogar_chave_api() TO authenticated;
COMMIT;
