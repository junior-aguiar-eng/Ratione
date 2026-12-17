import { Fragment, memo } from 'react';
import type { ConfrontoLido } from '@/lib/autos/autoridades';
import type { Rascunhos } from '@/lib/autos/revisaoTeses';
import { ConfrontosImpressos } from './Confrontos';
import type { CasoAutosV1 } from '@ratione/autos';
import type { Leitura } from '@/lib/autos/apresentacao';
import { Secoes, secoes } from './Secoes';

/** Relatório completo independente da aba, dos filtros e dos painéis abertos. */
export default memo(function Impressao({ c, l, notas, pedido, revistos, salvos, confrontos, rascunhos }: {
  confrontos: ConfrontoLido[]; rascunhos: Rascunhos;
  c: CasoAutosV1; l: Leitura; notas: string; pedido: string; revistos: string[]; salvos: string[];
}) {
  function referencias(id: string) {
    const { apoio } = l.registro(id);
    return <small>{'excertos' in apoio ? apoio.excertos.join(' · ') : 'Lacuna · ' + l.lacuna(apoio.lacunaId).falta}</small>;
  }
  return <div className="autos-impressao">
    <h1>Autos · {c.titulo}</h1>
    {secoes.map(secao => <Fragment key={secao}>
      <section>
        <h2>{secao}</h2>
        <Secoes secao={secao} c={c} l={l} acoes={referencias}/>
      </section>
      {secao === 'Teses e provas' && <ConfrontosImpressos pares={confrontos} l={l} rascunhos={rascunhos}/>}
    </Fragment>)}
    <section className="autos-fontes">
      <h2>Fontes do caso simulado</h2>
      {c.excertos.map(e => <article key={e.id}>
        <strong>{e.id} · {e.documentoId} · versão {e.versao} · página {e.pagina} · {l.origens(e.id).join(' e ')}</strong>
        <p>{e.trecho}</p>
      </article>)}
    </section>
    {(notas || pedido || revistos.length > 0 || salvos.length > 0) && <section>
      <h2>Registros da sessão</h2>
      {salvos.length > 0 && <h3>Salvos</h3>}
      {salvos.map(id => <p key={id}>{l.registro(id).texto} {referencias(id)}</p>)}
      {revistos.length > 0 && <p>Pedidos conferidos · {revistos.join(', ').toUpperCase()}</p>}
      {pedido && <><h3>Rascunho de pedido</h3><p className="whitespace-pre-wrap">{pedido}</p></>}
      {notas && <><h3>Notas</h3><p className="whitespace-pre-wrap">{notas}</p></>}
    </section>}
  </div>;
});
