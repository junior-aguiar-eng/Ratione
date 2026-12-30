/**
 * Coletor dos Dados Abertos do STJ (F4-01). A partir de `packages/tesemap`:
 *
 *   pnpm coletar:stj
 *
 * Consulta o catálogo CKAN do portal (`package_show`), baixa `Temas.csv` e `Processos.csv` do conjunto "Precedentes qualificados" e grava os bytes
 * intactos (gzip) em `corpus/stj/` com o `manifesto.json` (conjunto, licença, URL de cada arquivo, data de modificação informada pelo STJ,
 * data de leitura, tamanho e SHA-256). Não interpreta o conteúdo: a leitura é `precedentes.ts`. Resposta que não parece o arquivo esperado
 * (outro host, layout mudado, vazia) é recusada, não gravada.
 *
 * Registro sem `tipoPrecedente` (F4-07) não impede a coleta: vai para `quarentena`, no manifesto, e quem já estava no corpus tem as linhas da última
 * versão íntegra guardadas em `mantidos.json`.
 */
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { USER_AGENT_NAVEGADOR as USER_AGENT } from '@ratione/core';
import { conciliarLeitura, lerPrecedentes, sumiramDaQuarentena, type LeituraStj, type QuarentenaStj, type RegistroSemTipo } from './precedentes';
import { carregarPrecedentesStj, manifestoStj, sha256De, versoesParaManter } from './corpus';

const PORTAL = 'https://dadosabertos.web.stj.jus.br';
const CONJUNTO = 'precedentes-qualificados';
const PASTA = join(__dirname, '..', '..', 'corpus', 'stj');

export interface ArquivoStj {
  nome: 'Temas.csv' | 'Processos.csv';
  url: string;
  /** Data de modificação do arquivo informada pelo portal. */
  modificadoEm: string | null;
  bytes: number;
  sha256: string;
  arquivo: string;
}

export interface ManifestoStj {
  conjunto: string;
  titulo: string;
  paginaUrl: string;
  licenca: string;
  conjuntoModificadoEm: string | null;
  lidoEm: string;
  arquivos: ArquivoStj[];
  /** Registros sem tipo nesta leitura. A tela do TeseMap tira daqui o aviso de cobertura. */
  quarentena: QuarentenaStj;
  versoesMantidas: { arquivo: string; sha256: string };
}

/** O que se sabe só com o portal: a quarentena do manifesto depende também do corpus, e quem a preenche é `gravarConjunto`. */
export type ManifestoDoPortal = Omit<ManifestoStj, 'quarentena' | 'versoesMantidas'>;

/** A data da leitura é a do Brasil, como a tela a mostra: à noite, em UTC, já seria o dia seguinte. */
export const hojeEmBrasilia = (agora = new Date()) => new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' }).format(agora);

async function pedir(url: string): Promise<Response> {
  let ultimo = 'erro desconhecido';
  for (let tentativa = 1; tentativa <= 3; tentativa++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': USER_AGENT }, signal: AbortSignal.timeout(90_000) });
      if (r.ok) return r;
      ultimo = `HTTP ${r.status}`;
    } catch (e) {
      ultimo = (e as Error).message;
    }
    await new Promise(res => setTimeout(res, 3000));
  }
  throw new Error(`${url}: ${ultimo} (3 tentativas)`);
}

interface RecursoCkan {
  id: string;
  name: string;
  url: string;
  last_modified: string | null;
}

/** O catálogo pode conter várias gerações com o mesmo nome. Uma troca de ID pede revisão. */
export function selecionarRecurso(recursos: RecursoCkan[], esperado: ArquivoStj): RecursoCkan {
  const url = new URL(esperado.url);
  const id = url.pathname.match(/\/resource\/([^/]+)\//)?.[1];
  const candidatos = recursos.filter(r => r.name.toLowerCase() === esperado.nome.toLowerCase());
  const mesmos = candidatos.filter(r => r.id === id);
  if (!id || url.origin !== PORTAL || mesmos.length !== 1 || mesmos[0].url !== esperado.url) {
    throw Error(`${esperado.nome}: origem ausente ou ambígua. ID esperado ${id ?? 'inválido'}, IDs recebidos: ${candidatos.map(r => r.id).join(', ') || 'nenhum'}`);
  }
  return mesmos[0];
}

export interface ConjuntoBaixado extends LeituraStj {
  manifesto: ManifestoDoPortal;
  bytes: Record<ArquivoStj['nome'], Buffer>;
}

export const origemDosTemas = (m: ManifestoDoPortal) => m.arquivos.find(a => a.nome === 'Temas.csv')?.url ?? m.paginaUrl;

/** Baixa o conjunto do portal e valida o layout e o conteúdo, sem gravar nada (a verificação periódica usa só isto; `pnpm coletar:stj` grava). */
export async function baixarConjunto(): Promise<ConjuntoBaixado> {
  const meta = (await (await pedir(`${PORTAL}/api/3/action/package_show?id=${CONJUNTO}`)).json()) as {
    result: { title: string; license_title: string; metadata_modified: string; resources: RecursoCkan[] };
  };
  const recursos = meta.result.resources;
  const bytes: Record<string, Buffer> = {};
  const arquivos: ArquivoStj[] = [];
  const atual = manifestoStj();
  for (const nome of ['Temas.csv', 'Processos.csv'] as const) {
    const esperado = atual.arquivos.filter(a => a.nome === nome);
    if (esperado.length !== 1) throw Error(`${nome}: conferir o manifesto do STJ`);
    const rec = selecionarRecurso(recursos, esperado[0]);
    const b = Buffer.from(await (await pedir(rec.url)).arrayBuffer());
    if (b.length < 50_000) throw new Error(`${nome}: ${b.length} bytes, pequeno demais para o arquivo esperado`);
    bytes[nome] = b;
    arquivos.push({
      nome,
      url: rec.url,
      modificadoEm: rec.last_modified?.slice(0, 10) ?? null,
      bytes: b.length,
      sha256: sha256De(b),
      arquivo: `${nome.toLowerCase()}.gz`
    });
  }
  // Valida o layout e o conteúdo antes de qualquer gravação
  const leitura = lerPrecedentes(bytes['Temas.csv'].toString('utf-8'), bytes['Processos.csv'].toString('utf-8'), arquivos[0].url);
  const manifesto: ManifestoDoPortal = {
    conjunto: CONJUNTO,
    titulo: meta.result.title,
    paginaUrl: `${PORTAL}/dataset/${CONJUNTO}`,
    licenca: meta.result.license_title,
    conjuntoModificadoEm: meta.result.metadata_modified?.slice(0, 10) ?? null,
    lidoEm: hojeEmBrasilia(),
    arquivos
  };
  return { manifesto, bytes: bytes as ConjuntoBaixado['bytes'], ...leitura };
}

/** Troca o corpus de `pasta` pela leitura nova, sem perder quem ficou sem tipo. Recusa tudo antes de gravar se a leitura não fechar com o corpus. */
export function gravarConjunto(baixado: ConjuntoBaixado, pasta = PASTA): { manifesto: ManifestoStj; sumiram: RegistroSemTipo[] } {
  const anterior = manifestoStj(pasta);
  const { quarentena } = conciliarLeitura(carregarPrecedentesStj(pasta), baixado, anterior.lidoEm, origemDosTemas(baixado.manifesto));
  const mantidas = `${JSON.stringify(versoesParaManter(quarentena.mantidos.map(q => q.sequencial), pasta), null, 2)}\n`;
  const manifesto: ManifestoStj = { ...baixado.manifesto, quarentena, versoesMantidas: { arquivo: 'mantidos.json', sha256: sha256De(mantidas) } };
  for (const a of manifesto.arquivos) writeFileSync(join(pasta, a.arquivo), gzipSync(baixado.bytes[a.nome], { level: 9 }));
  writeFileSync(join(pasta, manifesto.versoesMantidas.arquivo), mantidas, 'utf-8');
  writeFileSync(join(pasta, 'manifesto.json'), JSON.stringify(manifesto, null, 2) + '\n', 'utf-8');
  return { manifesto, sumiram: sumiramDaQuarentena(anterior.quarentena.novos, baixado) };
}

async function main() {
  const baixado = await baixarConjunto();
  const { manifesto, sumiram } = gravarConjunto(baixado);
  const { arquivos, licenca, quarentena } = manifesto;
  for (const a of arquivos) console.log(`ok   ${a.nome}  ${(a.bytes / 1024).toFixed(0)} KB  modificado em ${a.modificadoEm}  ${a.sha256.slice(0, 12)}`);
  console.log(`${baixado.precedentes.length} precedentes lidos (${licenca}).`);
  const { linhas, novos, mantidos } = quarentena;
  if (linhas > 0) console.log(`${linhas} linhas sem tipo em quarentena: ${novos.length} registros novos fora do corpus, ${mantidos.length} mantidos na última versão íntegra (${mantidos.map(q => q.id).join(', ') || 'nenhum'}).`);
  if (sumiram.length > 0) console.log(`ATENÇÃO: ${sumiram.length} registros esperavam identificação e não constam mais do arquivo, conferir na fonte: ${sumiram.map(q => `${q.sequencial} (nº ${q.numero})`).join(', ')}`);
}

if (require.main === module) void main();
