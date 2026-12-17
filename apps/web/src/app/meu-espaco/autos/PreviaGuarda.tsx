'use client';

import { useState } from 'react';
import { ConfirmarGuarda } from '@/components/ConfirmarGuarda';
import { NativeSelect } from '@/components/ui/native-select';
import { avisoAnalise, avisoArquivo, avisoAutos, diasDeGuarda } from '@/lib/privacidade/avisos';

/** Prévia de desenvolvimento para revisão de texto e interação. Não lê arquivo, sessão ou anotações. */
export default function PreviaGuarda() {
  const [modo, escolher] = useState('autos');
  const [dias, prazo] = useState(1);
  const [confirmado, confirmar] = useState(false);
  const aviso = modo === 'arquivo' ? avisoArquivo(7) : modo === 'analise' ? avisoAnalise('30d') :
    avisoAutos('fcae8ff7-ea43-43ed-a45f-9552b8a7f35e', 1, dias);
  return <details className="mt-6 rounded-lg border bg-surface p-5">
    <summary className="cursor-pointer font-semibold text-brand-text">Privacidade · Prévia dos avisos</summary>
    <p className="my-3 text-sm">Simulação com dados fictícios. Nenhum arquivo ou rascunho será enviado ou salvo.</p>
    <div className="mb-4 grid gap-3 sm:grid-cols-2">
      <NativeSelect aria-label="Operação simulada" value={modo} onChange={e => { escolher(e.target.value); confirmar(false); }}>
        <option value="autos">Salvar versão dos autos</option>
        <option value="arquivo">Enviar original</option>
        <option value="analise">Salvar decisão no Argumenta</option>
      </NativeSelect>
      {modo === 'autos' && <NativeSelect aria-label="Prazo da versão" value={dias}
        onChange={e => { prazo(diasDeGuarda.parse(Number(e.target.value))); confirmar(false); }}>
        {[1, 2, 3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n} {n === 1 ? 'dia' : 'dias'}</option>)}
      </NativeSelect>}
    </div>
    <ConfirmarGuarda aviso={aviso} rotulo="Simular confirmação" confirmar={() => confirmar(true)}/>
    {confirmado && <p className="mt-3 text-sm text-brand-text" role="status">Confirmação simulada. Nenhum dado gravado.</p>}
  </details>;
}
