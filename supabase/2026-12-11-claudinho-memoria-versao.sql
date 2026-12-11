-- Migration segura, não-destrutiva e reversível para versionamento e exclusão sincronizada
-- da memória do Claudinho (preserva todas as conversas existentes em public.claudinho_memoria).

ALTER TABLE public.claudinho_memoria
  ADD COLUMN IF NOT EXISTS versao bigint NOT NULL DEFAULT 1;

ALTER TABLE public.claudinho_memoria
  ADD COLUMN IF NOT EXISTS limpo_em timestamptz;

CREATE OR REPLACE FUNCTION public.claudinho_ler(p_chave text)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'extensions'
AS $function$
DECLARE
  r public.claudinho_memoria;
BEGIN
  IF p_chave IS NULL OR length(p_chave) < 16 THEN
    RAISE EXCEPTION 'chave invalida';
  END IF;

  SELECT * INTO r
  FROM public.claudinho_memoria
  WHERE dono_hash = encode(extensions.digest(p_chave, 'sha256'), 'hex');

  IF NOT FOUND THEN
    RETURN jsonb_build_object(
      'historico', '[]'::jsonb,
      'memoria', '',
      'versao', 0,
      'limpo_em', null,
      'servidor_em', now()
    );
  END IF;

  RETURN jsonb_build_object(
    'historico', r.historico,
    'memoria', r.memoria,
    'atualizado_em', r.atualizado_em,
    'versao', r.versao,
    'limpo_em', r.limpo_em,
    'servidor_em', now()
  );
END
$function$;

CREATE OR REPLACE FUNCTION public.claudinho_salvar(p_chave text, p_historico jsonb, p_memoria text)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'extensions'
AS $function$
BEGIN
  IF p_chave IS NULL OR length(p_chave) < 16 THEN
    RAISE EXCEPTION 'chave invalida';
  END IF;
  IF jsonb_typeof(p_historico) <> 'array'
     OR jsonb_array_length(p_historico) > 200
     OR length(coalesce(p_memoria, '')) > 6000 THEN
    RAISE EXCEPTION 'dados grandes demais';
  END IF;

  INSERT INTO public.claudinho_memoria (dono_hash, historico, memoria, atualizado_em, versao)
  VALUES (encode(extensions.digest(p_chave, 'sha256'), 'hex'), p_historico, coalesce(p_memoria, ''), now(), 1)
  ON CONFLICT (dono_hash) DO UPDATE
    SET historico = excluded.historico,
        memoria = excluded.memoria,
        atualizado_em = now(),
        versao = public.claudinho_memoria.versao + 1;
END
$function$;

CREATE OR REPLACE FUNCTION public.claudinho_sincronizar(
  p_chave text,
  p_historico jsonb,
  p_memoria text,
  p_versao_esperada bigint DEFAULT NULL,
  p_reset boolean DEFAULT false
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public', 'extensions'
AS $function$
DECLARE
  v_hash text;
  r public.claudinho_memoria;
  v_nova_versao bigint;
  v_agora timestamptz := now();
  v_limpo timestamptz;
BEGIN
  IF p_chave IS NULL OR length(p_chave) < 16 THEN
    RAISE EXCEPTION 'chave invalida';
  END IF;
  IF jsonb_typeof(p_historico) <> 'array'
     OR jsonb_array_length(p_historico) > 200
     OR length(coalesce(p_memoria, '')) > 6000 THEN
    RAISE EXCEPTION 'dados grandes demais';
  END IF;

  v_hash := encode(extensions.digest(p_chave, 'sha256'), 'hex');

  SELECT * INTO r
  FROM public.claudinho_memoria
  WHERE dono_hash = v_hash
  FOR UPDATE;

  IF FOUND AND NOT coalesce(p_reset, false)
     AND p_versao_esperada IS NOT NULL
     AND r.versao <> p_versao_esperada THEN
    RETURN jsonb_build_object(
      'ok', false,
      'conflito', true,
      'versao', r.versao,
      'historico', r.historico,
      'memoria', r.memoria,
      'atualizado_em', r.atualizado_em,
      'limpo_em', r.limpo_em,
      'servidor_em', v_agora
    );
  END IF;

  v_limpo := CASE WHEN coalesce(p_reset, false) THEN v_agora ELSE COALESCE(r.limpo_em, NULL) END;

  INSERT INTO public.claudinho_memoria (dono_hash, historico, memoria, atualizado_em, versao, limpo_em)
  VALUES (v_hash, p_historico, coalesce(p_memoria, ''), v_agora, 1, v_limpo)
  ON CONFLICT (dono_hash) DO UPDATE
    SET historico = excluded.historico,
        memoria = excluded.memoria,
        atualizado_em = v_agora,
        versao = public.claudinho_memoria.versao + 1,
        limpo_em = CASE WHEN coalesce(p_reset, false) THEN v_agora ELSE public.claudinho_memoria.limpo_em END
  RETURNING versao, limpo_em INTO v_nova_versao, v_limpo;

  RETURN jsonb_build_object(
    'ok', true,
    'conflito', false,
    'versao', v_nova_versao,
    'atualizado_em', v_agora,
    'limpo_em', v_limpo,
    'servidor_em', v_agora
  );
END
$function$;

REVOKE ALL ON FUNCTION public.claudinho_sincronizar(text, jsonb, text, bigint, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claudinho_sincronizar(text, jsonb, text, bigint, boolean) TO anon, authenticated;

-- ROLLBACK (reversível sem perda de conversas):
-- DROP FUNCTION IF EXISTS public.claudinho_sincronizar(text, jsonb, text, bigint, boolean);
-- ALTER TABLE public.claudinho_memoria DROP COLUMN IF EXISTS limpo_em;
-- ALTER TABLE public.claudinho_memoria DROP COLUMN IF EXISTS versao;
