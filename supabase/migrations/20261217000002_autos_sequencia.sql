-- F9-08. Descartar uma versão não deve liberar seu número para outra gravação.
-- Somente o contador opaco subsiste à faxina, até exclusão explícita dos autos ou da conta.
create table public.autos_sequencias (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  autos_id uuid not null,
  ultima integer not null check (ultima >= 0),
  primary key (usuario_id, autos_id)
);
alter table public.autos_sequencias enable row level security;
revoke all on public.autos_sequencias from public, anon, authenticated, service_role;

insert into public.autos_sequencias(usuario_id, autos_id, ultima)
  select usuario_id, autos_id, max(versao) from public.autos_versoes group by usuario_id, autos_id;

-- A sequência avança na mesma transação do conteúdo e dos vínculos.
-- CREATE OR REPLACE mantém as permissões exclusivas da função anterior.
create or replace function public.gravar_versao_autos(
  p_usuario uuid, p_autos uuid, p_versao integer, p_pasta uuid, p_dias integer, p_confirmado boolean,
  p_conteudo bytea, p_documentos uuid[], p_analises uuid[], p_itens uuid[]
) returns timestamptz language plpgsql security definer set search_path = '' as $$
declare
  limite timestamptz;
  validade timestamptz;
  fonte uuid;
begin
  if not public.autos_conta_ativa(p_usuario) then raise exception 'conta indisponível'; end if;
  if p_confirmado is not true then raise exception 'confirmação obrigatória'; end if;
  if p_dias is null or p_dias not between 1 and 7 then raise exception 'prazo inválido'; end if;
  if p_documentos is null or p_analises is null or p_itens is null then raise exception 'vínculos inválidos'; end if;

  perform pg_advisory_xact_lock(hashtextextended(p_usuario::text || '/' || p_autos::text, 0));
  insert into public.autos_sequencias(usuario_id, autos_id, ultima) values (p_usuario, p_autos, 0)
    on conflict (usuario_id, autos_id) do nothing;
  update public.autos_sequencias set ultima = p_versao
    where usuario_id = p_usuario and autos_id = p_autos and ultima + 1 = p_versao;
  if not found then
    raise exception 'versão em conflito';
  end if;
  limite := now() + interval '24 hours' * p_dias;
  foreach fonte in array p_documentos loop
    select expira_em into validade from public.documentos where usuario_id = p_usuario and id = fonte for share;
    if not found then raise exception 'vínculo indisponível'; end if;
    limite := least(limite, validade);
  end loop;
  foreach fonte in array p_analises loop
    select expira_em into validade from public.analises_salvas where usuario_id = p_usuario and id = fonte for share;
    if not found then raise exception 'vínculo indisponível'; end if;
    limite := least(limite, validade);
  end loop;
  if limite <= now() then raise exception 'fonte vencida'; end if;

  insert into public.autos_versoes(usuario_id, autos_id, versao, pasta_id, expira_em, conteudo)
    values (p_usuario, p_autos, p_versao, p_pasta, limite, p_conteudo);
  insert into public.autos_referencias(usuario_id, autos_id, versao, documento_id)
    select p_usuario, p_autos, p_versao, unnest(p_documentos);
  insert into public.autos_referencias(usuario_id, autos_id, versao, analise_id)
    select p_usuario, p_autos, p_versao, unnest(p_analises);
  insert into public.autos_referencias(usuario_id, autos_id, versao, item_id)
    select p_usuario, p_autos, p_versao, unnest(p_itens);
  return limite;
end;
$$;

create or replace function public.apagar_autos(p_usuario uuid, p_autos uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare total integer;
begin
  if not public.autos_conta_ativa(p_usuario) then return 0; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_usuario::text || '/' || p_autos::text, 0));
  delete from public.autos_versoes where usuario_id = p_usuario and autos_id = p_autos;
  get diagnostics total = row_count;
  delete from public.autos_sequencias where usuario_id = p_usuario and autos_id = p_autos;
  return total;
end;
$$;
