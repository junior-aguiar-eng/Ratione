import type { PedidoLocal, ResponderLocal } from '../../../src/lib/autos/operacao';
import { arquivo, iniciar, recurso, respostas, volume } from './cenario';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { iniciarConsolidacao, validarCaso } from '@ratione/autos';
import type { Gabarito } from '../../../src/lib/autos/aceite';
import { extrairDocumento } from '../../../src/lib/documentos/extrair';

export const responderConsorcio: ResponderLocal = (doc, tarefa) => respostas(doc === 'recurso')[tarefa];

export async function casoConsorcio(): Promise<PedidoLocal> {
  const principal = {
    documentoId: 'volume', extracao: await arquivo('volume'), recortes: volume, nomesExtras: ['Grupo Azul']
  };
  return {
    dono: 'conta-a', area: 'Consumidor', versao: 1, base: iniciar(),
    documentos: [principal, { documentoId: 'recurso', extracao: await arquivo('recurso'), recortes: recurso }, principal]
  };
}

export const responderLote: ResponderLocal = (doc, tarefa, mensagem) => {
  if (doc !== 'chave') return responderConsorcio(doc, tarefa, mensagem);
  const s = respostas(true);
  const conclusao = 'Defiro a devolução da chave.';
  Object.assign(s['argumenta-estrutura'], { tipo: 'sentenca', resumo: conclusao, resultado: conclusao });
  Object.assign(s['argumenta-questoes'].questoes[0], {
    enunciado: 'A chave deve ser devolvida?', conclusao, resultado: 'acolhida'
  });
  s['argumenta-fundamentos'].fundamentos[0].descricao = 'O termo registra o fim da ocupação.';
  return s[tarefa];
};

async function civil(id: 'chave' | 'parcial'): Promise<PedidoLocal> {
  const extracao = await extrairDocumento({ bytes: readFileSync(join(__dirname, id + '.txt')), versao: 1 });
  if (id === 'parcial') {
    // O marcador no arquivo representa uma página que a extração de F9-03 devolveu para OCR.
    extracao.paginas[1] = { numero: 2, metodo: 'imagem', texto: '', avisos: ['OCR pendente.'], posicoes: [] };
  }
  const apoio = { excertos: ['cadastro'] };
  const texto = id === 'chave' ? 'Pedido de devolução da chave.' : 'Pedido de liberação do depósito.';
  const base = iniciarConsolidacao(validarCaso({
    id, versao: 1, titulo: 'Simulação civil', feitos: [{ id: 'f', tipo: 'principal', titulo: 'Ação' }],
    participantes: [{ id: 'parte', papel: 'Requerente', apoio }, { id: 'juizo', papel: 'Juízo', apoio }],
    documentos: [{ id: 'indice', versao: 1, feitos: ['f'], paginas: [texto] }],
    excertos: [{ id: 'cadastro', casoId: id, documentoId: 'indice', versao: 1, pagina: 1, trecho: texto }],
    pedidos: [{ id: 'p2', autorId: 'parte', feitoId: 'f', data: '2026-02-01', texto, origem: 'curado', apoio }]
  }));
  return {
    dono: 'conta-b', versao: 1, area: 'Civil', base, documentos: [{ documentoId: id, extracao, recortes: [{
      id: 'sentenca', inicio: 1, autorId: 'juizo', feitoId: 'f', tipo: 'decisao', pedidos: ['p2'],
      datas: { assinatura: '2026-02-20' }, dispositivo: { inicio: 4, fim: 5 }
    }] }]
  };
}

export async function loteDeAceite(): Promise<{ pedido: PedidoLocal; gabarito: Gabarito }[]> {
  return [
    { pedido: await casoConsorcio(), gabarito: {
      caso: 'sim', versao: 1, area: 'Consumidor', estado: 'disponivel', pedidos: [['peticao', 'p1']], conflitos: 1,
      comandos: [['primeiro', 'p1', 'acolhida'], ['segundo', 'p1', 'rejeitada']],
      referencias: [
        ['peticao', 'volume', 1, 1, 1, 'Grupo Azul apresenta manifestação.', 'autoria', null],
        ['peticao', 'volume', 1, 1, 2, 'Alega que a entrega não ocorreu.', 'alegacao', null],
        ['peticao', 'volume', 1, 1, 3, 'Requer a entrega da carta.', 'pedido', 'p1'],
        ['peticao', 'volume', 1, 1, 4, 'Indica o orçamento como prova.', 'prova', null],
        ['primeiro', 'volume', 1, 2, 2, 'A entrega deve prosseguir?', 'questao', 'p1'],
        ['primeiro', 'volume', 1, 3, 5, 'O recibo não registra entrega.', 'fundamento', 'p1'],
        ['primeiro', 'volume', 1, 3, 7, 'Defiro a entrega da carta.', 'dispositivo', 'p1'],
        ['segundo', 'recurso', 1, 1, 2, 'A entrega deve prosseguir?', 'questao', 'p1'],
        ['segundo', 'recurso', 1, 1, 3, 'O comprovante registra entrega.', 'fundamento', 'p1'],
        ['segundo', 'recurso', 1, 1, 5, 'Indefiro a entrega da carta.', 'dispositivo', 'p1']
      ]
    } },
    { pedido: await civil('chave'), gabarito: {
      caso: 'chave', versao: 1, area: 'Civil', estado: 'disponivel', pedidos: [['sentenca', 'p2']], conflitos: 0,
      comandos: [['sentenca', 'p2', 'acolhida']],
      referencias: [
        ['sentenca', 'chave', 1, 1, 2, 'A chave deve ser devolvida?', 'questao', 'p2'],
        ['sentenca', 'chave', 1, 1, 3, 'O termo registra o fim da ocupação.', 'fundamento', 'p2'],
        ['sentenca', 'chave', 1, 1, 5, 'Defiro a devolução da chave.', 'dispositivo', 'p2']
      ]
    } },
    { pedido: await civil('parcial'), gabarito: {
      caso: 'parcial', versao: 1, area: 'Civil', estado: 'paginas_sem_leitura', pedidos: [],
      conflitos: 0, comandos: [], referencias: []
    } }
  ];
}
