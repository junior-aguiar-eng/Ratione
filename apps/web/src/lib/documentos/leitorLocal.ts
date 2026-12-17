import { spawn } from 'node:child_process';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import type { Leitor } from './extrair';

interface OpcoesLocais {
  python?: string;
  motor?: 'nativo' | 'docling';
  ocr?: 'por' | 'eng';
}

/** Somente para o ensaio sintético. Processo de uma execução, sem servidor ou arquivo intermediário. */
export function lerLocalmente({ python = 'python', motor = 'nativo', ocr }: OpcoesLocais = {}): Leitor {
  return async function* ({ bytes, tipo, prontas, sinal }) {
    const script = join(__dirname, '../../../scripts/documentos/ler.py');
    const processo = spawn(python, ['-I', '-B', script], { windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'] });
    const fim = new Promise<number | null>(resolve => {
      processo.once('error', () => resolve(null));
      processo.once('close', resolve);
    });
    const parar = () => { processo.kill(); };
    sinal.addEventListener('abort', parar, { once: true });
    const linhas = createInterface({ input: processo.stdout, crlfDelay: Infinity });
    try {
      processo.stdin.on('error', parar);
      processo.stdin.write(JSON.stringify({ tipo, prontas, motor, ocr }) + '\n');
      processo.stdin.end(bytes);
      for await (const linha of linhas) {
        sinal.throwIfAborted();
        yield JSON.parse(linha);
      }
      const codigo = await fim;
      sinal.throwIfAborted();
      if (codigo === 2) throw new Error('Documento inválido, protegido ou truncado.');
      if (codigo !== 0) throw new Error('Leitor local indisponível ou interrompido. Confira as dependências do ensaio.');
    } finally {
      sinal.removeEventListener('abort', parar);
      linhas.close();
      if (processo.exitCode === null) parar();
    }
  };
}
