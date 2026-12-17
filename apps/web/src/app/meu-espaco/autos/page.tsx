import { notFound } from 'next/navigation';
import { exemploConsorcio } from '@ratione/autos';
import { identidadeDoPiloto } from '@/lib/autos/acesso';
import { demonstrarConfrontos } from '@/lib/autos/simularConfrontos';
import Leitor from './Leitor';

export const metadata = { title: 'Autos · Meu espaço | Ratione' };
export const dynamic = 'force-dynamic';

export default async function AutosPage() {
  const usuarioId = await identidadeDoPiloto(process.env.AUTOS_LIGADO);
  if (!usuarioId) notFound();
  const caso = exemploConsorcio();
  return <Leitor usuarioId={usuarioId} caso={caso} confrontos={await demonstrarConfrontos(caso)} />;
}
