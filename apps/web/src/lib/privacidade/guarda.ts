type Prazo = { criado_em: string; expira_em: string | null };
export interface Guarda {
  id: string;
  tipo: 'documentos' | 'analises-salvas' | 'autos';
  criadoEm: string;
  expiraEm: string | null;
  versoes: number;
  formato?: string;
}

/** Projeção explícita. A conta não precisa baixar os originais para oferecer a exclusão. */
export function resumirGuardas(
  documentos: (Prazo & { id: string; tipo: string })[],
  analises: (Prazo & { id: string })[],
  autos: (Prazo & { autos_id: string; versao: number })[],
  agora = Date.now()
) {
  const vigente = (r: Prazo) => r.expira_em === null || Date.parse(r.expira_em) > agora;
  const saida: Guarda[] = [];
  for (const d of documentos.filter(vigente)) saida.push({
    tipo: 'documentos', id: d.id, criadoEm: d.criado_em, expiraEm: d.expira_em, formato: d.tipo, versoes: 1
  });
  for (const a of analises.filter(vigente)) saida.push({
    tipo: 'analises-salvas', id: a.id, criadoEm: a.criado_em, expiraEm: a.expira_em, versoes: 1
  });
  const grupos = new Map<string, Guarda>();
  for (const v of autos.filter(vigente)) {
    const anterior = grupos.get(v.autos_id);
    if (!anterior) {
      grupos.set(v.autos_id, {
        tipo: 'autos', id: v.autos_id, criadoEm: v.criado_em, expiraEm: v.expira_em, versoes: 1
      });
    } else {
      anterior.versoes++;
      if (Date.parse(v.criado_em) > Date.parse(anterior.criadoEm)) anterior.criadoEm = v.criado_em;
      if (v.expira_em && (!anterior.expiraEm || Date.parse(v.expira_em) < Date.parse(anterior.expiraEm))) {
        anterior.expiraEm = v.expira_em;
      }
    }
  }
  return [...saida, ...grupos.values()].sort((a, b) => Date.parse(b.criadoEm) - Date.parse(a.criadoEm));
}

type Limpeza = () => Promise<number>;

/** Uma indisponibilidade do armazenamento não deve impedir a limpeza do banco e vice-versa. */
export async function limparGuardas(rotinas: { documentos: Limpeza; analises: Limpeza; autos: Limpeza }) {
  const [d, a, v] = await Promise.allSettled([rotinas.documentos, rotinas.analises, rotinas.autos].map(async fn => fn()));
  if (d.status === 'rejected' || a.status === 'rejected' || v.status === 'rejected') {
    throw new Error('Limpeza incompleta. Repetir o lote.');
  }
  return { apagados: d.value, analisesApagadas: a.value, versoesApagadas: v.value };
}
