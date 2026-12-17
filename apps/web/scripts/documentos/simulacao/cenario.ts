import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { iniciarConsolidacao, validarCaso } from '@ratione/autos';
import type { Recorte } from '../../../src/lib/autos/pecas';
import { extrairDocumento } from '../../../src/lib/documentos/extrair';

export const volume: Recorte[] = [
  { id: 'peticao', tipo: 'manifestacao', feitoId: 'v1', autorId: 'parte', pedidos: ['p1'],
    inicio: 1, datas: { assinatura: '2025-12-12' } },
  { id: 'primeiro', tipo: 'decisao', feitoId: 'v1', autorId: 'turma-a', pedidos: ['p1'],
    inicio: 2, dispositivo: { inicio: 6, fim: 7 },
    datas: { julgamento: '2026-01-10', assinatura: '2026-01-12', publicacao: '2026-01-14' } }
];
export const recurso: Recorte[] = [
  { id: 'segundo', tipo: 'decisao', feitoId: 'v2', autorId: 'turma-b', pedidos: ['p1'],
    inicio: 1, dispositivo: { inicio: 4, fim: 5 }, datas: { julgamento: '2026-02-05' } }
];

export function iniciar() {
  const apoio = { excertos: ['cadastro'] };
  const trecho = 'Parte requer a entrega da carta. Participam a turma A e a turma B.';
  return iniciarConsolidacao(validarCaso({
    id: 'sim', versao: 1, titulo: 'Entrega de carta · simulação',
    feitos: [{ id: 'v1', tipo: 'principal', titulo: 'Ação' }, { id: 'v2', tipo: 'recurso', titulo: 'Recurso' }],
    relacoes: [{ id: 'origem', de: 'v2', para: 'v1', tipo: 'recurso' }],
    documentos: [{ id: 'indice', versao: 1, feitos: ['v1', 'v2'], paginas: [trecho] }],
    excertos: [{ id: 'cadastro', casoId: 'sim', documentoId: 'indice', versao: 1, pagina: 1, trecho }],
    participantes: ['parte', 'turma-a', 'turma-b'].map(id => ({ id, papel: id, apoio })),
    pedidos: [{ id: 'p1', autorId: 'parte', feitoId: 'v1', data: '2025-12-12',
      texto: 'Entrega da carta', origem: 'curado', apoio }]
  }));
}

export function arquivo(nome: 'volume' | 'recurso') {
  return extrairDocumento({ bytes: readFileSync(join(__dirname, nome + '.txt')), versao: 1 });
}

export function respostas(segundo = false) {
  const conclusao = segundo ? 'Indefiro a entrega da carta.' : 'Defiro a entrega da carta.';
  const fim = segundo ? 5 : 7;
  return {
    'autos-manifestacao': {
      autoria: { paragrafo: 1, trecho: '[PARTE_1] apresenta manifestação.' },
      alegacoes: [{ paragrafo: 2, trecho: 'Alega que a entrega não ocorreu.' }],
      pedidos: [{ paragrafo: 3, trecho: 'Requer a entrega da carta.' }],
      provasIndicadas: [{ paragrafo: 4, trecho: 'Indica o orçamento como prova.' }]
    },
    'argumenta-estrutura': {
      tipo: 'acordao', resultado: conclusao, resumo: conclusao, pedidos: [],
      secoes: [{ tipo: 'dispositivo', inicio: fim - 1, fim }]
    },
    'argumenta-questoes': { questoes: [{
      id: 'Q1', categoria: 'merito', enunciado: 'A entrega deve prosseguir?', conclusao,
      resultado: segundo ? 'rejeitada' : 'acolhida', paragrafos: [2], paragrafosConclusao: [fim]
    }] },
    'argumenta-fundamentos': { fundamentos: [{
      questao: 'Q1', tipo: 'prova', citacao: '', paragrafos: [fim - 2],
      descricao: segundo ? 'O comprovante registra entrega.' : 'O recibo não registra entrega.'
    }] }
  };
}
