import { executar } from './operacao';

try {
  console.log(JSON.stringify(executar(process.argv.slice(2), process.env)));
} catch {
  // stderr do cliente pode conter identificadores, caminhos, SQL e dados pessoais.
  console.error('Backup não concluído. Confira configuração, acesso, integridade, espaço e retenção.');
  process.exitCode = 1;
}
