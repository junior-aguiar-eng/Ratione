import { createHash } from 'node:crypto';
import type { LinhasDaNorma } from '../busca/carga';
import { hashEdicaoCF } from './fontes';

const idCF = 'CF-1988';
const vigentes = (n: LinhasDaNorma) => n.versoes.filter(v => !v.vigente_ate);

/** Mesma ordem binária da collation C do Postgres para os identificadores da CF. */
function assinatura(n: LinhasDaNorma) {
  const dispositivos = new Map(n.dispositivos.map(d => [d.id, d]));
  const linhas = vigentes(n).map(v => {
    const d = dispositivos.get(v.dispositivo_id)!;
    const complemento = createHash('sha256').update(d.continuacao).digest('hex');
    return [d.id, [v.hash, complemento, d.revogado, v.vigente_de, v.vigencia_confirmada, v.origem, v.ato_chave].join(':')] as const;
  });
  linhas.sort(([a], [b]) => Buffer.compare(Buffer.from(a), Buffer.from(b)));
  return createHash('sha256').update(linhas.map(([id, hash]) => id + ':' + hash).join('|')).digest('hex');
}

/** Gera uma única instrução transacional para duas edições conferidas. Não conecta ao banco. */
export function sqlConstituicao(base: LinhasDaNorma, nova: LinhasDaNorma): string {
  for (const n of [base, nova]) {
    if (n.norma.id !== idCF || !/^[0-9a-f]{64}$/.test(n.norma.fonte_sha256) ||
        n.dispositivos.some(d => d.norma_id !== idCF || !d.id.startsWith(idCF + '|'))) throw Error('Esperada CF-1988.');
  }
  const atuais = new Map(base.dispositivos.map(d => [d.id, d]));
  const ordem = nova.dispositivos.map(d => d.id);
  const ids = new Set(ordem);
  if (ids.size !== ordem.length || [...atuais.keys()].some(k => !ids.has(k))) throw Error('Dispositivo ausente ou duplicado.');
  for (const numero of [17, 18]) {
    const chave = idCF + '|corpo|art. 195, § ' + numero;
    const d = nova.dispositivos.find(d => d.id === chave);
    if (!d || d.revogado || !d.texto || d.texto !== atuais.get(chave)?.texto) throw Error('Preservar ' + chave);
  }
  const dispositivos = nova.dispositivos.filter(d => {
    const anterior = atuais.get(d.id);
    return !anterior || JSON.stringify({ ...anterior, ordem: d.ordem }) !== JSON.stringify(d);
  });
  const alterados = new Set(dispositivos.map(d => d.id));
  const versoes = vigentes(nova).filter(v => alterados.has(v.dispositivo_id));
  if (versoes.length !== alterados.size) throw Error('Falta versão vigente.');
  const relacoes = nova.relacoes.filter(r => alterados.has(r.origem_id));
  const anteriores = base.relacoes.filter(r => alterados.has(r.origem_id));
  if (nova.norma.fonte_sha256 === hashEdicaoCF && anteriores.length !== 27) throw Error('A substituição autorizada abrange 27 relações.');
  const dados = JSON.stringify({ norma: nova.norma, ordem, dispositivos, versoes, relacoes, anteriores });
  if (dados.includes('$carga$') || dados.includes('$cf$')) throw Error('Delimitador reservado.');
  const conferir = `select encode(sha256(convert_to(string_agg(
      d.id || ':' || v.hash || ':' || encode(sha256(convert_to(d.continuacao,'UTF8')),'hex') || ':' ||
      d.revogado::text || ':' || coalesce(to_char(v.vigente_de,'YYYY-MM-DD'),'') || ':' ||
      v.vigencia_confirmada::text || ':' || v.origem || ':' || coalesce(v.ato_chave,''),
      '|' order by d.id collate "C"), 'UTF8')), 'hex'),
      count(*), bool_and(d.texto = v.texto and v.hash = encode(sha256(convert_to(v.texto, 'UTF8')), 'hex'))
    into assinatura, quantidade, integra
    from public.dispositivos d join public.versoes_dispositivo v on v.dispositivo_id=d.id and v.vigente_ate is null
    where d.norma_id='CF-1988';`;
  return `do $cf$
declare
  dados jsonb := $carga$${dados}$carga$::jsonb;
  hash_origem text;
  assinatura text;
  quantidade integer;
  integra boolean;
  afetados text[];
  divergente boolean;
begin
  select fonte_sha256 into strict hash_origem from public.normas where id='CF-1988' for update;
  if hash_origem = '${base.norma.fonte_sha256}' then
    ${conferir}
    if assinatura is distinct from '${assinatura(base)}' or quantidade <> ${base.dispositivos.length} or integra is not true then
      raise exception 'A base diverge da edição conferida';
    end if;
    select array_agg(d->>'id') into afetados from jsonb_array_elements(dados->'dispositivos') d;

    insert into public.dispositivos (id,norma_id,escopo,rotulo,tipo,numero,pai_id,ordem,texto,continuacao,revogado,anotacoes,estrutura)
    select id,norma_id,escopo,rotulo,tipo,numero,pai_id,ordem,texto,continuacao,revogado,anotacoes,estrutura
    from jsonb_populate_recordset(null::public.dispositivos,dados->'dispositivos')
    on conflict (id) do update set pai_id=excluded.pai_id, ordem=excluded.ordem, texto=excluded.texto,
      continuacao=excluded.continuacao, revogado=excluded.revogado, anotacoes=excluded.anotacoes, estrutura=excluded.estrutura
    where dispositivos.norma_id='CF-1988';

    update public.dispositivos d set ordem=o.pos-1
    from jsonb_array_elements_text(dados->'ordem') with ordinality as o(id,pos)
    where d.id=o.id and d.norma_id='CF-1988' and d.ordem<>o.pos-1;

    insert into public.versoes_dispositivo(dispositivo_id,texto,origem,ato_chave,ato_rotulo,ato_assinatura,ato_publicacao,
      ano_do_ato,fonte_da_data,vigente_de,vigencia_confirmada,texto_anterior_disponivel,conhecido_em,hash,fonte_do_texto)
    select dispositivo_id,texto,origem,ato_chave,ato_rotulo,ato_assinatura,ato_publicacao,
      ano_do_ato,fonte_da_data,vigente_de,vigencia_confirmada,texto_anterior_disponivel,conhecido_em,hash,fonte_do_texto
    from jsonb_populate_recordset(null::public.versoes_dispositivo,dados->'versoes')
    on conflict (dispositivo_id) where vigente_ate is null do update set
      texto=excluded.texto,origem=excluded.origem,ato_chave=excluded.ato_chave,ato_rotulo=excluded.ato_rotulo,
      ato_assinatura=excluded.ato_assinatura,ato_publicacao=excluded.ato_publicacao,ano_do_ato=excluded.ano_do_ato,
      fonte_da_data=excluded.fonte_da_data,vigente_de=excluded.vigente_de,vigencia_confirmada=excluded.vigencia_confirmada,
      conhecido_em=excluded.conhecido_em,hash=excluded.hash;

    -- Compara o multiconjunto efetivamente substituído, inclusive repetições.
    -- Se uma linha divergir, a exceção desfaz a instrução inteira.
    with removidas as (
      delete from public.relacoes where origem_id=any(afetados)
        and origem_dado in ('anotacao_do_planalto','extraido_do_texto') and validado_por is null and validado_em is null
      returning origem_id,tipo,destino_id,destino_norma_id,destino_rotulo,destino_ato,destino_texto,trecho,escopo,origem_dado
    ), esperadas as (
      select origem_id,tipo,destino_id,destino_norma_id,destino_rotulo,destino_ato,destino_texto,trecho,escopo,origem_dado
      from jsonb_populate_recordset(null::public.relacoes,dados->'anteriores')
    )
    select exists((table removidas except all table esperadas) union all
                  (table esperadas except all table removidas)) into divergente;
    if divergente then raise exception 'Relações de origem divergentes'; end if;
    insert into public.relacoes(origem_id,tipo,destino_id,destino_norma_id,destino_rotulo,destino_ato,destino_texto,trecho,escopo,origem_dado)
    select r.origem_id,r.tipo,
      (select d.id from public.dispositivos d where r.tipo='remete' and d.norma_id=r.destino_norma_id and d.rotulo=r.destino_rotulo
       order by (r.escopo in ('mesma','presumido') and d.escopo=split_part(r.origem_id,'|',2)) desc,
         (d.escopo='corpo') desc,d.ordem limit 1),
      r.destino_norma_id,r.destino_rotulo,r.destino_ato,r.destino_texto,r.trecho,r.escopo,r.origem_dado
    from jsonb_populate_recordset(null::public.relacoes,dados->'relacoes') r;
    update public.normas set fonte_sha256=dados->'norma'->>'fonte_sha256', lido_em=(dados->'norma'->>'lido_em')::date,
      fonte_url=dados->'norma'->>'fonte_url', fonte_tipo_pagina=dados->'norma'->>'fonte_tipo_pagina' where id='CF-1988';
  elsif hash_origem <> '${nova.norma.fonte_sha256}' then
    raise exception 'Outra edição da Constituição já está em uso';
  end if;
  ${conferir}
  if assinatura is distinct from '${assinatura(nova)}' or quantidade <> ${ordem.length} or integra is not true
    or (select count(*) from public.dispositivos where norma_id='CF-1988') <> quantidade
    or (select count(*) from public.relacoes where origem_id like 'CF-1988|%'
      and origem_dado in ('anotacao_do_planalto','extraido_do_texto')) <> ${nova.relacoes.length}
    then raise exception 'Falha na conferência final da Constituição'; end if;
end $cf$;`;
}
