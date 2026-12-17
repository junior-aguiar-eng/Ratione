import { notFound } from 'next/navigation';
import { exemploConsorcio } from '@ratione/autos';
import { permiteAutos } from '@/lib/autos/acesso';
import { demonstrarConfrontos } from '@/lib/autos/simularConfrontos';
import Leitor from './Leitor';

export const metadata = { title: 'Autos · Meu espaço | Ratione' };
export const dynamic = 'force-dynamic';

export default async function AutosPage() {
  if (!await permiteAutos(process.env.AUTOS_LIGADO)) notFound();
  const caso = exemploConsorcio();
  return <Leitor caso={caso} confrontos={await demonstrarConfrontos(caso)} />;
}
