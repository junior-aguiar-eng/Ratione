import { appendFileSync } from 'node:fs';
import { baixar, detectarCharset } from '../coleta/coletar';
import { fontesAlteradas, verificarLeitura } from './conferencia';
import { fontesCF } from './fontes';
import { paragrafosDaNorma } from './edicao';

async function consultar(url: string) {
  const { bytes, contentType, urlFinal } = await baixar(url);
  if (new URL(urlFinal).origin !== new URL(url).origin) throw Error('Origem divergente: ' + url);
  return detectarCharset(bytes, contentType).texto;
}

export async function exigirConferencia(candidata: string) {
  const resultado = await verificarLeitura(url =>
    candidata !== undefined && url === fontesCF.planalto ? Promise.resolve(candidata) : consultar(url));
  exigirEdicao(resultado.assinaturas);
  paragrafosDaNorma('CF-1988', candidata);
}

function exigirEdicao(assinaturas: Parameters<typeof fontesAlteradas>[0]) {
  const alteradas = fontesAlteradas(assinaturas);
  if (alteradas.length) throw Error('Revisar edição constitucional. Mudança em: ' + alteradas.join(', '));
}

function informar(texto: string) {
  console.error(texto);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, texto + '\n');
}

if (require.main === module) {
  verificarLeitura(consultar).then(r => {
    if (process.argv.includes('--json')) console.log(JSON.stringify(r, null, 2));
    informar('### Constituição e ADCT · conferência das três fontes');
    informar('Rótulos distintos por fonte: ' + JSON.stringify(r.quantidades) + '.');
    exigirEdicao(r.assinaturas);
    informar('Sem mudança nos índices de referência. ' + r.divergencias.length +
      ' diferenças entre fontes, incluindo estrutura, notas e ausências. Não equivalem a alterações legislativas.');
    informar('Art. 195, §§ 17 e 18: texto preservado, conferido com Câmara e Senado.');
  }).catch(e => {
    informar('Conferência constitucional interrompida. Nenhuma alteração automática. ' + e.message);
    process.exitCode = 1;
  });
}
