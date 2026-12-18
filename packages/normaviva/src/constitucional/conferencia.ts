import { createHash } from 'node:crypto';
import { paragrafosDoHtml, parsearDispositivos } from '../parser';
import { estruturaConstitucional, preservados } from './edicao';
import { fontesCF } from './fontes';

type Indice = Map<string, string[]>;
type Fonte = 'planalto' | 'camara' | 'senado';

function normalizar(texto: string) {
  // Só para o confronto, sem alterar pontuação ou letras na versão publicada.
  return texto.normalize('NFC').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ').replace(/\s+([,;:.])/g, '$1').trim()
    .replace(/" \(NR\)$/, '').replace(/::$/, ':');
}

export function indexar(html: string, escopo?: 'ADCT' | 'corpo'): Indice {
  const linhas = estruturaConstitucional(paragrafosDoHtml(html))
    .flatMap(p => p.split(/(?<=[.])(?=§\s*\d+[º.])/));
  const { dispositivos } = parsearDispositivos(linhas);
  const indice: Indice = new Map();
  for (const d of dispositivos) {
    const chave = (escopo ?? d.escopo) + '|' + d.rotulo;
    // A Câmara escreve a referência editorial ao fim do dispositivo.
    const texto = [d.texto, ...d.continuacao].join(' ')
      .replace(/\s*\((?:Artigo|Parágrafo|Alínea|Inciso|Item|“Caput”|Seção|Subseção)[^()]*Emenda Constitucional[^()]*(?:\([^()]*\)[^()]*)*\)/gi, '')
      .trim();
    const aviso = !texto.replace(/[;.]$/, '').trim() && /revogad[oa] pel[ao] Emenda Constitucional/i.test(d.texto);
    const valor = d.revogado || aviso ? '[revogado]' : normalizar(texto);
    const lista = indice.get(chave) ?? [];
    lista.push(valor);
    indice.set(chave, lista);
  }
  return indice;
}

export function compararFontes(planalto: Indice, camara: Indice, senado: Indice) {
  const fontes = { planalto, camara, senado };
  const nomes: Fonte[] = ['planalto', 'camara', 'senado'];
  const chaves = new Set([...planalto.keys(), ...camara.keys(), ...senado.keys()]);
  const divergencias = [];
  for (const chave of [...chaves].sort()) {
    const ausentes = nomes.filter(n => !fontes[n].has(chave));
    const ambiguas = nomes.filter(n => (fontes[n].get(chave)?.length ?? 0) > 1);
    const valores = nomes.map(n => fontes[n].get(chave)?.[0]).filter(v => v !== undefined);
    if (ausentes.length || ambiguas.length || new Set(valores).size > 1) {
      divergencias.push({ chave, ausentes, ambiguas, textoDivergente: new Set(valores).size > 1 });
    }
  }
  return divergencias;
}

export function validarProtegidos(planalto: Indice, camara: Indice, senado: Indice) {
  for (const [i, linha] of preservados.entries()) {
    const chave = 'corpo|art. 195, § ' + (17 + i);
    const esperado = normalizar(linha.slice(5).split(' (Incluído pela')[0]);
    for (const [nome, indice] of Object.entries({ planalto, camara, senado })) {
      const valores = indice.get(chave);
      if (!valores && nome === 'planalto') continue;
      if (valores?.length !== 1 || valores[0] !== esperado) {
        throw Error(chave + ': conferir ' + nome + ' antes da carga.');
      }
    }
  }
}

function assinatura(indice: Indice) {
  return createHash('sha256').update(JSON.stringify([...indice])).digest('hex');
}

/** As notas de alteração do Planalto determinam o ato de origem e as datas da carga. */
export function assinaturaPlanalto(html: string) {
  const linhas = estruturaConstitucional(paragrafosDoHtml(html));
  return createHash('sha256').update(JSON.stringify(linhas)).digest('hex');
}

/** Edição de 18/12/2026, com as diferenças de marcação já medidas. Não se renova automaticamente. */
export const referencia = {
  planalto: '3ff2f621bdec4b1569703388e47fc6fee0b14a24fa245d703789ab65fabbb3d5',
  camara: '19d0057f973b1fb7058e112689e0bacc47510659616069d153536864ca533190',
  senado: 'ba5d1779c1b1d604230a8558a3f18d9aeeb0ae936ac5fee43320b555f498ab18'
};

export function fontesAlteradas(assinaturas: typeof referencia) {
  return (Object.keys(referencia) as Fonte[]).filter(n => assinaturas[n] !== referencia[n]);
}

export async function verificarLeitura(ler: (url: string) => Promise<string>) {
  const [p, c, s, a] = await Promise.all([fontesCF.planalto, fontesCF.camara, fontesCF.senado, fontesCF.adctSenado].map(ler));
  const planalto = indexar(p);
  const camara = indexar(c);
  const senado = new Map([...indexar(s, 'corpo'), ...indexar(a, 'ADCT')]);
  for (const [nome, indice] of Object.entries({ planalto, camara, senado })) {
    if (indice.size < 3000 || !['corpo|art. 1º', 'corpo|art. 250', 'ADCT|art. 1º', 'ADCT|art. 138'].every(k => indice.has(k))) {
      throw Error('Leitura incompleta: ' + nome);
    }
  }
  validarProtegidos(planalto, camara, senado);
  const divergencias = compararFontes(planalto, camara, senado);
  return {
    assinaturas: { planalto: assinaturaPlanalto(p), camara: assinatura(camara), senado: assinatura(senado) },
    quantidades: { planalto: planalto.size, camara: camara.size, senado: senado.size },
    divergencias
  };
}
