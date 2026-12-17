-- F9-06. Ensaio em PGlite. Sem bucket novo, sem alteração do conteúdo dos módulos de origem.
-- As chaves compostas impedem que uma versão aponte para dados de outra conta.
create unique index casos_dono_id on public.casos (usuario_id, id);
create unique index documentos_dono_id on public.documentos (usuario_id, id);
create unique index analises_salvas_dono_id on public.analises_salvas (usuario_id, id);
create unique index itens_salvos_dono_id on public.itens_salvos (usuario_id, id);

create table public.autos_versoes (
  usuario_id uuid not null references auth.users(id) on delete cascade,
  autos_id uuid not null,
  versao integer not null check (versao > 0),
  pasta_id uuid,
  criado_em timestamptz not null default now(),
  expira_em timestamptz not null,
  conteudo bytea not null check (octet_length(conteudo) > 29),
  primary key (usuario_id, autos_id, versao),
  foreign key (usuario_id, pasta_id) references public.casos(usuario_id, id) on delete set null (pasta_id)
);
create index autos_vencimento on public.autos_versoes(expira_em);
create index autos_pasta on public.autos_versoes(usuario_id, pasta_id) where pasta_id is not null;

create table public.autos_referencias (
  usuario_id uuid not null,
  autos_id uuid not null,
  versao integer not null,
  documento_id uuid,
  analise_id uuid,
  item_id uuid,
  check (num_nonnulls(documento_id, analise_id, item_id) = 1),
  foreign key (usuario_id, autos_id, versao)
    references public.autos_versoes(usuario_id, autos_id, versao) on delete cascade,
  foreign key (usuario_id, documento_id)
    references public.documentos(usuario_id, id) on delete cascade,
  foreign key (usuario_id, analise_id)
    references public.analises_salvas(usuario_id, id) on delete cascade,
  foreign key (usuario_id, item_id)
    references public.itens_salvos(usuario_id, id) on delete cascade,
  unique nulls not distinct (usuario_id, autos_id, versao, documento_id, analise_id, item_id)
);
create index autos_por_documento on public.autos_referencias(usuario_id, documento_id) where documento_id is not null;
create index autos_por_analise on public.autos_referencias(usuario_id, analise_id) where analise_id is not null;
create index autos_por_item on public.autos_referencias(usuario_id, item_id) where item_id is not null;

alter table public.autos_versoes enable row level security;
alter table public.autos_referencias enable row level security;
revoke all on public.autos_versoes, public.autos_referencias from public, anon, authenticated, service_role;
grant select (autos_id, versao, pasta_id, criado_em, expira_em) on public.autos_versoes to authenticated;
create policy autos_listar on public.autos_versoes for select to authenticated
  using (usuario_id = (select auth.uid()) and (select public.conta_tem_acesso()) and expira_em > now());

-- O servidor usa a identidade validada da sessão. A rotina verifica a conta mesmo sob service_role.
create function public.autos_conta_ativa(p_usuario uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from auth.users u where u.id = p_usuario and u.deleted_at is null
    and u.is_anonymous is not true and (u.banned_until is null or u.banned_until <= now()));
$$;
revoke all on function public.autos_conta_ativa(uuid) from public, anon, authenticated, service_role;

create function public.gravar_versao_autos(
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
  if p_versao is distinct from (select coalesce(max(v.versao), 0) + 1 from public.autos_versoes v
    where v.usuario_id = p_usuario and v.autos_id = p_autos) then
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

create function public.abrir_versao_autos(p_usuario uuid, p_autos uuid, p_versao integer)
returns bytea language sql stable security definer set search_path = '' as $$
  select conteudo from public.autos_versoes
   where usuario_id = p_usuario and autos_id = p_autos and versao = p_versao
     and expira_em > now() and public.autos_conta_ativa(p_usuario);
$$;

create function public.apagar_autos(p_usuario uuid, p_autos uuid)
returns integer language plpgsql security definer set search_path = '' as $$
declare total integer;
begin
  if not public.autos_conta_ativa(p_usuario) then return 0; end if;
  perform pg_advisory_xact_lock(hashtextextended(p_usuario::text || '/' || p_autos::text, 0));
  delete from public.autos_versoes where usuario_id = p_usuario and autos_id = p_autos;
  get diagnostics total = row_count;
  return total;
end;
$$;

-- Sumiu uma fonte de conteúdo: descartar toda versão dependente. Um favorito é só um vínculo.
create function public.autos_descartar_derivado() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.autos_versoes where usuario_id = old.usuario_id and autos_id = old.autos_id and versao = old.versao;
  return old;
end;
$$;
create trigger autos_perdeu_fonte after delete on public.autos_referencias
  for each row when (old.item_id is null) execute function public.autos_descartar_derivado();

-- Antecipar o vencimento de uma origem também antecipa o da versão. Nunca prolongar uma autorização.
create function public.autos_reduzir_prazo() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  update public.autos_versoes v set expira_em = new.expira_em
    from public.autos_referencias r
    where (v.usuario_id, v.autos_id, v.versao) = (r.usuario_id, r.autos_id, r.versao)
      and r.usuario_id = new.usuario_id and v.expira_em > new.expira_em
      and ((tg_table_name = 'documentos' and r.documento_id = new.id)
        or (tg_table_name = 'analises_salvas' and r.analise_id = new.id));
  return new;
end;
$$;
create trigger autos_validade_documento after update of expira_em on public.documentos
  for each row execute function public.autos_reduzir_prazo();
create trigger autos_validade_analise after update of expira_em on public.analises_salvas
  for each row execute function public.autos_reduzir_prazo();

create function public.limpar_autos_vencidos(p_limite integer) returns integer
language plpgsql security definer set search_path = '' as $$
declare total integer;
begin
  if p_limite is null or p_limite <= 0 then return 0; end if;
  delete from public.autos_versoes where (usuario_id, autos_id, versao) in (
    select usuario_id, autos_id, versao from public.autos_versoes
      where expira_em <= now() order by expira_em limit p_limite for update skip locked
  );
  get diagnostics total = row_count;
  return total;
end;
$$;

revoke all on function public.autos_descartar_derivado(), public.autos_reduzir_prazo()
  from public, anon, authenticated, service_role;
revoke all on function public.gravar_versao_autos(uuid,uuid,integer,uuid,integer,boolean,bytea,uuid[],uuid[],uuid[]),
  public.abrir_versao_autos(uuid,uuid,integer), public.apagar_autos(uuid,uuid), public.limpar_autos_vencidos(integer)
  from public, anon, authenticated;
grant execute on function public.gravar_versao_autos(uuid,uuid,integer,uuid,integer,boolean,bytea,uuid[],uuid[],uuid[]),
  public.abrir_versao_autos(uuid,uuid,integer), public.apagar_autos(uuid,uuid), public.limpar_autos_vencidos(integer)
  to service_role;
