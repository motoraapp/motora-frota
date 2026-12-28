-- Foto de perfil do titular. O cliente não escolhe o motorista nem o arquivo.
create or replace function public.motora_link_foto(p_hash text)
returns text language plpgsql security definer set search_path='' as $$
declare motorista uuid;
begin
  if public.motora_link_operar(p_hash) is null then return null; end if;
  select h.driver_id into motorista from public.motora_links_parciais l
    join public.pix_history h on h.id=l.cobranca where l.hash=decode(p_hash,'hex');
  -- Mesmo critério de avatarPath: foto oficial ou recorte mais recente.
  return (select o.name from storage.objects o
    where o.bucket_id='docs' and o.name like motorista::text||'/foto%'
      and o.name ~ ('^'||motorista::text||'/foto(-cnh-[0-9]{13})?[.]jpg$')
      and o.metadata->>'mimetype'='image/jpeg'
      and (o.metadata->>'size')::bigint between 1 and 524288
    order by coalesce(substring(o.name from 'foto-cnh-([0-9]{13})')::bigint,
      extract(epoch from coalesce(o.updated_at,o.created_at))*1000) desc nulls last
    limit 1);
end $$;
revoke all on function public.motora_link_foto(text) from public,anon,authenticated;
grant execute on function public.motora_link_foto(text) to service_role;
