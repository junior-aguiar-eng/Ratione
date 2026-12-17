import { notFound } from 'next/navigation';
import { exemploConsorcio } from '@ratione/autos';
import { permiteAutos } from '@/lib/autos/acesso';
import Leitor from './Leitor';

export const metadata = { title: 'Autos · Meu espaço | Ratione' };
export const dynamic = 'force-dynamic';

export default async function AutosPage() {
  if (!await permiteAutos(process.env.AUTOS_LIGADO)) notFound();
  return <Leitor caso={exemploConsorcio()} />;
}
