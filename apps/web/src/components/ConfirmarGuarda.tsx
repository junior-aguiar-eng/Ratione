'use client';

import { useState } from 'react';
import { reciboDeCiencia, type AvisoGuarda } from '../lib/privacidade/avisos';
import { Button } from './ui/button';

interface Props {
  aviso: AvisoGuarda;
  confirmar: (ciencia: { recibo: string; confirmacao: AvisoGuarda & { aceito: true } }) => void;
  ocupado?: boolean;
  rotulo?: string;
}

/** Trocar o prazo, a versão ou a finalidade invalida a seleção anterior, inclusive ao voltar. */
export function ConfirmarGuarda(props: Props) {
  return <Confirmacao key={reciboDeCiencia(props.aviso)} {...props}/>;
}

function Confirmacao({ aviso, confirmar, ocupado, rotulo = 'Confirmar' }: Props) {
  const [aceito, aceitar] = useState(false);
  return <div className="flex flex-col gap-3 rounded-lg border bg-surface p-4 text-sm leading-relaxed">
    <p className="text-ink-soft">{aviso.texto}</p>
    <label className="flex items-start gap-3 font-medium">
      <input className="mt-1 size-4 shrink-0 accent-brand" type="checkbox" checked={aceito} disabled={ocupado}
        onChange={e => aceitar(e.target.checked)}/>
      Li o aviso e confirmo esta operação pelo prazo indicado.
    </label>
    <Button className="self-start" type="button" disabled={!aceito || ocupado} onClick={() => {
      if (!aceito || ocupado) return;
      aceitar(false);
      confirmar({ recibo: reciboDeCiencia(aviso), confirmacao: { ...aviso, aceito: true } });
    }}>{rotulo}</Button>
  </div>;
}
