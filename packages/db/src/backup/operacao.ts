import { execFileSync } from 'node:child_process';
import { readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { abrir, copiar, destinoLocal, limite, rotacionar } from './backup';

const excluir = ['documentos', 'analises_salvas', 'autos_versoes', 'autos_referencias'];

function dentro(pasta: string, caminho: string) {
  const r = relative(pasta, caminho);
  return !isAbsolute(r) && r !== '..' && !r.startsWith('..' + sep);
}

function externo(caminho?: string) {
  if (!caminho || !isAbsolute(caminho)) throw Error('Caminho absoluto obrigatório.');
  const real = realpathSync(caminho);
  if (dentro(realpathSync(resolve(__dirname, '../../../..')), real)) throw Error('Use pasta fora do projeto.');
  return real;
}

function extrair(env: NodeJS.ProcessEnv) {
  if (env.PGHOST !== '127.0.0.1' &&
      (env.RATIONE_BACKUP_REMOTO !== 'autorizado' || env.PGSSLMODE !== 'verify-full')) {
    throw Error('Origem remota desativada.');
  }
  const dump = execFileSync('pg_dump', [
    '--no-password', '--format=custom', '--schema=public', '--strict-names',
    '--lock-wait-timeout=30s', ...excluir.map(t => '--exclude-table-data-and-children=public.' + t),
  ], { env, stdio: 'pipe', maxBuffer: limite, timeout: 30 * 60_000 });
  const indice = execFileSync('pg_restore', ['--list'], { input: dump, env, stdio: 'pipe', encoding: 'utf8' });
  const tabelas = new Set(Array.from(indice.matchAll(/ TABLE DATA public (\w+) /g), m => m[1]));
  if (excluir.some(t => tabelas.has(t)) || !['perfis', 'itens_salvos', 'planos', 'autos_sequencias'].every(t => tabelas.has(t))) {
    throw Error('Cobertura inesperada.');
  }
  return dump;
}

export function executar(args: string[], env: NodeJS.ProcessEnv) {
  const [acao, arquivo] = args;
  if (!env.PGHOST || !env.PGUSER || !env.PGDATABASE || !/^\d{1,5}$/.test(env.PGPORT ?? '') ||
      env.PGSERVICE || env.PGHOSTADDR || /[=:/]/.test(env.PGDATABASE)) throw Error('Conexão inválida.');
  const segredo = externo(env.RATIONE_BACKUP_CHAVE);
  const dir = acao === 'copiar' ? externo(env.RATIONE_BACKUP_PASTA) : dirname(externo(arquivo));
  if (dentro(dir, segredo) || statSync(segredo).size !== 32 || !statSync(dir).isDirectory()) {
    throw Error('Verifique pasta e chave.');
  }
  const chave = readFileSync(segredo);
  try {
    if (acao === 'copiar' && args.length === 1) {
      const nova = copiar(dir, chave, () => extrair(env));
      const removidas = rotacionar(dir, chave, nova);
      return { copia: basename(nova), bytes: statSync(nova).size, removidas };
    }
    if (acao === 'restaurar' && args.length === 2) {
      destinoLocal(env);
      const input = abrir(arquivo, chave);
      execFileSync('pg_restore', ['--no-password', '--no-owner', '--schema=public', '--single-transaction',
        '--exit-on-error', '--dbname', env.PGDATABASE], { env, stdio: 'pipe', input, timeout: 30 * 60_000 });
      return { restaurado: true };
    }
    throw Error('Comando inválido.');
  } finally {
    chave.fill(0);
  }
}
