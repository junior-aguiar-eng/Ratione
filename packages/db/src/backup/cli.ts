import { FalhaRotacao } from './backup';
import { executar } from './operacao';

try {
  console.log(JSON.stringify(executar(process.argv.slice(2), process.env)));
} catch (erro) {
  // stderr do cliente pode conter identificadores, caminhos, SQL e dados pessoais.
  console.error(erro instanceof FalhaRotacao ? erro.message :
    'Operação não concluída. Confira configuração, acesso, integridade, cobertura, destino e espaço.');
  process.exitCode = 1;
}
